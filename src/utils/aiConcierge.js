import { articles, integrations, profile, projects, services, skills } from '../data/portfolio.js';
import { getNavigationHref } from '../config/navigation.js';

export const assistantLanguages = [
  { value: 'en', label: 'English' },
  { value: 'si', label: 'සිංහල' },
  { value: 'ta', label: 'தமிழ்' },
];

const stopWords = new Set([
  'a', 'an', 'and', 'are', 'can', 'do', 'does', 'for', 'from', 'how', 'i', 'in', 'is', 'me',
  'of', 'on', 'or', 'the', 'to', 'what', 'which', 'who', 'with', 'you', 'your', 'tell',
]);

const searchAliases = {
  healthcare: ['health', 'care', 'medical'],
  medical: ['health', 'care'],
  finance: ['fintech', 'payment'],
  payments: ['payment', 'fintech'],
  api: ['apis', 'integration'],
  apis: ['api', 'integration'],
};

const languageCopy = {
  en: {
    welcome: 'Welcome to LAREVION TECHNOLOGIES. I can search the site, recommend solution patterns, qualify an enquiry, answer FAQs, and help request a consultation.',
    noMatch: 'I could not find a close match. Try asking about services, technologies, integrations, industries, project examples, or support.',
    search: 'Here are the closest matches from the Larevion site:',
    recommend: 'Based on your brief, these solution patterns are the closest fit:',
    qualify: 'I can qualify this enquiry quickly. What is the best work email for a follow-up?',
    qualified: 'Thanks. I have enough context to shape a useful first response. You can send the full brief through the contact form.',
    schedule: 'I can help arrange a discovery call. Choose the consultation handoff and include your preferred timing in the brief.',
    estimate: 'I can help create an indicative planning range. Open the estimator, choose the scope, and use the result in your enquiry.',
    support: 'For an existing-system issue, share the affected workflow, current stack, and urgency. The team can review the technical context directly.',
    personalized: 'I will prioritize content for',
  },
  si: {
    welcome: 'LAREVION TECHNOLOGIES වෙත සාදරයෙන් පිළිගනිමු. මට වෙබ් අඩවිය සෙවීමට, විසඳුම් නිර්දේශ කිරීමට, විමසුම් වර්ග කිරීමට සහ නිතර අසන ප්‍රශ්නවලට පිළිතුරු දීමට හැකිය.',
    noMatch: 'සමාන ප්‍රතිඵලයක් හමු නොවීය. සේවා, තාක්ෂණ, ඒකාබද්ධ කිරීම් හෝ ව්‍යාපෘති ගැන අසන්න.',
    search: 'Larevion වෙබ් අඩවියෙන් සොයාගත් සමීප ප්‍රතිඵල:',
    recommend: 'ඔබේ අවශ්‍යතාවයට ගැළපෙන විසඳුම් රටා:',
    qualify: 'මෙම විමසුම වර්ග කිරීමට ඔබගේ වැඩ ඊමේල් ලිපිනය ලබා දෙන්න.',
    qualified: 'ස්තුතියි. පළමු ප්‍රතිචාරය සකස් කිරීමට අවශ්‍ය තොරතුරු ලැබී ඇත.',
    schedule: 'සොයාබැලීමේ ඇමතුමක් ඉල්ලීමට සම්බන්ධතා පෝරමය භාවිත කරන්න.',
    estimate: 'ඇස්තමේන්තුගත සැලසුම් පරාසයක් සකස් කිරීමට estimator එක විවෘත කර scope එක තෝරන්න.',
    support: 'පවතින පද්ධතියක ගැටලුවක් නම් බලපෑම් වූ ක්‍රියාවලිය, තාක්ෂණික තොගය සහ හදිසිභාවය සඳහන් කරන්න.',
    personalized: 'මම අන්තර්ගතය ප්‍රමුඛ කරන්නේ',
  },
  ta: {
    welcome: 'LAREVION TECHNOLOGIES-க்கு வரவேற்கிறோம். தளத்தைத் தேடவும், தீர்வுகளைப் பரிந்துரைக்கவும், விசாரணைகளைத் தகுதிப்படுத்தவும், FAQ-களுக்கு பதிலளிக்கவும் முடியும்.',
    noMatch: 'நெருக்கமான முடிவு கிடைக்கவில்லை. சேவைகள், தொழில்நுட்பங்கள், ஒருங்கிணைப்புகள் அல்லது திட்டங்களைப் பற்றி கேளுங்கள்.',
    search: 'Larevion தளத்தில் கிடைத்த நெருக்கமான முடிவுகள்:',
    recommend: 'உங்கள் தேவைக்கு பொருந்தும் தீர்வு வடிவங்கள்:',
    qualify: 'இந்த விசாரணையைத் தகுதிப்படுத்த உங்கள் வேலை மின்னஞ்சலை வழங்குங்கள்.',
    qualified: 'நன்றி. முதல் பதிலைத் தயாரிக்க போதுமான சூழல் கிடைத்துள்ளது.',
    schedule: 'ஆலோசனை அழைப்பை கோர தொடர்பு படிவத்தைப் பயன்படுத்துங்கள்.',
    estimate: 'திட்டமிடல் வரம்பை உருவாக்க estimator-ஐ திறந்து scope-ஐ தேர்ந்தெடுக்கவும்.',
    support: 'ஏற்கனவே உள்ள அமைப்பின் சிக்கலுக்கு பாதிக்கப்பட்ட செயல்முறை, தொழில்நுட்ப அடுக்கு மற்றும் அவசரநிலையைப் பகிருங்கள்.',
    personalized: 'உள்ளடக்கத்திற்கு முன்னுரிமை அளிப்பேன்',
  },
};

