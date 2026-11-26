import { useEffect, useRef, useState } from 'react';
import { buildContactSuggestion } from '../../utils/aiConcierge.js';

const initialState = { name: '', email: '', company: '', message: '' };
const intentOptions = [
  { value: 'project', label: 'New project' },
  { value: 'estimate', label: 'Cost planning' },
  { value: 'support', label: 'Existing system' },
  { value: 'signal-room', label: 'Signal Room direction' },
  { value: 'schedule', label: 'Discovery call' },
  { value: 'careers', label: 'Careers' },
];

function getLeadReadiness(fields) {
  return (fields.name.trim() ? 30 : 0)
    + (fields.email.trim() ? 30 : 0)
    + (fields.company.trim() ? 15 : 0)
    + (fields.message.trim().length >= 20 ? 25 : 0);
}

export default function ContactForm() {
  const [fields, setFields] = useState(initialState);
  const [status, setStatus] = useState('idle');
  const [contactIntent, setContactIntent] = useState('project');
  const submittingRef = useRef(false);
  const requestRef = useRef(null);
  const messageRef = useRef(null);
  const isSubmitting = status === 'submitting';

  useEffect(() => {
    try {
      const savedIntent = window.sessionStorage.getItem('larevion-contact-intent');
      const savedLead = window.sessionStorage.getItem('larevion-contact-lead');
      const savedSuggestion = window.sessionStorage.getItem('larevion-contact-suggestion');
      if (savedIntent) setContactIntent(savedIntent);
      if (savedLead) {
        try {
          const lead = JSON.parse(savedLead);
          setFields((current) => ({ ...current, email: current.email || lead.email || '' }));
        } catch {
          // Ignore malformed assistant state and keep the form usable.
        }
        window.sessionStorage.removeItem('larevion-contact-lead');
      }
      if (savedSuggestion) {
        setFields((current) => current.message ? current : { ...current, message: savedSuggestion });
        window.sessionStorage.removeItem('larevion-contact-suggestion');
      }
    } catch {
      // Session storage may be unavailable in private browsing contexts.
    }
  }, []);

  useEffect(() => {
    const applyLeadContext = (event) => {
      const intent = event.detail?.intent;
      const message = event.detail?.message;
      if (intent) setContactIntent(intent);
      if (message) setFields((current) => current.message.trim() ? current : { ...current, message });
      setStatus('idle');
      window.requestAnimationFrame(() => messageRef.current?.focus());
    };
    window.addEventListener('portfolio:estimate-ready', applyLeadContext);
    window.addEventListener('portfolio:career-brief', applyLeadContext);
    return () => {
      window.removeEventListener('portfolio:estimate-ready', applyLeadContext);
      window.removeEventListener('portfolio:career-brief', applyLeadContext);
    };
  }, []);

  useEffect(() => () => {
    const request = requestRef.current;
    requestRef.current = null;
    request?.abort();
  }, []);

  const updateField = ({ target: { name, value } }) => {
    setFields((current) => ({ ...current, [name]: value }));
    setStatus((current) => (current === 'success' || current === 'error' ? 'idle' : current));
  };

  const draftBrief = () => {
    setFields((current) => ({
      ...current,
      message: current.message.trim() || buildContactSuggestion({ name: current.name, company: current.company, intent: contactIntent }),
    }));
    setStatus('idle');
    window.requestAnimationFrame(() => messageRef.current?.focus());
  };

  const selectIntent = (nextIntent) => {
    setContactIntent(nextIntent);
    try {
      window.sessionStorage.setItem('larevion-contact-intent', nextIntent);
    } catch {
      // The lead form remains usable without session storage.
    }
  };

  const submitForm = async (event) => {
    event.preventDefault();
    if (submittingRef.current) return;

    submittingRef.current = true;
    setStatus('submitting');

    const body = Object.fromEntries(new FormData(event.currentTarget));
    const controller = new AbortController();
    requestRef.current = controller;
    let timeoutId;

    try {
      timeoutId = window.setTimeout(() => controller.abort(), 12_000);
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      });

      if (requestRef.current !== controller) return;
      if (!response.ok) throw new Error(`Form submission failed with ${response.status}`);

      setFields(initialState);
      setStatus('success');
    } catch (error) {
      if (requestRef.current !== controller) return;
      if (error.name === 'AbortError') {
        setStatus('error');
        return;
      }

      console.error('Contact form submission failed', error);
      setStatus('error');
    } finally {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      submittingRef.current = false;
      if (requestRef.current === controller) requestRef.current = null;
    }
  };

  return (
    <form className="contact-form" aria-busy={isSubmitting} onSubmit={submitForm}>
      <p className="visually-hidden">
        <label>
          Do not fill this field
          <input name="bot-field" tabIndex="-1" autoComplete="off" />
        </label>
      </p>

      <fieldset className="contact-form__intent">
        <legend>What brings you here?</legend>
        <div>
          {intentOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={contactIntent === option.value ? 'is-active' : ''}
              aria-pressed={contactIntent === option.value}
              onClick={() => selectIntent(option.value)}
              disabled={isSubmitting}
            >
              {option.label}
            </button>
          ))}
        </div>
      </fieldset>
      <input type="hidden" name="intent" value={contactIntent} />

      <div className="contact-form-row">
        <label>
          <span>Your name</span>
          <input
            name="name"
            value={fields.name}
            onChange={updateField}
            autoComplete="name"
            placeholder="Jane Smith"
            maxLength="100"
            disabled={isSubmitting}
            required
          />
        </label>
        <label>
          <span>Work email</span>
          <input
            type="email"
            name="email"
            value={fields.email}
            onChange={updateField}
            autoComplete="email"
            placeholder="jane@company.com"
            maxLength="254"
            disabled={isSubmitting}
            required
          />
        </label>
      </div>

      <label>
        <span>Company <small>optional</small></span>
        <input
          name="company"
          value={fields.company}
          onChange={updateField}
          autoComplete="organization"
          placeholder="Company or team"
          maxLength="150"
          disabled={isSubmitting}
        />
      </label>

      <label>
        <span>How can I help?</span>
        <textarea
          ref={messageRef}
          id="contactMessage"
          name="message"
          value={fields.message}
          onChange={updateField}
          rows="4"
          placeholder="Share the role, project, stack, or timeline…"
          minLength="20"
          maxLength="3000"
          disabled={isSubmitting}
          required
        />
      </label>

      <div className="contact-form__smart-tools">
        <button type="button" onClick={draftBrief} disabled={isSubmitting}>
          <i className="bi bi-stars" aria-hidden="true" /> Draft with AI
        </button>
        <span>Uses only the details in this form.</span>
      </div>

      <div className="contact-form__lead-meter" aria-label="Lead brief readiness">
        <div><span>Brief readiness</span><strong>{getLeadReadiness(fields)}%</strong></div>
        <progress value={getLeadReadiness(fields)} max="100" aria-label={`${getLeadReadiness(fields)} percent complete`} />
        <small>{getLeadReadiness(fields) === 100 ? 'Ready for a useful first response.' : 'Add context so the first response can be more specific.'}</small>
      </div>

      <div className="contact-form-footer">
        <button className="contact-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send message'}
          <i className={`bi ${isSubmitting ? 'bi-arrow-repeat' : 'bi-arrow-up-right'}`} aria-hidden="true" />
        </button>
        <p className={`form-status ${status}`} aria-live="polite">
          {status === 'success' && 'Message received. I will reply soon.'}
          {status === 'error' && (
            <>Could not send your message. Please try again in a moment.</>
          )}
        </p>
      </div>
    </form>
  );
}
