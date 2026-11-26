import { useState } from 'react';
import { Reveal, Spotlight } from '../components/shared/ui';
import { getNavigationHref } from '../config/navigation';
import { articles, profile, projects, services, skills } from '../data/portfolio.js';

function BrandIdentity() {
  return (
    <div className="profile-index" aria-label="Larevion company identity">
      <span className="profile-index__number" aria-hidden="true">L</span>
      <span className="profile-index__copy">
        <strong>{profile.name}</strong>
        <small>{profile.tagline}</small>
      </span>
    </div>
  );
}

function CompanyCard() {
  return (
    <Reveal>
      <Spotlight as="aside" className="profile-card" aria-label="Larevion company profile">
        <div className="profile-card__header">
          <span>COMPANY PROFILE</span>
          <span><i aria-hidden="true" />TECHNOLOGY COMPANY</span>
        </div>
        <div className="profile-ring"><span>L</span></div>
        <div className="profile-card__intro">
          <h3>{profile.name}</h3>
          <p>{profile.summary}</p>
        </div>
        <dl className="profile-facts">
          <div><dt>Industry</dt><dd>{profile.industry}</dd></div>
          <div><dt>Personality</dt><dd>{profile.personality.join(' · ')}</dd></div>
          <div><dt>Core values</dt><dd>{profile.coreValues.join(' · ')}</dd></div>
          <div><dt>Vision</dt><dd>{profile.vision}</dd></div>
        </dl>
        <CompanyStats />
      </Spotlight>
    </Reveal>
  );
}

const statModes = [
  {
    key: 'delivery',
    label: 'Delivery footprint',
    metrics: [
      [projects.length, 'solution patterns'],
      [services.length, 'core service lines'],
      [profile.focus.length, 'engineering focus areas'],
    ],
  },
  {
    key: 'knowledge',
    label: 'Knowledge system',
    metrics: [
      [articles.length, 'technical guides'],
      [skills.length, 'capability modules'],
      [profile.coreValues.length, 'operating principles'],
    ],
  },
  {
    key: 'trust',
    label: 'Trust signals',
    metrics: [
      [profile.coreValues.length, 'published values'],
      [profile.personality.length, 'brand qualities'],
      [profile.focus.length, 'defined focus areas'],
    ],
  },
];

function CompanyStats() {
  const [activeKey, setActiveKey] = useState(statModes[0].key);
  const activeMode = statModes.find(({ key }) => key === activeKey) ?? statModes[0];

  return (
    <div className="company-stats" aria-label="Interactive company statistics">
      <div className="company-stats__header">
        <span>Company signals</span>
        <span>LIVE INDEX</span>
      </div>
      <div className="company-stats__tabs" role="tablist" aria-label="Company statistics views">
        {statModes.map((mode) => (
          <button
            aria-selected={activeMode.key === mode.key}
            className={activeMode.key === mode.key ? 'is-active' : ''}
            id={`stats-tab-${mode.key}`}
            key={mode.key}
            onClick={() => setActiveKey(mode.key)}
            role="tab"
            type="button"
          >
            {mode.label}
          </button>
        ))}
      </div>
      <div className="company-stats__grid" role="tabpanel" aria-labelledby={`stats-tab-${activeMode.key}`}>
        {activeMode.metrics.map(([value, label]) => (
          <div key={label}><strong>{value}</strong><span>{label}</span></div>
        ))}
      </div>
    </div>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="about-section" aria-labelledby="aboutTitle">
      <div className="site-container split-layout">
        <Reveal className="section-copy">
          <BrandIdentity />
          <h2 id="aboutTitle">A technology company focused on dependable digital products.</h2>
          <p>{profile.introduction}</p>
          <p>{profile.approach}</p>
          <a className="btn btn-primary" href={getNavigationHref('services')}>
            Explore our services <i className="bi bi-arrow-down-right" aria-hidden="true" />
          </a>
        </Reveal>
        <CompanyCard />
      </div>
    </section>
  );
}