const audienceLabels = {
  general: { en: 'your priorities', si: 'ඔබේ ප්‍රමුඛතා', ta: 'உங்கள் முன்னுரிமைகள்' },
  product: { en: 'product and delivery teams', si: 'නිෂ්පාදන සහ බෙදාහැරීම් කණ්ඩායම්', ta: 'தயாரிப்பு மற்றும் விநியோக குழுக்கள்' },
  operations: { en: 'operations and business teams', si: 'මෙහෙයුම් සහ ව්‍යාපාර කණ්ඩායම්', ta: 'செயல்பாடுகள் மற்றும் வணிக குழுக்கள்' },
  engineering: { en: 'engineering teams', si: 'ඉංජිනේරු කණ්ඩායම්', ta: 'பொறியியல் குழுக்கள்' },
};

function makeKnowledgeBase() {
  return [
    {
      title: profile.name,
      category: profile.industry,
      text: `${profile.summary} ${profile.introduction} ${profile.approach} ${profile.focus.join(' ')} ${profile.personality.join(' ')} ${profile.coreValues.join(' ')} ${profile.vision} ${profile.availability}`,
      summary: profile.summary,
      href: getNavigationHref('about'),
      source: 'Company profile',
      keywords: `${profile.industry} ${profile.personality.join(' ')} ${profile.coreValues.join(' ')} ${profile.vision}`,
    },
    ...services.map((item) => ({
      title: item.title,
      category: 'Backend service',
      text: `${item.description} ${item.capability}`,
      summary: item.description,
      href: getNavigationHref('services'),
      source: 'Service',
    })),
    ...projects.map((item) => ({
      title: item.title,
      category: item.category,
      text: `${item.text} ${item.role ?? ''} ${item.stack?.join(' ') ?? ''} ${item.result ?? ''}`,
      summary: item.text,
      href: getNavigationHref('projects'),
      source: 'Solution example',
      keywords: item.filters.join(' '),
    })),
    ...skills.map((item) => ({
      title: item.title,
      category: 'Skills and technology',
      text: item.description,
      summary: item.description,
      href: getNavigationHref('skills'),
      source: 'Capability',
    })),
    ...integrations.map((item) => ({
      title: item.title,
      category: 'Integrations',
      text: `${item.description} ${item.tools.join(' ')}`,
      summary: item.description,
      href: getNavigationHref('integrations'),
      source: 'Integration',
      keywords: item.tools.join(' '),
    })),
    ...articles.map((item) => ({
      title: item.title,
      category: item.topic,
      text: `${item.summary} ${item.tags.join(' ')} ${item.sections.map(({ heading, body, points }) => `${heading} ${body} ${points.join(' ')}`).join(' ')}`,
      summary: item.summary,
      href: getNavigationHref('articles'),
      source: 'Technical article',
    })),
    {
      title: 'Frequently asked questions',
      category: 'FAQ',
      text: 'Services, project starts, existing applications, technologies, updates, handover, scope, support, and consultation questions.',
      summary: 'Larevion can clarify services, project fit, existing applications, technology choices, project updates, and handover expectations.',
      href: getNavigationHref('faq'),
      source: 'FAQ',
      keywords: 'faq question answer consultation support handover',
    },
  ];
}

export const knowledgeBase = makeKnowledgeBase();

