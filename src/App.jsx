import { lazy, memo, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { getNavigationHref, getNavigationId, getNavigationTitle } from './config/navigation';
import TechMarquee from './components/shared/TechMarquee';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import PrintPortfolio from './components/layout/PrintPortfolio';
import ScrollTopButton from './components/layout/ScrollTopButton';
import SectionDock from './components/layout/SectionDock';
import AmbientField from './components/shared/AmbientField';
import { useCommandPalette } from './hooks/useCommandPalette';
import { useHashNavigation } from './hooks/useHashNavigation';
import { usePageState } from './hooks/usePageState';
import AboutSection from './sections/AboutSection';
import ArticlesSection from './sections/ArticlesSection';
import ContactSection from './sections/ContactSection';
import HeroSection from './sections/HeroSection';
import ProjectsSection from './sections/ProjectsSection';
import IntegrationsSection from './sections/IntegrationsSection';
import SkillsSection from './sections/SkillsSection';
import ServicesSection from './sections/ServicesSection';
import SignalRoomSection from './sections/SignalRoomSection';
import AudiencePathsSection from './sections/AudiencePathsSection';
import CaseStudiesSection from './sections/TestimonialsSection';
import { CareersSection, FAQSection, IndustriesSection, ProcessSection, TeamSection, TestimonialsSection, WhyUsSection } from './sections/CompanySections';
import { CookiePolicySection, PrivacyPolicySection, SitemapSection, TermsSection } from './sections/LegalSections';

const CommandPalette = lazy(() => import('./components/overlays/CommandPalette'));
const PortfolioAssistant = lazy(() => import('./components/overlays/PortfolioAssistant'));

const routePages = new Map([
  ['about', { section: 'profile', Component: AboutSection }],
  ['services', { section: 'services', Component: ServicesSection }],
  ['technologies', { section: 'technologies', Component: TechMarquee }],
  ['skills', { section: 'skills', Component: SkillsSection }],
  ['integrations', { section: 'integrations', Component: IntegrationsSection }],
  ['industries', { section: 'industries', Component: IndustriesSection }],
  ['projects', { section: 'projects', Component: ProjectsSection }],
  ['impact', { section: 'impact', Component: CaseStudiesSection }],
  ['process', { section: 'process', Component: ProcessSection }],
  ['why-us', { section: 'why-us', Component: WhyUsSection }],
  ['team', { section: 'team', Component: TeamSection }],
  ['testimonials', { section: 'testimonials', Component: TestimonialsSection }],
  ['articles', { section: 'articles', Component: ArticlesSection }],
  ['careers', { section: 'careers', Component: CareersSection }],
  ['faq', { section: 'faq', Component: FAQSection }],
  ['contact', { section: 'contact', Component: ContactSection }],
  ['privacy-policy', { section: 'privacy-policy', Component: PrivacyPolicySection }],
  ['terms-conditions', { section: 'terms-conditions', Component: TermsSection }],
  ['cookie-policy', { section: 'cookie-policy', Component: CookiePolicySection }],
  ['sitemap', { section: 'sitemap', Component: SitemapSection }],
]);

function usePathname() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const updatePathname = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', updatePathname);
    return () => window.removeEventListener('popstate', updatePathname);
  }, []);

  return pathname;
}

function SectionFallback({ id, section }) {
  const compactSections = ['services', 'skills', 'integrations', 'contact'].includes(id);
  return (
    <section id={id} className={`section-loading section-loading--${section}${compactSections ? ' section-loading--compact' : ''}`} aria-busy="true" aria-label={`Loading ${section} section`}>
      <div className="site-container">
        <div className="skeleton-block skeleton-eyebrow" />
        <div className="skeleton-block skeleton-title" />
        <div className="skeleton-block skeleton-description" />
        <div className="skeleton-layout" aria-hidden="true">
          <div className="skeleton-block skeleton-card" />
          <div className="skeleton-block skeleton-card" />
          <div className="skeleton-block skeleton-card" />
        </div>
      </div>
    </section>
  );
}

function DeferredSection({ id, section, Component }) {
  return (
    <Suspense fallback={<SectionFallback id={id} section={section} />}>
      <Component />
    </Suspense>
  );
}

function RouteFallback({ section }) {
  return <SectionFallback id={section} section={section} />;
}

function RouteContent({ route }) {
  const Component = route.Component;
  return (
    <main id="content" className="relative z-10">
      <Suspense fallback={<RouteFallback section={route.section} />}>
        <Component />
      </Suspense>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main id="content" className="relative z-10">
      <section className="not-found-section" aria-labelledby="notFoundTitle">
        <div className="site-container not-found-shell">
          <div className="not-found-code" aria-label="Error 404">
            <strong>404</strong>
            <span>ROUTE / NOT FOUND</span>
          </div>
          <p className="eyebrow"><span aria-hidden="true" />The signal went quiet</p>
          <h1 id="notFoundTitle">We couldn’t find that page.</h1>
          <p>The route may have moved, but the next useful step is still close. Return to the studio or tell us what you’re building.</p>
          <div className="not-found-actions">
            <a className="btn btn-primary" href={getNavigationHref('hero')}>Return home <i className="bi bi-arrow-up-right" aria-hidden="true" /></a>
            <a className="btn btn-ghost" href={getNavigationHref('contact')}>Start a conversation <i className="bi bi-arrow-up-right" aria-hidden="true" /></a>
          </div>
        </div>
      </section>
    </main>
  );
}

