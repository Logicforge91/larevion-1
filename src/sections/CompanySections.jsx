import { useState } from 'react';
import { Reveal, SectionHeading } from '../components/shared/ui';
import { getNavigationHref } from '../config/navigation';
import { profile } from '../data/portfolio/profile.js';

const industries = [
  { icon: 'bi-heart-pulse', name: 'Healthcare', detail: 'Privacy-aware records, appointments, staff access, and care workflows.' },
  { icon: 'bi-currency-exchange', name: 'Financial technology', detail: 'Payment integrations, traceable transaction states, and reconciliation flows.' },
  { icon: 'bi-mortarboard', name: 'Education', detail: 'Admissions, document review, enrollment, and administrative workflows.' },
  { icon: 'bi-box-seam', name: 'Commerce & operations', detail: 'Order lifecycles, inventory data, and connected business systems.' },
];

const process = [
  ['Discover', 'Understand the product, users, constraints, and the outcome the work needs to support.'],
  ['Shape the scope', 'Agree on deliverables, boundaries, milestones, and the technical approach before implementation.'],
  ['Build in steps', 'Develop the agreed solution in reviewable increments, with clear updates as decisions arise.'],
  ['Validate & hand over', 'Review behavior, address agreed issues, and provide the code and handover notes for the engagement.'],
];

const differentiators = [
  ['Clear scope', 'Priorities and deliverables are discussed before implementation begins.'],
  ['Quality by design', 'Security boundaries, data integrity, and maintainability inform the engineering choices.'],
  ['Direct communication', 'Project decisions and progress are shared in plain language throughout the engagement.'],
  ['Built to evolve', 'Systems are structured with future maintenance and product changes in mind.'],
];

const faqs = [
  ['What services does Larevion provide?', 'Backend development, API development and integration, database design, and related application engineering.'],
  ['How does a project get started?', 'Use the contact form to share the product context, the challenge, and the outcome you need. The first step is to clarify scope and fit.'],
  ['Can you work with an existing application?', 'Yes. Share the current stack, the area that needs attention, and any relevant constraints so the work can be scoped clearly.'],
  ['Which technologies do you work with?', 'The technology index lists the languages, frameworks, data platforms, cloud services, and tools used by Larevion. The right stack depends on the business need.'],
  ['How are project updates and handover handled?', 'Communication, review points, deliverables, and handover expectations are agreed during scoping and confirmed for each engagement.'],
];

const trustSignals = [
  {
    key: 'clarity',
    label: 'Clarity',
    title: 'The brief stays visible.',
    detail: 'Scope, constraints, decisions, and next steps are kept explicit so everyone can see what is being built and why.',
    signals: ['Clear scope', 'Plain-language updates', 'Reviewable milestones'],
  },
  {
    key: 'engineering',
    label: 'Engineering',
    title: 'Confidence is designed in.',
    detail: 'Security boundaries, data integrity, failure paths, and maintainability are part of the engineering conversation from the start.',
    signals: ['Boundary-first design', 'Useful validation', 'Operational context'],
  },
  {
    key: 'handover',
    label: 'Handover',
    title: 'The work is ready for what follows.',
    detail: 'A useful handover includes the agreed code, behavior notes, open decisions, and enough context for the next person to continue.',
    signals: ['Documented behavior', 'Ownership context', 'Reliable next steps'],
  },
];

function CompanySection({ id, className = '', eyebrow, title, description, children }) {
  return (
    <section id={id} className={`company-section ${className}`} aria-labelledby={`${id}Title`}>
      <div className="site-container">
        <SectionHeading eyebrow={eyebrow} id={`${id}Title`} title={title}>
          {description}
        </SectionHeading>
        {children}
      </div>
    </section>
  );
}

export function IndustriesSection() {
  return (
    <CompanySection
      id="industries"
      eyebrow="Industries"
      title="Software shaped around the work each industry does."
      description="Representative domains for the kinds of workflows Larevion can help design and build."
    >
      <div className="company-card-grid company-card-grid--industries">
        {industries.map((item, index) => (
          <Reveal as="article" className="company-info-card" key={item.name}>
            <span className="company-info-card__index" aria-hidden="true">0{index + 1}</span>
            <i className={`bi ${item.icon}`} aria-hidden="true" />
            <h3>{item.name}</h3>
            <p>{item.detail}</p>
          </Reveal>
        ))}
      </div>
    </CompanySection>
  );
}

export function ProcessSection() {
  return (
    <CompanySection
      id="process"
      eyebrow="Our process"
      title="A clear path from brief to handover."
      description="A practical engagement outline. Exact milestones and deliverables are agreed for each project."
    >
      <ol className="company-process-list">
        {process.map(([title, detail]) => (
          <Reveal as="li" className="company-process-step" key={title}>
            <div><h3>{title}</h3><p>{detail}</p></div>
            <i className="bi bi-arrow-up-right" aria-hidden="true" />
          </Reveal>
        ))}
      </ol>
    </CompanySection>
  );
}

