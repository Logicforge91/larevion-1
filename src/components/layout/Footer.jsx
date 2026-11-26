import { memo, useEffect, useState } from 'react';
import { footerPageItems, getNavigationHref, navigationItems } from '../../config/navigation';
import { analyticsConfigured, getAnalyticsConsent, setAnalyticsConsent, trackPageView } from '../../utils/analytics';
import BrandLogo from '../shared/BrandLogo';

function AnalyticsPreference() {
  const [enabled, setEnabled] = useState(getAnalyticsConsent);

  useEffect(() => {
    if (!enabled) return undefined;
    trackPageView();
    window.addEventListener('popstate', trackPageView);
    return () => {
      window.removeEventListener('popstate', trackPageView);
    };
  }, [enabled]);

  if (!analyticsConfigured) return null;

  const toggleConsent = () => {
    const next = !enabled;
    setAnalyticsConsent(next);
    setEnabled(next);
  };

  return (
    <button className="footer-analytics" type="button" aria-pressed={enabled} onClick={toggleConsent}>
      <i className={`bi ${enabled ? 'bi-toggle-on' : 'bi-toggle-off'}`} aria-hidden="true" />
      Analytics {enabled ? 'on' : 'off'}
    </button>
  );
}

export default memo(function Footer() {
  return (
    <footer>
      <div className="site-container footer-outro">
        <div className="footer-outro__copy">
          <span className="footer-outro__eyebrow">
            <span className="footer-outro__eyebrow-index">01</span>
            <span className="footer-outro__eyebrow-track" aria-hidden="true"><i /></span>
            <span className="footer-outro__eyebrow-label">Software for what comes next</span>
          </span>
          <h2>Build for where your business is going.</h2>
        </div>
        <div className="footer-outro__actions">
          <span className="footer-outro__availability"><i aria-hidden="true" />Taking on selected product engagements</span>
          <a className="footer-outro__action" href={getNavigationHref('contact')}>
            Open contact channel <i className="bi bi-arrow-up-right" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="site-container footer-main">
        <div className="footer-intro">
          <a href="/" className="footer-logo" aria-label="Back to the top">
            <BrandLogo />
          </a>
          <p className="footer-tagline">
            Evolving Ideas Into Technology. Larevion delivers software, API, and data
            solutions for organizations building for what’s next.
          </p>
          <div className="footer-location">
            <p className="footer-location__label">Location / availability</p>
            <address>
              <strong>Remote-first software studio</strong>
              <span>Serving organizations worldwide</span>
            </address>
            <a href={getNavigationHref('contact')}>
              Start a conversation <i className="bi bi-arrow-up-right" aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav className="footer-nav footer-nav--quick" aria-label="Quick navigation">
          <p><span className="footer-nav__index">01</span>Quick navigation</p>
          <div className="footer-quick-links">
            {navigationItems.map(({ id, label }) => <a href={getNavigationHref(id)} key={id}>{label}</a>)}
          </div>
        </nav>

        <nav className="footer-nav footer-nav--legal" aria-label="Legal and site pages">
          <p><span className="footer-nav__index">02</span>Company pages</p>
          <div className="footer-legal-links">
            {footerPageItems.map(({ id, label }) => <a href={getNavigationHref(id)} key={id}>{label}</a>)}
          </div>
        </nav>
      </div>

      <div className="site-container footer-bottom">
        <div className="footer-bottom__meta">
          <p>&copy; {new Date().getFullYear()} LAREVION TECHNOLOGIES. All rights reserved.</p>
          <p>IT &amp; Software Development</p>
          <AnalyticsPreference />
        </div>
        <p className="footer-brand-tagline">Evolving Ideas Into Technology.</p>
      </div>
    </footer>
  );
});
