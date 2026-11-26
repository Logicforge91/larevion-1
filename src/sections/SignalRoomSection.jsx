import { useMemo, useState } from 'react';
import { Reveal, SectionHeading } from '../components/shared/ui';
import { getNavigationHref } from '../config/navigation';

const signals = [
  {
    id: 'friction',
    label: 'Work feels scattered',
    icon: 'bi-shuffle',
    status: 'FRICTION DETECTED',
    title: 'Turn handoffs into one dependable flow.',
    summary: 'When work lives across inboxes, spreadsheets, and half-connected tools, the first move is to make ownership and state visible.',
    steps: ['Map the real handoffs', 'Model the states that matter', 'Give every role one clear next move'],
    signals: ['Workflow map', 'Role boundaries', 'Visible state'],
    confidence: 88,
    accent: 'var(--red)',
  },
  {
    id: 'scale',
    label: 'The system is slowing down',
    icon: 'bi-speedometer2',
    status: 'CAPACITY SIGNAL',
    title: 'Find the constraint before adding more hardware.',
    summary: 'Slow software is a symptom, not a diagnosis. We trace the request, query, queue, and integration path before choosing a fix.',
    steps: ['Trace the request path', 'Measure the expensive work', 'Make the next bottleneck observable'],
    signals: ['Query shape', 'Queue pressure', 'Useful telemetry'],
    confidence: 76,
    accent: 'var(--slate)',
  },
  {
    id: 'data',
    label: 'Data cannot answer quickly',
    icon: 'bi-diagram-3',
    status: 'CLARITY NEEDED',
    title: 'Create a shared language for the business.',
    summary: 'Reliable decisions need more than a database. They need definitions, boundaries, and information that arrives in a form people can trust.',
    steps: ['Name the important entities', 'Protect the source of truth', 'Deliver the view each role needs'],
    signals: ['Useful schema', 'Clean contracts', 'Trusted reporting'],
    confidence: 91,
    accent: 'var(--red)',
  },
  {
    id: 'launch',
    label: 'A new product needs shape',
    icon: 'bi-compass',
    status: 'DIRECTION OPEN',
    title: 'Make the first version a useful signal.',
    summary: 'A new product gets clearer when the first release proves one valuable behavior instead of trying to become the whole roadmap at once.',
    steps: ['Choose the smallest useful loop', 'Design the boundaries around it', 'Leave room for the next decision'],
    signals: ['Product loop', 'Technical shape', 'Next decision'],
    confidence: 84,
    accent: 'var(--red)',
  },
];

function prepareConversation(signal) {
  const message = [
    `I used the Larevion Signal Room and recognised this starting point: ${signal.label.toLowerCase()}.`,
    `The direction I want to explore is: ${signal.title}`,
    `The first useful moves are ${signal.steps.join(', ').toLowerCase()}.`,
    'Here is the context behind the challenge:',
  ].join(' ');

  try {
    window.sessionStorage.setItem('larevion-contact-intent', 'signal-room');
    window.sessionStorage.setItem('larevion-contact-signal', signal.id);
    window.sessionStorage.setItem('larevion-contact-suggestion', message);
  } catch {
    // The contact page remains useful when session storage is unavailable.
  }
  window.location.assign(getNavigationHref('contact'));
}

export default function SignalRoomSection() {
  const [activeId, setActiveId] = useState(signals[0].id);
  const activeSignal = useMemo(
    () => signals.find(({ id }) => id === activeId) ?? signals[0],
    [activeId],
  );

  return (
    <section id="signal-room" className="signal-room-section" aria-labelledby="signalRoomTitle">
      <div className="site-container">
        <SectionHeading
          eyebrow="Signal room / a Larevion original"
          id="signalRoomTitle"
          title="Start with the signal, not the software."
        >
          Every useful system begins with a real change in the work. Pick the signal that feels familiar and see how Larevion turns it into a practical first move.
        </SectionHeading>

        <div className="signal-room" style={{ '--signal-accent': activeSignal.accent }}>
          <Reveal className="signal-room__chooser">
            <div className="signal-room__chooser-top">
              <span className="signal-room__label"><i aria-hidden="true" />What changed?</span>
              <span className="signal-room__counter">{String(signals.indexOf(activeSignal) + 1).padStart(2, '0')} / {String(signals.length).padStart(2, '0')}</span>
            </div>
            <div className="signal-room__tabs" role="tablist" aria-label="Choose a business signal">
              {signals.map((signal, index) => (
                <button
                  type="button"
                  role="tab"
                  id={`signal-tab-${signal.id}`}
                  aria-selected={activeSignal.id === signal.id}
                  aria-controls="signal-room-panel"
                  className={activeSignal.id === signal.id ? 'is-active' : ''}
                  key={signal.id}
                  onClick={() => setActiveId(signal.id)}
                >
                  <span className="signal-room__tab-index">0{index + 1}</span>
                  <i className={`bi ${signal.icon}`} aria-hidden="true" />
                  <span>{signal.label}</span>
                  <i className="bi bi-arrow-up-right" aria-hidden="true" />
                </button>
              ))}
            </div>
            <p className="signal-room__note">No jargon quiz. No “book a demo” gate. Just a clearer way to describe what needs to change.</p>
          </Reveal>

          <Reveal className="signal-room__readout" id="signal-room-panel" role="tabpanel" aria-labelledby={`signal-tab-${activeSignal.id}`}>
            <div className="signal-room__readout-head">
              <span><i aria-hidden="true" />{activeSignal.status}</span>
              <span>LIVE INTERPRETATION</span>
            </div>
            <div className="signal-room__readout-copy">
              <p className="signal-room__readout-kicker">The first useful direction</p>
              <h3>{activeSignal.title}</h3>
              <p>{activeSignal.summary}</p>
            </div>
            <ol className="signal-room__steps">
              {activeSignal.steps.map((step, index) => (
                <li key={step}>
                  <span>0{index + 1}</span>
                  <strong>{step}</strong>
                </li>
              ))}
            </ol>
            <div className="signal-room__bottom">
              <div className="signal-room__signals" aria-label="Signals in this direction">
                {activeSignal.signals.map((signal) => <span key={signal}>{signal}</span>)}
              </div>
              <div className="signal-room__confidence" aria-label={`${activeSignal.confidence}% direction confidence`}>
                <div><span>Direction confidence</span><strong>{activeSignal.confidence}%</strong></div>
                <span className="signal-room__meter"><i style={{ width: `${activeSignal.confidence}%` }} /></span>
              </div>
            </div>
            <button className="signal-room__cta" type="button" onClick={() => prepareConversation(activeSignal)}>
              Use this as my starting point <i className="bi bi-arrow-up-right" aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        <p className="signal-room__disclaimer">A starting direction is not a proposal. The useful work begins when we add your context, constraints, and definition of success.</p>
      </div>
    </section>
  );
}