export function WhyUsSection() {
  return (
    <CompanySection
      id="why-us"
      eyebrow="Why choose Larevion"
      title="Good engineering starts with clear decisions."
      description="Larevion’s principles are quality, trust, and innovation, reflected in practical engineering and delivery."
    >
      <div className="company-card-grid company-card-grid--reasons">
        {differentiators.map(([title, detail], index) => (
          <Reveal as="article" className="company-info-card company-reason-card" key={title}>
            <span className="company-reason-card__index" aria-hidden="true">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </Reveal>
        ))}
      </div>
    </CompanySection>
  );
}

export function TeamSection() {
  return (
    <CompanySection
      id="team"
      eyebrow="Our team"
      title="Technology expertise across the company."
      description="Larevion brings together backend engineering, API development, database design, and system integrations."
    >
      <Reveal className="company-team-note">
        <span className="company-team-note__mark" aria-hidden="true">L</span>
        <div>
          <h3>LAREVION TECHNOLOGIES</h3>
          <p>{profile.name} is an {profile.role}, focused on delivering dependable software and practical technology solutions.</p>
        </div>
        <ul className="company-team-note__stats" aria-label="Team focus areas">
          <li>Backend systems</li>
          <li>API platforms</li>
          <li>Data architecture</li>
        </ul>
        <a href={getNavigationHref('contact')}>Discuss a project <i className="bi bi-arrow-up-right" aria-hidden="true" /></a>
      </Reveal>
    </CompanySection>
  );
}

