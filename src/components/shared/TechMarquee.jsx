import { useRef, useState } from 'react';
import { MotionToggle } from './ui';
import { useLoopMotion } from '../../hooks/useLoopMotion';

const technologyGroups = [
  {
    name: 'Languages',
    summary: 'Primary languages used across application and data layers',
    icon: 'bi-braces',
    technologies: ['PHP 8.x', 'Java 17', 'JavaScript', 'SQL'],
  },
  {
    name: 'Frameworks',
    summary: 'Backend frameworks and application foundations',
    icon: 'bi-boxes',
    technologies: ['Laravel', 'Lumen', 'Core PHP', 'Spring Boot', 'Spring MVC', 'Spring Security'],
  },
  {
    name: 'Backend engineering',
    summary: 'Service design, APIs, and secure application access',
    icon: 'bi-hdd-network',
    technologies: ['REST APIs', 'API Integration', 'JSON', 'MVC', 'OOP', 'Microservices', 'Authentication', 'Authorization', 'JWT'],
  },
  {
    name: 'Data & performance',
    summary: 'Reliable persistence and efficient query workloads',
    icon: 'bi-database-check',
    technologies: ['MySQL', 'Eloquent ORM', 'Hibernate/JPA', 'Redis', 'Schema Design', 'Indexing', 'Query Tuning', 'N+1 Query Optimization'],
  },
  {
    name: 'Cloud',
    summary: 'AWS services used for application infrastructure',
    icon: 'bi-cloud-check',
    technologies: ['AWS S3', 'AWS EC2', 'AWS RDS'],
  },
  {
    name: 'Tools & practices',
    summary: 'Team workflows, delivery discipline, and production ownership',
    icon: 'bi-kanban',
    technologies: ['Git', 'GitHub', 'GitLab', 'Composer', 'Maven', 'Postman', 'Jira', 'Agile/Scrum', 'SDLC', 'Code Review', 'Production Support'],
  },
];

const stackLayers = [
  {
    number: '01',
    name: 'Runtime',
    caption: 'Language foundations',
    icon: 'bi-braces',
    groups: ['Languages', 'Frameworks'],
  },
  {
    number: '02',
    name: 'Services',
    caption: 'Application boundaries',
    icon: 'bi-diagram-3',
    groups: ['Backend engineering'],
  },
  {
    number: '03',
    name: 'Data',
    caption: 'Persistence & performance',
    icon: 'bi-database-check',
    groups: ['Data & performance'],
  },
  {
    number: '04',
    name: 'Platform',
    caption: 'Cloud & delivery',
    icon: 'bi-cloud-check',
    groups: ['Cloud', 'Tools & practices'],
  },
];

const technologyCount = technologyGroups.reduce(
  (count, group) => count + group.technologies.length,
  0,
);

const technologyLanes = [
  {
    label: 'Build',
    direction: 'forward',
    items: technologyGroups.slice(0, 3).flatMap((group) => group.technologies),
  },
  {
    label: 'Operate',
    direction: 'reverse',
    items: technologyGroups.slice(3).flatMap((group) => group.technologies),
  },
];