const PortfolioContent = memo(function PortfolioContent({ audience, onAudienceChange }) {
  return (
    <main id="content" className="relative z-10">
      <HeroSection audience={audience} onAudienceChange={onAudienceChange} />
      <SignalRoomSection />
      <AudiencePathsSection />
      <DeferredSection id="about" section="profile" Component={AboutSection} />
      <DeferredSection id="services" section="services" Component={ServicesSection} />
      <TechMarquee />
      <DeferredSection id="skills" section="skills" Component={SkillsSection} />
      <DeferredSection id="integrations" section="integrations" Component={IntegrationsSection} />
      <DeferredSection id="industries" section="industries" Component={IndustriesSection} />
      <DeferredSection id="projects" section="projects" Component={ProjectsSection} />
      <DeferredSection id="impact" section="impact" Component={CaseStudiesSection} />
      <DeferredSection id="process" section="process" Component={ProcessSection} />
      <DeferredSection id="why-us" section="why-us" Component={WhyUsSection} />
      <DeferredSection id="team" section="team" Component={TeamSection} />
      <DeferredSection id="testimonials" section="testimonials" Component={TestimonialsSection} />
      <DeferredSection id="articles" section="articles" Component={ArticlesSection} />
      <DeferredSection id="careers" section="careers" Component={CareersSection} />
      <DeferredSection id="faq" section="faq" Component={FAQSection} />
      <DeferredSection id="contact" section="contact" Component={ContactSection} />
    </main>
  );
});

export default function App() {
  const { activeSection, headerScrolled, showScrollTop } = usePageState();
  const { commandPaletteOpen, openCommandPalette, closeCommandPalette } = useCommandPalette();
  const pathname = usePathname();
  const routeId = getNavigationId(pathname);
  const route = routePages.get(routeId);
  const isHome = routeId === 'hero';
  useHashNavigation();

  useEffect(() => {
    document.title = getNavigationTitle(routeId);
    const pageUrl = new URL(pathname, window.location.origin).href;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', pageUrl);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', pageUrl);
  }, [pathname, routeId]);
  const [audience, setAudience] = useState(() => {
    try {
      return window.localStorage.getItem('larevion-assistant-audience') || 'general';
    } catch {
      return 'general';
    }
  });
  const [assistantOpen, setAssistantOpen] = useState(false);
  const assistantLauncherRef = useRef(null);
  const closeAssistant = useCallback(() => {
    setAssistantOpen(false);
    window.requestAnimationFrame(() => assistantLauncherRef.current?.focus());
  }, []);

  useEffect(() => {
    const openAssistant = () => setAssistantOpen(true);
    window.addEventListener('portfolio:assistant-open', openAssistant);
    return () => window.removeEventListener('portfolio:assistant-open', openAssistant);
  }, []);

  useEffect(() => {
    const updateAudience = (event) => {
      const nextAudience = event.detail?.audience;
      if (typeof nextAudience === 'string') setAudience(nextAudience);
    };
    window.addEventListener('portfolio:audience-change', updateAudience);
    return () => window.removeEventListener('portfolio:audience-change', updateAudience);
  }, []);

  return (
    <>
    <div className="site-shell min-h-screen antialiased">
      <a className="skip-link" href="#content">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true" />
      <AmbientField />
      <div className="relative z-10">
        <Header activeSection={isHome ? activeSection : routeId} scrolled={headerScrolled} onOpenCommandPalette={openCommandPalette} />
        {isHome ? <PortfolioContent audience={audience} onAudienceChange={setAudience} /> : route ? <RouteContent route={route} /> : <NotFoundPage />}
        <Footer />
        <ScrollTopButton visible={showScrollTop} />
      </div>
      {isHome && <SectionDock activeSection={activeSection} />}
      <button
        ref={assistantLauncherRef}
        className="assistant-launcher"
        type="button"
        aria-label={assistantOpen ? 'Close Larevion assistant' : 'Ask Larevion'}
        aria-haspopup="dialog"
        aria-controls={assistantOpen ? 'portfolioAssistantPanel' : undefined}
        aria-expanded={assistantOpen}
        title={assistantOpen ? 'Close Larevion assistant' : 'Ask Larevion'}
        onClick={() => setAssistantOpen((current) => !current)}
      >
        <i className={`bi ${assistantOpen ? 'bi-x-lg' : 'bi-stars'}`} aria-hidden="true" />
      </button>
      {assistantOpen && (
        <Suspense fallback={null}>
          <PortfolioAssistant open onClose={closeAssistant} />
        </Suspense>
      )}
      {commandPaletteOpen && (
        <Suspense fallback={null}>
          <CommandPalette open onClose={closeCommandPalette} />
        </Suspense>
      )}
    </div>
    <PrintPortfolio />
    </>
  );
}
