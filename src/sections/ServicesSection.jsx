import { useRef, useState } from 'react';
import { Reveal, SectionHeading } from '../components/shared/ui';
import { getNavigationHref } from '../config/navigation';
import { services } from '../data/portfolio.js';

const serviceSignals = {
  'Backend development': ['Business rules', 'Permissions', 'Queues & jobs'],
  'API development': ['Clear contracts', 'Validation', 'Connected services'],
  'Database design': ['Useful schemas', 'Data integrity', 'Query clarity'],
};

export default function ServicesSection() {
  return (
    <section id="services" className="services-section" aria-labelledby="servicesTitle">
      <div className="site-container">
        <SectionHeading eyebrow="Services" id="servicesTitle" title="Software services for modern business.">
          Larevion delivers software engineering across backend systems, APIs, and data platforms.
        </SectionHeading>

        <ServicesExplorer />
      </div>
    </section>
  );
}

function ServicesExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const serviceButtonRefs = useRef([]);
  const activeService = services[activeIndex] ?? services[0];
  const activeSignals = serviceSignals[activeService?.title] ?? [];

  const selectService = (index, shouldFocus = false) => {
    const nextIndex = (index + services.length) % services.length;
    setActiveIndex(nextIndex);
    if (shouldFocus) serviceButtonRefs.current[nextIndex]?.focus();
  };

  const handleServiceKeyDown = (event, index) => {
    if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home') selectService(0, true);
    else if (event.key === 'End') selectService(services.length - 1, true);
    else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') selectService(index + 1, true);
    else selectService(index - 1, true);
  };

  return (
    <>
      <div className="services-grid" role="list" aria-label="Backend engineering services">
        {services.map((service, index) => {
          const selected = index === activeIndex;
          return (
            <Reveal
              as="article"
              role="listitem"
              className={`service-card${index === 0 ? ' service-card--featured' : ''}${selected ? ' is-active' : ''}`}
              key={service.title}
            >
              <span className="service-card__index" aria-hidden="true">0{index + 1}</span>
              <header className="service-card__header">
                <span>What we do</span>
                <i className={`bi ${service.icon}`} aria-hidden="true" />
              </header>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="service-card__capability">{service.capability}</span>
              <div className="service-card__actions">
                <button
                  ref={(element) => { serviceButtonRefs.current[index] = element; }}
                  type="button"
                  className="service-card__select"
                  aria-controls="servicesDetail"
                  aria-label={`Inspect ${service.title} service`}
                  aria-pressed={selected}
                  onClick={() => selectService(index)}
                  onKeyDown={(event) => handleServiceKeyDown(event, index)}
                >
                  {selected ? 'Selected service' : 'Inspect service'}
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                </button>
                <a href={getNavigationHref('contact')}>Discuss this service <i className="bi bi-arrow-up-right" aria-hidden="true" /></a>
              </div>
            </Reveal>
          );
        })}
      </div>

      {activeService && (
        <aside className="services-detail" id="servicesDetail" aria-live="polite" aria-labelledby="servicesDetailTitle">
          <div className="services-detail__signal"><span /><span>SELECTED CAPABILITY</span><strong>{String(activeIndex + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</strong></div>
          <div className="services-detail__copy">
            <div className="services-detail__icon"><i className={`bi ${activeService.icon}`} aria-hidden="true" /></div>
            <div>
              <p className="services-detail__eyebrow">{activeService.capability}</p>
              <h3 id="servicesDetailTitle">{activeService.title}</h3>
              <p>{activeService.description}</p>
            </div>
          </div>
          <ul className="services-detail__signals" aria-label={`${activeService.title} focus areas`}>
            {activeSignals.map((signal) => <li key={signal}>{signal}</li>)}
          </ul>
          <a className="services-detail__cta" href={getNavigationHref('contact')}>Start a conversation <i className="bi bi-arrow-up-right" aria-hidden="true" /></a>
        </aside>
      )}
    </>
  );
}
