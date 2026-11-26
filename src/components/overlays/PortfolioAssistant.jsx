import { useEffect, useRef, useState } from 'react';
import {
  answerConcierge,
  assistantLanguages,
  buildContactSuggestion,
  getAudienceOptions,
  getWelcomeMessage,
} from '../../utils/aiConcierge.js';
import { getNavigationHref } from '../../config/navigation.js';

const suggestions = [
  'Recommend a solution for a healthcare workflow',
  'Estimate a project cost',
  'What backend technologies are in the toolkit?',
  'I need to schedule a discovery call',
  'How can you support an existing application?',
];

function readPreference(key, fallback) {
  try {
    return window.localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function savePreference(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Private browsing and locked-down webviews can deny local storage.
  }
}

function saveContactIntent(intent) {
  try {
    window.sessionStorage.setItem('larevion-contact-intent', intent);
  } catch {
    // The contact form still works without a saved assistant intent.
  }
}

export default function PortfolioAssistant({ open, onClose }) {
  const [language, setLanguage] = useState(() => readPreference('larevion-assistant-language', 'en'));
  const [audience, setAudience] = useState(() => readPreference('larevion-assistant-audience', 'general'));
  const [lead, setLead] = useState({});
  const [messages, setMessages] = useState(() => [
    { id: 0, role: 'assistant', text: getWelcomeMessage('en') },
  ]);
  const [question, setQuestion] = useState('');
  const [announcement, setAnnouncement] = useState('');
  const inputRef = useRef(null);
  const messagesRef = useRef(null);
  const assistantRef = useRef(null);
  const messageIdRef = useRef(1);
  const audienceOptions = getAudienceOptions(language);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const viewport = messagesRef.current;
    if (viewport) viewport.scrollTop = viewport.scrollHeight;
  }, [messages]);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [onClose, open]);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnOutsidePointer = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (assistantRef.current?.contains(target) || target.closest('.assistant-launcher')) return;
      onClose();
    };
    document.addEventListener('pointerdown', closeOnOutsidePointer);
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointer);
  }, [onClose, open]);

  const selectLanguage = (event) => {
    const nextLanguage = event.target.value;
    setLanguage(nextLanguage);
    savePreference('larevion-assistant-language', nextLanguage);
    const text = getWelcomeMessage(nextLanguage);
    setMessages((current) => [...current, { id: messageIdRef.current++, role: 'assistant', text }]);
    setAnnouncement(text);
  };

  const selectAudience = (nextAudience) => {
    setAudience(nextAudience);
    savePreference('larevion-assistant-audience', nextAudience);
    window.dispatchEvent(new CustomEvent('portfolio:audience-change', { detail: { audience: nextAudience } }));
    const label = audienceOptions.find(({ value }) => value === nextAudience)?.label;
    if (!label) return;
    const text = `${language === 'en' ? 'Personalization set for' : 'Personalization:'} ${label}.`;
    setMessages((current) => [...current, { id: messageIdRef.current++, role: 'assistant', text }]);
    setAnnouncement(text);
  };

  const handleAction = (action) => {
    if (!action) return;
    if (action.href === getNavigationHref('contact')) {
      saveContactIntent(action.intent || 'project');
      try {
        window.sessionStorage.setItem('larevion-contact-lead', JSON.stringify(lead));
        window.sessionStorage.setItem('larevion-contact-suggestion', buildContactSuggestion({ intent: action.intent || 'project' }));
      } catch {
        // The contact form remains available without a generated draft.
      }
    }
    onClose();
    if (action.href?.startsWith('/')) window.setTimeout(() => { window.location.assign(action.href); }, 0);
  };

  const submitQuestion = (event) => {
    event.preventDefault();
    const text = question.trim();
    if (!text) return;

    const response = answerConcierge(text, { language, audience, lead });
    setLead(response.lead);
    setMessages((current) => [
      ...current.slice(-10),
      { id: messageIdRef.current++, role: 'user', text },
      { id: messageIdRef.current++, role: 'assistant', ...response },
    ]);
    setAnnouncement(response.text);
    setQuestion('');
  };

  if (!open) return null;

  return (
    <section ref={assistantRef} id="portfolioAssistantPanel" className="portfolio-assistant" role="dialog" aria-modal="false" aria-labelledby="portfolioAssistantTitle" aria-describedby="portfolioAssistantDescription">
      <header className="portfolio-assistant__header">
        <div>
          <span className="portfolio-assistant__eyebrow"><i aria-hidden="true" />LAREVION / AI CONCIERGE</span>
          <h2 id="portfolioAssistantTitle">Ask Larevion</h2>
          <p id="portfolioAssistantDescription">Local site intelligence for search, recommendations, support, and project enquiries.</p>
        </div>
        <button type="button" className="portfolio-assistant__close" onClick={onClose} aria-label="Close Larevion guide">
          <i className="bi bi-x-lg" aria-hidden="true" />
        </button>
      </header>

      <div className="portfolio-assistant__controls">
        <label>
          <span>Language</span>
          <select value={language} onChange={selectLanguage} aria-label="Assistant language">
            {assistantLanguages.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <div className="portfolio-assistant__audience" role="group" aria-label="Personalize assistant results">
          <span>Prioritize</span>
          <div>
            {audienceOptions.map(({ value, label }) => (
              <button key={value} type="button" className={audience === value ? 'is-active' : ''} aria-pressed={audience === value} onClick={() => selectAudience(value)}>{label}</button>
            ))}
          </div>
        </div>
      </div>

      <div ref={messagesRef} className="portfolio-assistant__messages" aria-label="Conversation">
        {messages.map((message) => (
          <div className={`assistant-message assistant-message--${message.role}`} key={message.id}>
            <p>{message.text}</p>
            {message.matches?.map((match) => (
              <a className="assistant-result" href={match.href} key={`${match.source}-${match.title}`} onClick={onClose}>
                <span><small>{match.source} · {match.category}</small><strong>{match.title}</strong><em>{match.summary}</em></span>
                <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </a>
            ))}
            {message.action && (
              <button className="assistant-action" type="button" onClick={() => handleAction(message.action)}>
                {message.action.label} <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </button>
            )}
          </div>
        ))}
        {messages.length === 1 && (
          <div className="assistant-suggestions" aria-label="Suggested questions">
            {suggestions.map((suggestion) => (
              <button key={suggestion} type="button" onClick={() => { setQuestion(suggestion); inputRef.current?.focus(); }}>{suggestion}</button>
            ))}
          </div>
        )}
      </div>

      <form className="portfolio-assistant__form" onSubmit={submitQuestion}>
        <label className="visually-hidden" htmlFor="portfolioAssistantQuestion">Ask a question about Larevion</label>
        <input
          ref={inputRef}
          id="portfolioAssistantQuestion"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          maxLength={240}
          placeholder="Ask about services, projects, or technology..."
          autoComplete="off"
        />
        <button type="submit" aria-label="Send question" disabled={!question.trim()}>
          <i className="bi bi-arrow-up" aria-hidden="true" />
        </button>
      </form>
      <p className="portfolio-assistant__disclosure">Local AI-assisted search · No external AI service or customer data sent</p>
      <p className="visually-hidden" role="status" aria-live="polite">{announcement}</p>
    </section>
  );
}