export default function TechMarquee() {
  const flowRef = useRef(null);
  const [activeGroupName, setActiveGroupName] = useState('Backend engineering');
  const { reducedMotion, paused, togglePaused, isPaused } = useLoopMotion(flowRef);
  const activeGroup = technologyGroups.find(({ name }) => name === activeGroupName) ?? technologyGroups[0];

  const selectGroup = (groupName) => setActiveGroupName(groupName);

  return (
    <section id="technologies" className="tech-index-section" aria-labelledby="techIndexTitle">
      <div className="site-container">
        <div className="tech-index-heading">
          <div>
            <div className="tech-index-edition"><i className="bi bi-layers" aria-hidden="true" />Technology stack</div>
            <h2 id="techIndexTitle">Technologies chosen for the work.</h2>
          </div>
          <p>Practical tools for building, connecting, and maintaining dependable software.</p>
        </div>

        <div className="tech-index-meta">
          <span><strong>{technologyCount}</strong> technologies</span>
          <span><strong>{technologyGroups.length}</strong> skill areas</span>
          <span className="tech-index-status"><i aria-hidden="true" /> Selected for practical delivery</span>
        </div>

        <div className="tech-stack-visual" aria-label="Technology stack architecture">
          <div className="tech-stack-visual__layers" role="group" aria-label="Technology architecture layers">
            <div className="tech-stack-visual__legend">
              <span><i aria-hidden="true" /> Stack map</span>
              <small>Select a layer to inspect its delivery role</small>
            </div>
            <div className="tech-stack-layers">
              {stackLayers.map((layer, layerIndex) => (
                <div className="tech-stack-layer" key={layer.name}>
                  <div className="tech-stack-layer__label">
                    <span>{layer.number}</span>
                    <div>
                      <strong>{layer.name}</strong>
                      <small>{layer.caption}</small>
                    </div>
                  </div>
                  <div className="tech-stack-layer__nodes">
                    {layer.groups.map((groupName) => {
                      const group = technologyGroups.find(({ name }) => name === groupName);
                      if (!group) return null;
                      const selected = group.name === activeGroup.name;
                      return (
                        <button
                          aria-controls="techStackDetail"
                          aria-pressed={selected}
                          className={`tech-stack-node${selected ? ' is-active' : ''}`}
                          key={group.name}
                          onClick={() => selectGroup(group.name)}
                          type="button"
                        >
                          <i className={`bi ${group.icon}`} aria-hidden="true" />
                          <span>{group.name}</span>
                          <small>{group.technologies.length} items</small>
                          <i className="bi bi-arrow-up-right" aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                  {layerIndex < stackLayers.length - 1 && <span className="tech-stack-layer__connector" aria-hidden="true" />}
                </div>
              ))}
            </div>
          </div>

          <aside className="tech-stack-detail" id="techStackDetail" aria-live="polite" aria-labelledby="techStackDetailTitle">
            <div className="tech-stack-detail__status"><span /><span>ACTIVE LAYER</span><strong>{activeGroup.technologies.length} nodes</strong></div>
            <div className="tech-stack-detail__icon"><i className={`bi ${activeGroup.icon}`} aria-hidden="true" /></div>
            <p className="tech-stack-detail__eyebrow">{activeGroup.name}</p>
            <h3 id="techStackDetailTitle">{activeGroup.summary}</h3>
            <p className="tech-stack-detail__copy">A focused set of tools selected for dependable delivery, clear ownership, and practical production support.</p>
            <div className="tech-stack-detail__nodes" aria-label={`${activeGroup.name} technologies`}>
              {activeGroup.technologies.map((technology) => <span key={technology}><i aria-hidden="true" />{technology}</span>)}
            </div>
          </aside>
        </div>

        <div ref={flowRef} className="tech-flow" data-paused={isPaused} role="region" aria-label="Continuous technology index">
          <div className="tech-flow__toolbar">
            <span><i className="bi bi-stars" aria-hidden="true" /> Languages, platforms &amp; tools</span>
            {reducedMotion ? (
              <span className="tech-flow__motion-note">Motion minimized</span>
            ) : (
              <MotionToggle
                className="tech-flow__toggle"
                paused={paused}
                onToggle={togglePaused}
                pauseLabel="Pause flow"
                resumeLabel="Resume flow"
              />
            )}
          </div>

          <div className="tech-flow__viewport" data-static={isPaused}>
            {technologyLanes.map(({ label, direction, items }) => (
              <div className="tech-flow__lane" key={label}>
                <span className="tech-flow__lane-label">{label}</span>
                <div className="tech-flow__clip" tabIndex={isPaused ? 0 : undefined} aria-label={`${label} technologies`}>
                  <div className={`tech-flow__track${direction === 'reverse' ? ' is-reversed' : ''}`} aria-hidden="true">
                    {[false, true].map((isClone) => (
                      <div className="tech-flow__group" key={`${label}-${isClone ? 'clone' : 'main'}`}>
                        {items.map((technology, index) => (
                          <span className="tech-flow__item" key={`${technology}-${index}`}>
                            <i aria-hidden="true" />{technology}
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="visually-hidden">
            {technologyGroups.map((group) => (
              <div key={group.name}>
                <h3>{group.name}</h3>
                <ul>{group.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
