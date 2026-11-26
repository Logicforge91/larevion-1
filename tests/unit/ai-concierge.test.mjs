import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { answerConcierge, buildContactSuggestion, findKnowledgeMatches } from '../../src/utils/aiConcierge.js';

describe('AI concierge', () => {
  it('recommends solution patterns from the site knowledge base', () => {
    const response = answerConcierge('Recommend a healthcare workflow');

    assert.equal(response.intent, 'recommend');
    assert.ok(response.matches.some(({ title }) => title.toLowerCase().includes('care platform')));
  });

  it('qualifies an enquiry and captures an email address', () => {
    const response = answerConcierge('We need to build a backend project, contact me at team@example.com');

    assert.equal(response.intent, 'qualify');
    assert.equal(response.lead.email, 'team@example.com');
    assert.ok(response.action?.href === '/contact');
  });

  it('offers a consultation handoff and localized FAQ answers', () => {
    const schedule = answerConcierge('Can we schedule a discovery meeting?', { language: 'en' });
    const sinhala = answerConcierge('What services do you provide?', { language: 'si' });

    assert.equal(schedule.intent, 'schedule');
    assert.equal(schedule.action?.intent, 'schedule');
    assert.match(sinhala.text, /Larevion|සේවා|සමාන/);
  });

  it('routes cost questions to the project estimator', () => {
    const response = answerConcierge('Can you estimate the project cost?');

    assert.equal(response.intent, 'estimate');
    assert.equal(response.action?.href, '/contact');
    assert.equal(response.action?.intent, 'estimate');
  });

  it('creates a useful smart contact draft', () => {
    const draft = buildContactSuggestion({ name: 'Jane', company: 'Example Inc.', intent: 'schedule' });

    assert.match(draft, /Jane/);
    assert.match(draft, /Example Inc\./);
    assert.match(draft, /discovery call/);
    assert.ok(findKnowledgeMatches('payment integrations').length > 0);
  });
});
