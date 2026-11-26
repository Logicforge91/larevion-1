import { footerPageItems, getNavigationHref, navigationItems } from '../config/navigation';

const companyLinks = navigationItems;

function LegalSection({ id, eyebrow, title, description, children }) {
  return (
    <section id={id} className="legal-section" aria-labelledby={`${id}Title`}>
      <div className="site-container">
        <div className="legal-section__heading">
          <span className="legal-section__eyebrow">{eyebrow}</span>
          <h2 id={`${id}Title`}>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="legal-section__body">{children}</div>
      </div>
    </section>
  );
}

export function PrivacyPolicySection() {
  return (
    <LegalSection
      id="privacy-policy"
      eyebrow="Privacy policy"
      title="A clear explanation of how enquiries and site data are handled."
      description="This plain-language summary applies to the Larevion Technologies website and its contact journeys."
    >
      <h3>Information you choose to share</h3>
      <p>When you use the contact, project estimator, careers, or assistant features, you may provide your name, work email, company context, project details, and a portfolio or profile link. This information is used to understand your enquiry and respond with relevant next steps.</p>
      <h3>How information is used</h3>
      <p>Larevion uses submitted information to answer enquiries, prepare an indicative project brief, coordinate follow-up, and improve the usefulness and security of the website. We do not sell enquiry data.</p>
      <h3>Storage and retention</h3>
      <p>Short-lived draft preferences may be kept in your browser so an estimator or assistant can hand information to the contact form. Submitted enquiries are retained only as long as reasonably needed to respond, manage the engagement, and meet applicable obligations.</p>
      <h3>Your choices</h3>
      <p>You can request access, correction, or deletion of information shared with Larevion. To ask a privacy question, <a href={getNavigationHref('contact')}>contact the team</a> with enough context to locate the enquiry.</p>
    </LegalSection>
  );
}

export function TermsSection() {
  return (
    <LegalSection
      id="terms-conditions"
      eyebrow="Terms & conditions"
      title="Useful boundaries for using this website."
      description="These terms describe the intended use of the Larevion Technologies website and enquiry tools."
    >
      <h3>Website content</h3>
      <p>Site content, technical notes, project patterns, and service descriptions are provided for general information. They are not a fixed statement of scope, a guarantee of outcomes, or a substitute for project-specific technical, legal, or security advice.</p>
      <h3>Enquiries and estimates</h3>
      <p>Submitting a form does not create an engagement. Any estimate produced by the planning tool is indicative and depends on the confirmed requirements, constraints, dependencies, and delivery plan.</p>
      <h3>Acceptable use</h3>
      <p>Do not misuse the site, attempt unauthorized access, submit harmful code or content, impersonate another person, or use the enquiry tools to send unsolicited or unlawful material.</p>
      <h3>Ownership and links</h3>
      <p>Unless stated otherwise, Larevion owns or is licensed to use the website content and brand assets. External links are provided for convenience; their availability and policies are controlled by their respective owners.</p>
      <p>For a project-specific agreement, <a href={getNavigationHref('contact')}>start a conversation</a> so the scope and terms can be documented clearly.</p>
    </LegalSection>
  );
}

export function CookiePolicySection() {
  return (
    <LegalSection
      id="cookie-policy"
      eyebrow="Cookie policy"
      title="Small browser tools, used for useful journeys."
      description="Larevion keeps browser storage focused on product functionality and consent choices."
    >
      <h3>Essential browser storage</h3>
      <p>The site may use local or session storage to remember assistant audience preferences, carry a project or career brief into the contact form, recover a stale application chunk, and remember whether optional analytics has been enabled.</p>
      <h3>Optional analytics</h3>
      <p>Analytics is off unless you enable it from the footer control. When enabled and configured for the deployment, page-view events help the team understand which company pages are useful. You can switch it off at any time.</p>
      <h3>Managing storage</h3>
      <p>You can clear browser storage through your browser settings. Clearing it may remove saved enquiry drafts or preferences, but it does not delete an enquiry already submitted to Larevion.</p>
      <p>Questions about data or consent can be sent through the <a href={getNavigationHref('contact')}>contact form</a>.</p>
    </LegalSection>
  );
}

export function SitemapSection() {
  return (
    <LegalSection
      id="sitemap"
      eyebrow="Sitemap"
      title="Find the company information you need."
      description="A concise index of the Larevion Technologies website and its enquiry paths."
    >
      <div className="legal-sitemap-grid">
        <div>
          <h3>Company</h3>
          <ul>
            {companyLinks.map(({ id, label }) => <li key={id}><a href={getNavigationHref(id)}>{label}</a></li>)}
          </ul>
        </div>
        <div>
          <h3>Policies</h3>
          <ul>
            {footerPageItems.filter(({ id }) => id !== 'sitemap').map(({ id, label }) => <li key={id}><a href={getNavigationHref(id)}>{label}</a></li>)}
          </ul>
        </div>
      </div>
      <p className="legal-sitemap-note">Looking for a project conversation? <a href={getNavigationHref('contact')}>Request a quote</a> and include the outcome, current stack, constraints, and timeline.</p>
    </LegalSection>
  );
}

export default function LegalSections() {
  return (
    <>
      <PrivacyPolicySection />
      <TermsSection />
      <CookiePolicySection />
      <SitemapSection />
    </>
  );
}
