import { expect, test } from '@playwright/test';

test('renders the primary portfolio content without horizontal overflow', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Technology that');
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.locator('.site-header .brand-logo__image')).toHaveAttribute('alt', 'Larevion Technologies');
  const iconMask = await page.locator('.hero-visual-modules .bi').first().evaluate((icon) => {
    const style = getComputedStyle(icon, '::before');
    return style.maskImage || style.webkitMaskImage;
  });
  expect(iconMask).not.toBe('none');
  const hasHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(hasHorizontalOverflow).toBe(false);
});

test('exposes enquiry-focused metadata and AI-readable structured data', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Larevion Technologies | Backend, API & Data Engineering');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /backend systems/i);
  await expect(page.locator('link[rel="alternate"][href="/llms.txt"]')).toHaveCount(1);

  const structuredData = await page.locator('script[type="application/ld+json"]').evaluateAll((scripts) => scripts.map((script) => JSON.parse(script.textContent)));
  const nodes = structuredData.flatMap((item) => item['@graph'] || [item]);
  expect(nodes.some((item) => item['@type'] === 'WebSite')).toBe(true);
  expect(nodes.some((item) => item['@type'] === 'FAQPage')).toBe(true);
  expect(nodes.some((item) => item['@type'] === 'Organization' && item.hasOfferCatalog)).toBe(true);
});

test('keeps section grids aligned to the active viewport', async ({ page }) => {
  await page.goto('/');
  const selectors = [
    '#projects',
    '#skills',
    '#about',
    '#testimonials',
    '#integrations',
  ];
  for (const selector of selectors) {
    const element = page.locator(selector);
    await element.scrollIntoViewIfNeeded();
    await element.waitFor();
  }
  await Promise.all([
    page.locator('.systems-grid').waitFor(),
    page.locator('.skills-section .toolkit-board').waitFor(),
    page.locator('.about-section .profile-card').waitFor(),
    page.locator('.testimonial-rail').waitFor(),
    page.locator('.integration-topology-grid').waitFor(),
  ]);
  const columns = await page.evaluate(() => Object.fromEntries([
    ['projects', '.systems-grid'],
    ['skills', '.skills-section .toolkit-board'],
    ['brand', '.about-section .profile-card'],
    ['principles', '.testimonial-rail'],
    ['integrations', '.integration-topology-grid'],
  ].map(([name, selector]) => {
    const element = document.querySelector(selector);
    return [name, getComputedStyle(element).gridTemplateColumns.split(' ').length];
  })));
  const mobile = await page.evaluate(() => matchMedia('(max-width: 520px)').matches);
  const viewportWidth = page.viewportSize().width;
  expect(columns.projects).toBe(mobile ? 1 : viewportWidth <= 1080 ? 2 : 3);
  expect(columns.skills).toBe(mobile ? 1 : viewportWidth <= 1080 ? 2 : 3);
  expect(columns.brand).toBe(2);
  expect(columns.principles).toBe(mobile ? 1 : viewportWidth <= 1080 ? 2 : 3);
  expect(columns.integrations).toBe(mobile ? 1 : 2);
});

test('filters systems and announces the result count', async ({ page }) => {
  await page.goto('/projects');
  const javaFilter = page.getByRole('button', { name: 'Java Tech', exact: true });
  await javaFilter.click();
  await expect(javaFilter).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.project-reveal:not(.is-loop-clone) .project-card')).toHaveCount(2);
  await expect(page.locator('#projectFilterStatus')).toContainText('Showing 2 Java solution examples');
});

test('renders and filters the representative case studies section', async ({ page }) => {
  await page.goto('/impact');
  await expect(page.getByRole('heading', { name: 'Engineering decisions shaped around real workflows.' })).toBeVisible();
  await expect(page.getByText('6 of 6 cases')).toBeVisible();
  await page.getByRole('button', { name: 'Fintech', exact: true }).click();
  await expect(page.getByText('1 of 6 cases')).toBeVisible();
});

test('switches service details from the interactive services grid', async ({ page }) => {
  await page.goto('/services');
  const section = page.locator('#services');
  const apiButton = section.getByRole('button', { name: 'Inspect API development service' });
  await expect(section.locator('.service-card').first()).toHaveClass(/is-active/);
  await expect(apiButton).toHaveAttribute('aria-pressed', 'false');
  await apiButton.click();
  await expect(apiButton).toHaveAttribute('aria-pressed', 'true');
  await expect(section.locator('#servicesDetail')).toContainText('API development');
});

test('explores the interactive technology stack map', async ({ page }) => {
  await page.goto('/technologies');
  const section = page.locator('#technologies');
  await expect(section.locator('.tech-stack-layer')).toHaveCount(4);
  const cloudNode = section.getByRole('button', { name: /Cloud 3 items/ });
  await expect(section.locator('#techStackDetail')).toContainText('Backend engineering');
  await cloudNode.click();
  await expect(cloudNode).toHaveAttribute('aria-pressed', 'true');
  await expect(section.locator('#techStackDetail')).toContainText('AWS S3');
});

