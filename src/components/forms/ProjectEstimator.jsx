import { useMemo, useState } from 'react';

const serviceOptions = [
  { value: 'new-product', label: 'New product', detail: 'A focused product or workflow from the ground up', low: 12000, high: 24000 },
  { value: 'existing-system', label: 'Existing system', detail: 'Extend, stabilize, or modernize an application', low: 6000, high: 14000 },
  { value: 'api-data', label: 'API & data platform', detail: 'Backend services, integrations, or database work', low: 8000, high: 18000 },
  { value: 'optimization', label: 'Support & optimization', detail: 'A targeted improvement, audit, or performance pass', low: 2500, high: 7500 },
];

const scopeOptions = [
  { value: 'focused', label: 'Focused', detail: 'One workflow or a clear technical slice', factor: .8 },
  { value: 'standard', label: 'Standard', detail: 'A product area with connected flows', factor: 1 },
  { value: 'multi-workflow', label: 'Multi-workflow', detail: 'Several roles, integrations, or operating paths', factor: 1.35 },
];

const timelineOptions = [
  { value: 'steady', label: 'Steady delivery', factor: 1 },
  { value: 'accelerated', label: 'Accelerated', factor: 1.2 },
  { value: 'exploratory', label: 'Not sure yet', factor: 1.08 },
];

function roundEstimate(value) {
  return Math.max(500, Math.round(value / 500) * 500);
}

function formatEstimate(value) {
  return `$${Math.round(value / 1000)}k`;
}

export default function ProjectEstimator() {
  const [service, setService] = useState(serviceOptions[0].value);
  const [scope, setScope] = useState(scopeOptions[1].value);
  const [timeline, setTimeline] = useState(timelineOptions[0].value);

  const estimate = useMemo(() => {
    const selectedService = serviceOptions.find((option) => option.value === service) ?? serviceOptions[0];
    const selectedScope = scopeOptions.find((option) => option.value === scope) ?? scopeOptions[1];
    const selectedTimeline = timelineOptions.find((option) => option.value === timeline) ?? timelineOptions[0];
    return {
      service: selectedService,
      scope: selectedScope,
      timeline: selectedTimeline,
      low: roundEstimate(selectedService.low * selectedScope.factor * selectedTimeline.factor),
      high: roundEstimate(selectedService.high * selectedScope.factor * selectedTimeline.factor),
    };
  }, [scope, service, timeline]);

  const useEstimate = () => {
    const summary = [
      `I used the Larevion project estimator for ${estimate.service.label.toLowerCase()}.`,
      `The initial scope is ${estimate.scope.label.toLowerCase()} with ${estimate.timeline.label.toLowerCase()}.`,
      `The indicative planning range is ${formatEstimate(estimate.low)}–${formatEstimate(estimate.high)} USD.`,
      'Here is the product context and challenge:',
    ].join(' ');

    try {
      window.sessionStorage.setItem('larevion-contact-intent', 'estimate');
      window.sessionStorage.setItem('larevion-contact-suggestion', summary);
      window.sessionStorage.setItem('larevion-contact-estimate', JSON.stringify({
        service: estimate.service.label,
        scope: estimate.scope.label,
        timeline: estimate.timeline.label,
        low: estimate.low,
        high: estimate.high,
      }));
    } catch {
      // The contact form remains usable when storage is unavailable.
    }
    window.dispatchEvent(new CustomEvent('portfolio:estimate-ready', { detail: { intent: 'estimate', message: summary } }));
    window.setTimeout(() => document.querySelector('#contactMessage')?.focus(), 0);
  };

  return (
    <section className="project-estimator" id="projectEstimator" aria-labelledby="projectEstimatorTitle">
      <div className="project-estimator__header">
        <div>
          <span className="project-estimator__eyebrow"><i aria-hidden="true" />AI-assisted planning tool</span>
          <h3 id="projectEstimatorTitle">Shape an indicative project range.</h3>
        </div>
        <span className="project-estimator__signal" aria-hidden="true">01 / 03</span>
      </div>

      <div className="project-estimator__controls">
        <ChoiceGroup label="What are you planning?" value={service} options={serviceOptions} onChange={setService} />
        <ChoiceGroup label="How broad is the first scope?" value={scope} options={scopeOptions} onChange={setScope} />
        <ChoiceGroup label="What delivery pace fits?" value={timeline} options={timelineOptions} onChange={setTimeline} compact />
      </div>

      <div className="project-estimator__result" aria-live="polite">
        <div>
          <span>Indicative planning range <small>USD</small></span>
          <strong>{formatEstimate(estimate.low)} <b>—</b> {formatEstimate(estimate.high)}</strong>
        </div>
        <button type="button" onClick={useEstimate}>Use this in an enquiry <i className="bi bi-arrow-up-right" aria-hidden="true" /></button>
      </div>
      <p className="project-estimator__note">This is a planning signal, not a fixed quote. A clear brief is needed before scope and pricing are confirmed.</p>
    </section>
  );
}

function ChoiceGroup({ compact = false, label, onChange, options, value }) {
  return (
    <fieldset className={`project-estimator__group${compact ? ' is-compact' : ''}`}>
      <legend>{label}</legend>
      <div>
        {options.map((option) => (
          <button
            aria-pressed={value === option.value}
            className={value === option.value ? 'is-active' : ''}
            key={option.value}
            onClick={() => onChange(option.value)}
            type="button"
          >
            <span>{option.label}</span>
            {!compact && <small>{option.detail}</small>}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
