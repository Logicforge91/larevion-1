import { Reveal } from '../components/shared/ui';
import { getNavigationHref } from '../config/navigation';
import ShareProfileButton from '../components/shared/ShareProfileButton';

const capabilities = [
  { icon: 'bi-hdd-network', title: 'Backend systems', detail: 'Reliable application foundations' },
  { icon: 'bi-diagram-3', title: 'API platforms', detail: 'Connected products and services' },
  { icon: 'bi-database', title: 'Data architecture', detail: 'Clear, dependable information flows' },
];

const personalizedLead = {
  general: 'LAREVION TECHNOLOGIES designs dependable software, backend systems, and APIs to help organizations do their best work.',
  product: 'LAREVION TECHNOLOGIES helps product teams turn complex requirements into dependable software, APIs, and data workflows.',
  operations: 'LAREVION TECHNOLOGIES connects business operations with reliable systems, clear workflows, and information teams can trust.',
  engineering: 'LAREVION TECHNOLOGIES partners with engineering teams on maintainable backend systems, API platforms, and data architecture.',
};

const audienceLenses = [
  { id: 'general', label: 'Business leaders', detail: 'Outcomes, risk, and clarity', icon: 'bi-briefcase' },
  { id: 'product', label: 'Product teams', detail: 'Shape the right first release', icon: 'bi-boxes' },
  { id: 'engineering', label: 'Developers', detail: 'Architecture that holds up', icon: 'bi-code-slash' },
  { id: 'operations', label: 'Operations', detail: 'Workflows people can trust', icon: 'bi-diagram-3' },
];

export default function HeroSection({ audience = 'general', onAudienceChange }) {
  const activeLens = audienceLenses.find(({ id }) => id === audience) ?? audienceLenses[0];

  const selectAudience = (nextAudience) => {
    onAudienceChange?.(nextAudience);
    try {
      window.localStorage.setItem('larevion-assistant-audience', nextAudience);
    } catch {
      // Personalization remains available for the current session.
    }
  };

  return (
    <section id="hero" className="hero-section hero-company-section" aria-labelledby="heroTitle">
      <div className="site-container hero-company-layout hero-bento-layout">
        <Reveal className="hero-company-copy hero-bento-lead">
          <p className="hero-company-eyebrow"><span aria-hidden="true" />Software for what comes next</p>
          <h1 id="heroTitle">Technology that <span>moves business forward.</span></h1>
          <p className="hero-company-lede">{personalizedLead[audience] ?? personalizedLead.general}</p>
          <div className="hero-audience" aria-label="Choose the perspective that best describes you">
            <div className="hero-audience__heading">
              <span><i aria-hidden="true" />Choose your lens</span>
              <strong>{activeLens.detail}</strong>
            </div>
            <div className="hero-audience__options" role="group" aria-label="Audience perspectives">
              {audienceLenses.map((lens) => (
                <button
                  key={lens.id}
                  type="button"
                  className={activeLens.id === lens.id ? 'is-active' : ''}
                  aria-pressed={activeLens.id === lens.id}
                  onClick={() => selectAudience(lens.id)}
                >
                  <i className={`bi ${lens.icon}`} aria-hidden="true" />
                  <span>{lens.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="hero-company-actions">
            <a href={getNavigationHref('projects')} className="btn btn-primary">Explore solutions <i className="bi bi-arrow-up-right" aria-hidden="true" /></a>
            <a href={getNavigationHref('contact')} className="hero-company-contact">Talk to our team <i className="bi bi-arrow-right" aria-hidden="true" /></a>
            <a href="#signal-room" className="hero-company-contact hero-company-signal-link">Run the Signal Room <i className="bi bi-broadcast-pin" aria-hidden="true" /></a>
          </div>
          <div className="hero-company-trust">
            <span><i className="bi bi-shield-check" aria-hidden="true" />Quality by design</span>
            <span><i className="bi bi-link-45deg" aria-hidden="true" />Built to work together</span>
            <ShareProfileButton />
          </div>
        </Reveal>

        <Reveal className="hero-company-visual hero-bento-visual">
          <div className="hero-visual-grid" aria-hidden="true" />
          <div className="hero-visual-scanline" aria-hidden="true" />
          <div className="hero-visual-orbit hero-visual-orbit--outer" aria-hidden="true" />
          <div className="hero-visual-orbit hero-visual-orbit--inner" aria-hidden="true" />
          <div className="hero-visual-glow" aria-hidden="true" />
          <div className="hero-visual-brand" aria-hidden="true">L</div>
          <div className="hero-visual-panel">
            <div className="hero-visual-heading">
              <span>LAREVION TECHNOLOGIES</span>
              <span className="hero-visual-status"><i aria-hidden="true" />Connected by design</span>
            </div>
            <div className="hero-visual-signal" aria-hidden="true">
              <span className="hero-visual-signal__dot" />
              <span>LIVE SYSTEM SIGNAL</span>
              <span className="hero-visual-signal__meta">03 / 03</span>
            </div>
            <div className="hero-visual-message">
              <span>One clear direction</span>
              <h2>Systems that work as one.</h2>
              <p>Software <i aria-hidden="true" /> APIs <i aria-hidden="true" /> Data</p>
            </div>
            <div className="hero-visual-modules" aria-label="Connected software capabilities">
              <div><i className="bi bi-window-stack" aria-hidden="true" /><span>Products</span></div>
              <i className="bi bi-arrow-right" aria-hidden="true" />
              <div className="hero-visual-module--active"><i className="bi bi-diagram-3" aria-hidden="true" /><span>Services</span></div>
              <i className="bi bi-arrow-right" aria-hidden="true" />
              <div><i className="bi bi-database" aria-hidden="true" /><span>Data</span></div>
            </div>
            <div className="hero-visual-progress" aria-hidden="true">
              <span>ORCHESTRATION</span>
              <span className="hero-visual-progress__track"><i /></span>
              <span>READY</span>
            </div>
            <div className="hero-visual-footer"><span>Thoughtful engineering</span><span>Made for real-world work</span></div>
          </div>
          <div className="hero-visual-caption"><span>Engineering Tomorrow, Today.</span><span>Software · APIs · Data</span></div>
        </Reveal>

        <div className="hero-capabilities hero-bento-capabilities" aria-label="Larevion capabilities">
          {capabilities.map(({ icon, title, detail }) => (
            <article className="hero-capability" key={title}>
              <span className="hero-capability-icon"><i className={`bi ${icon}`} aria-hidden="true" /></span>
              <span className="hero-capability-copy"><strong>{title}</strong><small>{detail}</small></span>
              <i className="bi bi-arrow-up-right hero-capability-arrow" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
