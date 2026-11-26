export const navigationItems = [
  { id: 'hero', label: 'Home', path: '/', primary: true },
  { id: 'about', label: 'About Us', path: '/about', primary: true },
  { id: 'services', label: 'Services', path: '/services', primary: true },
  { id: 'industries', label: 'Industries', path: '/industries', primary: false },
  { id: 'technologies', label: 'Technologies', path: '/technologies', primary: true },
  { id: 'skills', label: 'Capabilities', path: '/skills', primary: false },
  { id: 'integrations', label: 'Integrations', path: '/integrations', primary: false },
  { id: 'projects', label: 'Portfolio', path: '/projects', primary: true },
  { id: 'impact', label: 'Case Studies', path: '/impact', primary: false },
  { id: 'process', label: 'Our Process', path: '/process', primary: false },
  { id: 'why-us', label: 'Why Choose Us', path: '/why-us', primary: false },
  { id: 'team', label: 'Our Team', path: '/team', primary: false },
  { id: 'testimonials', label: 'Our Commitment', path: '/testimonials', primary: false },
  { id: 'articles', label: 'Blog', path: '/articles', primary: true },
  { id: 'careers', label: 'Careers', path: '/careers', primary: false },
  { id: 'faq', label: 'FAQ', path: '/faq', primary: false },
  { id: 'contact', label: 'Contact', path: '/contact', primary: true },
];

export const footerPageItems = [
  { id: 'privacy-policy', label: 'Privacy Policy', path: '/privacy-policy' },
  { id: 'terms-conditions', label: 'Terms & Conditions', path: '/terms-conditions' },
  { id: 'cookie-policy', label: 'Cookie Policy', path: '/cookie-policy' },
  { id: 'sitemap', label: 'Sitemap', path: '/sitemap' },
];

const allNavigationItems = [...navigationItems, ...footerPageItems];
const navigationById = new Map(allNavigationItems.map((item) => [item.id, item]));
const navigationByPath = new Map(allNavigationItems.map((item) => [item.path, item]));

export const primaryNavigationItems = new Set(
  navigationItems.filter(({ primary }) => primary).map(({ id }) => id),
);

export const headerNavigationItems = navigationItems.filter(({ primary }) => primary);

export const headerMenuGroups = [
  {
    id: 'capabilities',
    label: 'Capabilities',
    items: ['skills', 'integrations', 'industries'].map((id) => navigationById.get(id)),
  },
  {
    id: 'company',
    label: 'Company',
    items: ['impact', 'process', 'why-us', 'team', 'testimonials', 'careers', 'faq'].map((id) => navigationById.get(id)),
  },
];

export const observedSectionIds = navigationItems.map(({ id }) => id);

export function getNavigationHref(id) {
  return navigationById.get(id)?.path ?? `/${id}`;
}

export function getNavigationId(pathname = '/') {
  const path = pathname.replace(/\/+$/, '') || '/';
  return navigationByPath.get(path)?.id ?? null;
}

export function getNavigationTitle(id) {
  if (id === 'hero') return 'Larevion Technologies | Backend, API & Data Engineering';
  const item = navigationById.get(id);
  return item ? `${item.label} | Larevion Technologies` : 'Page not found | Larevion Technologies';
}
