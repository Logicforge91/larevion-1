import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { footerPageItems, getNavigationHref, getNavigationId, getNavigationTitle, navigationItems, observedSectionIds, primaryNavigationItems } from '../../src/config/navigation.js';

describe('navigation configuration', () => {
  it('keeps section identifiers unique and ordered', () => {
    const ids = navigationItems.map(({ id }) => id);

    assert.ok(ids.length > 0);
    assert.equal(new Set(ids).size, ids.length);
    assert.deepEqual(observedSectionIds, ids);
    assert.ok(ids.every((id) => /^[a-z]+(?:-[a-z]+)*$/.test(id)));
  });

  it('derives the desktop primary navigation from item metadata', () => {
    const expectedPrimaryIds = navigationItems
      .filter(({ primary }) => primary)
      .map(({ id }) => id);

    assert.deepEqual([...primaryNavigationItems], expectedPrimaryIds);
    assert.ok(expectedPrimaryIds.length < navigationItems.length);
  });

  it('keeps every page on a stable path', () => {
    assert.equal(getNavigationHref('hero'), '/');
    assert.equal(getNavigationHref('contact'), '/contact');
    assert.equal(getNavigationHref('privacy-policy'), '/privacy-policy');
    assert.equal(getNavigationHref('unknown'), '/unknown');
    assert.equal(getNavigationId('/projects'), 'projects');
    assert.equal(getNavigationId('/contact/'), 'contact');
    assert.equal(getNavigationId('/missing'), null);
    assert.equal(getNavigationTitle('hero'), 'Larevion Technologies | Backend, API & Data Engineering');
    assert.equal(getNavigationTitle('projects'), 'Portfolio | Larevion Technologies');
  });

  it('keeps the company footer pages addressable by stable paths', () => {
    const ids = footerPageItems.map(({ id }) => id);
    assert.deepEqual(ids, ['privacy-policy', 'terms-conditions', 'cookie-policy', 'sitemap']);
    assert.equal(new Set(ids).size, ids.length);
    assert.ok(footerPageItems.every(({ label }) => label.trim().length > 0));
  });
});
