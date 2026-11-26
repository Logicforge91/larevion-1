import { Reveal, SectionHeading } from '../components/shared/ui';
import { getNavigationHref } from '../config/navigation';

const pathways = [
  {
    id: 'clients',
    eyebrow: 'For clients',
    icon: 'bi-compass',
    title: 'Turn a business challenge into a clear next move.',
    description: 'Use the Signal Room to name the friction, then carry that direction into a useful project conversation.',
    links: [
      { label: 'Run the Signal Room', href: '#signal-room', icon: 'bi-broadcast-pin' },
      { label: 'Start an enquiry', href: getNavigationHref('contact'), icon: 'bi-arrow-up-right' },
    ],
  },
  {
    id: 'developers',
    eyebrow: 'For developers',
    icon: 'bi-code-slash',
    title: 'See how we think about systems that have to hold up.',
    description: 'Explore the stack, read practical engineering notes, or understand the kind of work and ownership Larevion makes room for.',
    links: [
      { label: 'Explore the stack', href: getNavigationHref('technologies'), icon: 'bi-layers' },
      { label: 'Read engineering notes', href: getNavigationHref('articles'), icon: 'bi-arrow-up-right' },
      { label: 'Join the talent network', href: getNavigationHref('careers'), icon: 'bi-arrow-up-right' },
    ],
  },
  {
    id: 'everyone',
    eyebrow: 'For everyone',
    icon: 'bi-people',
    title: 'Understand the company before you decide to talk.',
    description: 'Meet the values, working style, and practical questions behind the Larevion approach—without needing a technical vocabulary.',
    links: [
      { label: 'Meet Larevion', href: getNavigationHref('about'), icon: 'bi-arrow-up-right' },
      { label: 'See how we work', href: getNavigationHref('why-us'), icon: 'bi-arrow-up-right' },
      { label: 'Read the FAQ', href: getNavigationHref('faq'), icon: 'bi-arrow-up-right' },
    ],
  },
];

export default function AudiencePathsSection() {
  return (
    <section id="audience-paths" className="audience-paths-section" aria-labelledby="audiencePathsTitle">
      <div className="site-container">
        <SectionHeading
          eyebrow="Choose your route"
          id="audiencePathsTitle"
          title="A useful website gives every visitor somewhere to go next."
        >
          Whether you are considering a project, exploring the engineering, or simply getting to know the company, start with the path that matches your reason for being here.
        </SectionHeading>

        <div className="audience-paths" role="list" aria-label="Visitor routes">
          {pathways.map((pathway, index) => (
            <Reveal as="article" className={`audience-path audience-path--${pathway.id}`} role="listitem" key={pathway.id}>
              <div className="audience-path__top">
                <span className="audience-path__index">0{index + 1}</span>
                <i className={`bi ${pathway.icon}`} aria-hidden="true" />
                <span>{pathway.eyebrow}</span>
              </div>
              <h3>{pathway.title}</h3>
              <p>{pathway.description}</p>
              <div className="audience-path__links">
                {pathway.links.map((link) => (
                  <a href={link.href} key={link.label}>
                    <span>{link.label}</span>
                    <i className={`bi ${link.icon}`} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