test('tracks sections that load after the initial render', async ({ page }) => {
  await page.goto('/');
  const contactSection = page.locator('#contact');
  await contactSection.waitFor();
  await contactSection.scrollIntoViewIfNeeded();
  await expect(page.locator('#navLinks .nav-section-link:not(.nav-section-link--quote) a[href="/contact"]')).toHaveClass(/active/);
});

test('supports keyboard command search', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true, cancelable: true })));
  const search = page.getByRole('textbox', { name: 'Search commands' });
  await expect(search).toBeFocused();
  await search.fill('contact');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/contact\/?$/);
});

test('uses the AI concierge for recommendations and multilingual responses', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Ask Larevion' }).click();
  const assistant = page.getByRole('dialog', { name: 'Ask Larevion' });
  await assistant.getByRole('button', { name: 'Recommend a solution for a healthcare workflow' }).click();
  await assistant.getByRole('button', { name: 'Send question' }).click();
  await expect(assistant.getByLabel('Conversation').getByText('Based on your brief, these solution patterns are the closest fit:')).toBeVisible();
  await assistant.getByLabel('Assistant language').selectOption('si');
  await expect(assistant.getByLabel('Conversation').getByText(/LAREVION TECHNOLOGIES වෙත/)).toBeVisible();
});

test('keeps the contact form concise and validates meaningful messages', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.locator('select')).toHaveCount(0);
  const message = page.getByRole('textbox', { name: 'How can I help?' });
  await expect(message).toHaveAttribute('maxlength', '3000');
  await expect(message).toHaveAttribute('minlength', '20');
});

test('creates a smart contact brief from the form', async ({ page }) => {
  await page.goto('/contact');
  await page.getByRole('button', { name: /Draft with AI/ }).click();
  await expect(page.getByRole('textbox', { name: 'How can I help?' })).toHaveValue(/Hi Larevion/);
});

test('creates an indicative cost range and hands it to the contact brief', async ({ page }) => {
  await page.goto('/contact');
  await page.getByRole('button', { name: 'API & data platform' }).click();
  await expect(page.getByText('Indicative planning range')).toBeVisible();
  await page.getByRole('button', { name: /Use this in an enquiry/ }).click();
  await expect(page.getByRole('textbox', { name: 'How can I help?' })).toHaveValue(/project estimator/);
});

test('switches company statistics and trust indicators', async ({ page }) => {
  await page.goto('/about');
  await page.getByRole('tab', { name: 'Knowledge system' }).click();
  await expect(page.getByText('technical guides')).toBeVisible();
  await page.goto('/testimonials');
  await page.getByRole('tab', { name: 'Engineering' }).click();
  await expect(page.getByRole('heading', { name: 'Confidence is designed in.' })).toBeVisible();
});

test('filters the technical knowledge center', async ({ page }) => {
  await page.goto('/articles');
  await page.getByRole('searchbox', { name: 'Search technical articles' }).fill('webhook');
  await expect(page.getByText('Showing 1 of 5 tutorials')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Make webhook handling safe to retry' })).toBeVisible();
});

test('prepares a careers talent brief for the smart contact flow', async ({ page }) => {
  await page.goto('/careers');
  await page.getByRole('textbox', { name: 'Name' }).fill('Alex Morgan');
  await page.getByRole('textbox', { name: 'Work email' }).fill('alex@example.com');
  await page.getByRole('button', { name: 'API & data' }).click();
  await page.getByRole('button', { name: /Prepare talent brief/ }).click();
  await expect(page).toHaveURL(/\/contact\/?$/);
  await expect(page.getByRole('textbox', { name: 'How can I help?' })).toHaveValue(/Alex Morgan/);
});

test('mobile navigation announces its expanded state and closes after navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Open navigation' });
  await toggle.click();
  await expect(page.getByRole('button', { name: 'Close navigation' })).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('body')).toHaveClass(/nav-open/);
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Home', exact: true })).toBeFocused();
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Portfolio', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('body')).not.toHaveClass(/nav-open/);
  await expect(page).toHaveURL(/\/projects\/?$/);
});

test('command palette closes on Escape and returns to the page', async ({ page }) => {
  await page.goto('/');
  const launcher = page.getByRole('button', { name: 'Open command palette' });
  await launcher.click();
  const dialog = page.getByRole('dialog', { name: 'Larevion navigation and actions' });
  await expect(dialog).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Search commands' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(launcher).toBeFocused();
});

test('announces share feedback through a status region when clipboard is used', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async (text) => { window.__copiedText = text; } },
    });
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Share Larevion' }).click();
  await expect(page.getByRole('status')).toContainText('Larevion website link copied to clipboard.');
  expect(await page.evaluate(() => window.__copiedText)).toBe('https://legion91.netlify.app/');
});

test('contact form reports success and resets fields after a successful submission', async ({ page }) => {
  await page.route('**/api/contact', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }));
  await page.goto('/contact');
  await page.getByRole('textbox', { name: 'Your name' }).fill('Jane Smith');
  await page.getByRole('textbox', { name: 'Work email' }).fill('jane@example.com');
  await page.getByRole('textbox', { name: 'How can I help?' }).fill('I would like to discuss a potential project.');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByText('Message received. I will reply soon.')).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Your name' })).toHaveValue('');
});

test('respects reduced-motion preferences for the technology index', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByText('Motion minimized')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Pause flow' })).toHaveCount(0);
});