function tokenize(value) {
  const terms = value.toLowerCase().match(/[a-z0-9+#.]+/g)?.filter((term) => term.length > 1 && !stopWords.has(term)) ?? [];
  return [...new Set(terms.flatMap((term) => [term, ...(searchAliases[term] ?? [])]))];
}

function detectIntent(question) {
  const value = question.toLowerCase();
  if (/(schedule|meeting|call|calendar|consult)/.test(value)) return 'schedule';
  if (/(cost|estimate|budget|price|pricing|quote)/.test(value)) return 'estimate';
  if (/(budget|timeline|quote|hire|build|project|brief|start)/.test(value)) return 'qualify';
  if (/(recommend|suggest|best fit|similar|suitable|which solution)/.test(value)) return 'recommend';
  if (/(support|bug|broken|issue|fix|existing|error|production)/.test(value)) return 'support';
  if (/(faq|question|how do|what is|can you)/.test(value)) return 'faq';
  return 'search';
}

function scoreEntry(entry, terms) {
  const title = entry.title.toLowerCase();
  const category = entry.category.toLowerCase();
  const body = `${entry.text} ${entry.keywords ?? ''}`.toLowerCase();
  return terms.reduce((score, term) => (
    score
    + (title.includes(term) ? 5 : 0)
    + (category.includes(term) ? 3 : 0)
    + (body.includes(term) ? 1 : 0)
  ), 0);
}

export function findKnowledgeMatches(question, limit = 3) {
  const terms = tokenize(question);
  if (!terms.length) return [];

  return knowledgeBase
    .map((entry, index) => ({ ...entry, score: scoreEntry(entry, terms), index }))
    .filter((entry) => entry.score > 0)
    .sort((left, right) => right.score - left.score || left.index - right.index)
    .slice(0, limit);
}

function extractEmail(value) {
  return value.match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/i)?.[0] ?? '';
}

export function buildContactSuggestion({ name = '', company = '', intent = 'project' } = {}) {
  const contact = company.trim() || 'our team';
  const greeting = name.trim() ? `Hi Larevion, I’m ${name.trim()} from ${contact}.` : `Hi Larevion, we’re reaching out from ${contact}.`;
  const direction = intent === 'schedule'
    ? 'We would like to schedule a discovery call to discuss our product context, goals, and preferred timing.'
    : intent === 'estimate'
      ? 'We used the project estimator and would like to validate the indicative range against our product context, goals, and constraints.'
    : 'We would like to discuss a software project and understand the best technical approach.';
  return `${greeting} ${direction} Our current challenge is: `;
}

export function getAudienceOptions(language = 'en') {
  return Object.entries(audienceLabels).map(([value, labels]) => ({ value, label: labels[language] ?? labels.en }));
}

export function answerConcierge(question, { language = 'en', audience = 'general', lead = {} } = {}) {
  const copy = languageCopy[language] ?? languageCopy.en;
  const intent = detectIntent(question);
  const matches = findKnowledgeMatches(question, intent === 'recommend' ? 4 : 3);
  const email = extractEmail(question);
  const nextLead = { ...lead, ...(email ? { email } : {}), intent };
  let text = copy.search;
  let action;

  if (intent === 'schedule') {
    text = copy.schedule;
    action = { label: language === 'en' ? 'Request a consultation' : 'Contact Larevion', href: getNavigationHref('contact'), intent: 'schedule' };
  } else if (intent === 'estimate') {
    text = copy.estimate;
    action = { label: language === 'en' ? 'Open project estimator' : 'Open estimator', href: getNavigationHref('contact'), intent: 'estimate' };
  } else if (intent === 'qualify') {
    text = email || lead.email ? copy.qualified : copy.qualify;
    action = email || lead.email ? { label: language === 'en' ? 'Complete project brief' : 'Open contact form', href: getNavigationHref('contact'), intent: 'project' } : undefined;
  } else if (intent === 'support') {
    text = copy.support;
    action = { label: language === 'en' ? 'Contact support' : 'Contact Larevion', href: getNavigationHref('contact'), intent: 'support' };
  } else if (intent === 'recommend') {
    text = matches.length ? copy.recommend : copy.noMatch;
  } else if (!matches.length) {
    text = copy.noMatch;
  }

  const audienceLabel = audienceLabels[audience]?.[language] ?? audienceLabels.general[language];
  if (audience !== 'general' && intent === 'search') text = `${copy.personalized} ${audienceLabel}. ${text}`;

  return { text, matches, intent, lead: nextLead, action };
}

export function getWelcomeMessage(language = 'en') {
  return languageCopy[language]?.welcome ?? languageCopy.en.welcome;
}