export function TestimonialsSection() {
  const [activeKey, setActiveKey] = useState(trustSignals[0].key);
  const activeSignal = trustSignals.find(({ key }) => key === activeKey) ?? trustSignals[0];

  return (
    <CompanySection
      id="testimonials"
      eyebrow="Client trust signals"
      title="Good partnerships are built on visible delivery."
      description="Public client testimonials are shared only with permission. These are the working signals every Larevion engagement is designed to provide."
    >
      <div className="company-feedback-note client-trust-panel" role="region" aria-labelledby="clientTrustTitle">
        <aside className="client-trust-panel__rail">
          <div className="client-trust-panel__rail-topline">
            <span><i className="bi bi-shield-check" aria-hidden="true" />Trust system</span>
            <small>03 / signals</small>
          </div>
          <h3 className="client-trust-panel__rail-title">Make confidence visible.</h3>
          <p className="client-trust-panel__rail-copy">A useful engagement leaves behind more than shipped code. Select a signal to see how the work stays clear, dependable, and ready for what follows.</p>
          <span className="client-trust-panel__rail-label">Choose a signal</span>
          <div className="client-trust-panel__tabs" role="tablist" aria-label="Client trust indicators">
            {trustSignals.map((signal, index) => (
              <button
                aria-selected={activeSignal.key === signal.key}
                aria-controls="clientTrustPanel"
                className={activeSignal.key === signal.key ? 'is-active' : ''}
                id={`trust-tab-${signal.key}`}
                key={signal.key}
                onClick={() => setActiveKey(signal.key)}
                role="tab"
                type="button"
              >
                <span>0{index + 1}</span>{signal.label}<i className="bi bi-arrow-up-right" aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="client-trust-panel__rail-footer"><i className="bi bi-arrow-down-right" aria-hidden="true" /><span>Every signal is agreed before delivery.</span></div>
        </aside>
        <div className="client-trust-panel__body" id="clientTrustPanel" role="tabpanel" aria-labelledby={`trust-tab-${activeSignal.key}`}>
          <div className="client-trust-panel__body-topline">
            <span className="client-trust-panel__eyebrow">TRUST SIGNAL / {activeSignal.label.toUpperCase()}</span>
            <span className="client-trust-panel__body-index">0{trustSignals.findIndex(({ key }) => key === activeSignal.key) + 1} / 03</span>
          </div>
          <h3 id="clientTrustTitle">{activeSignal.title}</h3>
          <p>{activeSignal.detail}</p>
          <ul className="company-feedback-note__signals" aria-label={`${activeSignal.label} signals`}>
            {activeSignal.signals.map((signal) => <li key={signal}><i className="bi bi-check2" aria-hidden="true" /><span>{signal}</span></li>)}
          </ul>
          <a href={getNavigationHref('contact')}>Talk through your brief <i className="bi bi-arrow-up-right" aria-hidden="true" /></a>
        </div>
      </div>
    </CompanySection>
  );
}

export function CareersSection() {
  const [focus, setFocus] = useState('Backend engineering');
  const [fields, setFields] = useState({ name: '', email: '', portfolio: '' });
  const [status, setStatus] = useState('idle');

  const updateField = ({ target: { name, value } }) => {
    setFields((current) => ({ ...current, [name]: value }));
    setStatus('idle');
  };

  const prepareTalentBrief = (event) => {
    event.preventDefault();
    const message = `Hi Larevion, I’m ${fields.name.trim() || 'interested in joining the team'}. My focus is ${focus}. Portfolio or profile: ${fields.portfolio.trim() || 'I can share this in a follow-up.'} I would like to be considered for future opportunities.`;
    try {
      window.sessionStorage.setItem('larevion-contact-intent', 'careers');
      window.sessionStorage.setItem('larevion-contact-suggestion', message);
      window.sessionStorage.setItem('larevion-career-brief', JSON.stringify({ ...fields, focus }));
    } catch {
      // The talent handoff remains available without session storage.
    }
    setStatus('ready');
    window.dispatchEvent(new CustomEvent('portfolio:career-brief', { detail: { intent: 'careers', message } }));
    window.setTimeout(() => { window.location.assign(getNavigationHref('contact')); }, 0);
  };

  return (
    <CompanySection
      id="careers"
      eyebrow="Careers & recruitment"
      title="Build the future with Larevion."
      description="There are no advertised vacancies at this time. Join the talent network and we will have a useful profile ready when the right opportunity appears."
    >
      <div className="company-careers-portal">
        <aside className="company-careers-portal__intro">
          <div className="company-careers-portal__topline">
            <span className="company-careers-portal__status"><i className="bi bi-briefcase" aria-hidden="true" />Talent network open</span>
            <span className="company-careers-portal__code">CAREERS / 01</span>
          </div>
          <span className="company-careers-portal__label">Future fit / keep the signal warm</span>
          <h3>Keep the conversation warm.</h3>
          <p>There are no advertised vacancies right now. Share the work you do and the direction you want to grow in, so the right opportunity has useful context when it appears.</p>
          <div className="company-careers-portal__signals" aria-label="Talent brief steps">
            <span><b>01</b> Profile</span>
            <span><b>02</b> Focus</span>
            <span><b>03</b> Conversation</span>
          </div>
          <div className="company-careers-portal__note"><i className="bi bi-shield-check" aria-hidden="true" /><span>Your profile stays a conversation, not an application.</span></div>
        </aside>
        <div className="company-careers-portal__form-card">
          <header className="company-careers-portal__form-header">
            <div>
              <span className="company-careers-portal__form-kicker">Talent brief / 02</span>
              <h3>Leave a useful signal.</h3>
            </div>
            <span className="company-careers-portal__review"><i aria-hidden="true" />Review first</span>
          </header>
          <p className="company-careers-portal__form-lede">A few details are enough. We will turn them into a clear profile for the next conversation.</p>
          <form className="company-careers-portal__form" onSubmit={prepareTalentBrief}>
            <div className="company-careers-portal__fields">
              <label><span>Name</span><input name="name" value={fields.name} onChange={updateField} autoComplete="name" placeholder="Your name" required /></label>
              <label><span>Work email</span><input name="email" type="email" value={fields.email} onChange={updateField} autoComplete="email" placeholder="you@example.com" required /></label>
            </div>
            <label><span>Portfolio / profile link <small>optional</small></span><input name="portfolio" type="url" value={fields.portfolio} onChange={updateField} placeholder="https://" /></label>
            <fieldset><legend>Primary focus</legend><div>{['Backend engineering', 'API & data', 'Product delivery'].map((option) => <button key={option} type="button" className={focus === option ? 'is-active' : ''} aria-pressed={focus === option} onClick={() => setFocus(option)}>{option}</button>)}</div></fieldset>
            <div className="company-careers-portal__footer"><button type="submit">Prepare talent brief <i className="bi bi-arrow-up-right" aria-hidden="true" /></button><span aria-live="polite">{status === 'ready' ? 'Brief ready — opening contact.' : 'No application is sent without your review.'}</span></div>
          </form>
        </div>
      </div>
    </CompanySection>
  );
}

export function FAQSection() {
  return (
    <CompanySection
      id="faq"
      eyebrow="FAQ"
      title="A few useful details before we begin."
      description="If your question is project-specific, send it with a short brief and Larevion can respond with relevant next steps."
    >
      <div className="company-faq-shell">
        <aside className="company-faq-side">
          <span className="company-faq-side__status"><i className="bi bi-chat-square-text" aria-hidden="true" />Quick answers</span>
          <h3>Good work starts with the right question.</h3>
          <p>Use these answers to understand how Larevion works. If your situation is more specific, bring the context and we will help find the useful next step.</p>
          <div className="company-faq-side__meta" aria-label="FAQ overview">
            <span><strong>05</strong> answered topics</span>
            <span><strong>01</strong> clear next step</span>
          </div>
          <a className="company-faq-side__link" href={getNavigationHref('contact')}>Still have a question <i className="bi bi-arrow-up-right" aria-hidden="true" /></a>
        </aside>

        <div className="company-faq-list" aria-label="Frequently asked questions">
          {faqs.map(([question, answer], index) => (
            <details key={question} open={index === 0}>
              <summary>
                <span className="company-faq-item__index">0{index + 1}</span>
                <span className="company-faq-item__question">{question}</span>
                <span className="company-faq-item__icon" aria-hidden="true"><i className="bi bi-plus-lg" /></span>
              </summary>
              <div className="company-faq-item__answer">
                <span className="company-faq-item__label">Answer / 0{index + 1}</span>
                <p>{answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </CompanySection>
  );
}
