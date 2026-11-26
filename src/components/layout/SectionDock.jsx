const dockItems = [
  { id: 'hero', label: 'Start' },
  { id: 'about', label: 'Profile' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Work' },
  { id: 'contact', label: 'Connect' },
];

export default function SectionDock({ activeSection = 'hero' }) {
  return (
    <nav className="section-dock" aria-label="Page section index">
      <span className="section-dock__eyebrow">INDEX / 05</span>
      <div className="section-dock__items">
        {dockItems.map(({ id, label }, index) => {
          const active = activeSection === id;
          return (
            <a
              href={`#${id}`}
              className={active ? 'is-active' : ''}
              aria-current={active ? 'location' : undefined}
              key={id}
            >
              <span className="section-dock__index">0{index + 1}</span>
              <span className="section-dock__dot" aria-hidden="true" />
              <span className="section-dock__label">{label}</span>
            </a>
          );
        })}
      </div>
      <span className="section-dock__status"><i aria-hidden="true" />LIVE INDEX</span>
    </nav>
  );
}
