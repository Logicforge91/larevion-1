import { Reveal, Spotlight } from '../components/shared/ui';
import ContactForm from '../components/forms/ContactForm';
import ProjectEstimator from '../components/forms/ProjectEstimator';
import { profile } from '../data/portfolio/profile.js';

export default function ContactSection() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contactTitle">
      <div className="site-container contact-intro">
        <div className="contact-intro__copy">
          <p className="eyebrow contact-eyebrow">
            <span className="contact-eyebrow__index">01</span>
            <span className="contact-eyebrow__signal" aria-hidden="true"><i className="bi bi-chat-square-text" /></span>
            <span className="contact-eyebrow__label">Contact Larevion</span>
            <span className="contact-eyebrow__status">Open channel</span>
          </p>
          <h1 id="contactTitle">Make the next move clear.</h1>
        </div>
        <div className="contact-intro__side">
          <p>Tell us what you are building, where it is stuck, and what a useful outcome looks like. We will help turn the first conversation into a focused direction.</p>
          <div className="contact-intro__signal" aria-label="Contact availability">
            <span><i aria-hidden="true" />Remote-first studio</span>
            <span>Worldwide / UTC+5:30</span>
          </div>
        </div>
      </div>

      <div className="site-container contact-grid">
        <Reveal className="contact-copy">
          <div className="contact-copy__header">
            <span className="contact-copy__kicker">Project brief / 01</span>
            <h2>Bring the useful context.</h2>
            <p>Start with the product, workflow, or technical constraint that matters most. A clear first brief gives the conversation somewhere useful to go.</p>
          </div>

          <div className="contact-brief" aria-label="What to include in your message">
            <div className="contact-brief__heading">
              <span>A useful project brief</span>
              <i className="bi bi-arrow-down-right" aria-hidden="true" />
            </div>
            <ol>
              <li><span>1</span><div><strong>Context</strong><small>Your product and team</small></div></li>
              <li><span>2</span><div><strong>Challenge</strong><small>What needs to be built</small></div></li>
              <li><span>3</span><div><strong>Outcome</strong><small>What success looks like</small></div></li>
            </ol>
          </div>

          <Spotlight as="div" className="availability-card">
            <div className="availability-card__top">
              <span className="status-pill"><span />Company services</span>
              <span className="availability-card__code">LAREVION TECHNOLOGIES</span>
            </div>
            <p>Larevion provides software and IT solutions, including backend development, API development, and database design.</p>
            <div className="availability-card__focus"><span>Tagline</span><strong>{profile.tagline}</strong></div>
          </Spotlight>

          <ProjectEstimator />
        </Reveal>

        <Reveal>
          <Spotlight as="div" className="contact-panel">
            <header className="contact-panel__heading">
              <div><p className="panel-kicker">Business enquiry</p><h3>Tell us what you’re building.</h3></div>
              <span className="contact-panel__status"><i aria-hidden="true" />Reply in 1–2 working days</span>
            </header>
            <ContactForm />
            <section className="contact-panel__handoff" aria-labelledby="contactHandoffTitle">
              <div className="contact-panel__handoff-heading">
                <p className="panel-kicker">What happens next</p>
                <span>01 / 03</span>
              </div>
              <h4 id="contactHandoffTitle">A clear first move, without a sales script.</h4>
              <ol>
                <li>
                  <span>01</span>
                  <div><strong>We read the context</strong><small>Your product, team, and constraints come first.</small></div>
                </li>
                <li>
                  <span>02</span>
                  <div><strong>We check the fit</strong><small>You get a focused reply with the useful questions.</small></div>
                </li>
                <li>
                  <span>03</span>
                  <div><strong>We shape the next step</strong><small>Only continue when the direction feels right.</small></div>
                </li>
              </ol>
              <div className="contact-panel__signals" aria-label="Contact principles">
                <span><i className="bi bi-shield-check" aria-hidden="true" /> No obligation</span>
                <span><i className="bi bi-globe2" aria-hidden="true" /> Remote-first</span>
              </div>
            </section>
          </Spotlight>
        </Reveal>
      </div>
    </section>
  );
}
