import test from 'node:test';
import assert from 'node:assert/strict';
import { projects, skills } from '../data/portfolio';
import {
  buildMailtoUrl,
  countUniqueSkills,
  filterProjectsByCategory,
  filterSkillsByDomain,
  formatBriefText,
  formatInlineMetadata,
  getNextTheme,
  resolveInitialTheme,
  validateContactDraft,
} from './portfolioLogic';

test('theme helpers resolve stored preference and toggle cleanly', () => {
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'light');
});

test('project filtering returns all or matching subset', () => {
  assert.equal(filterProjectsByCategory(projects, 'All').length, projects.length);
  const security = filterProjectsByCategory(projects, 'Security & Automation');
  assert.ok(security.length >= 2);
  assert.ok(security.every((item) => item.category === 'Security & Automation'));
});

test('skill domain filtering and uniqueness count match portfolio catalog', () => {
  assert.equal(countUniqueSkills(skills), 24);
  assert.equal(filterSkillsByDomain(skills, 'All').length, 24);
  const k8s = filterSkillsByDomain(skills, 'Kubernetes');
  assert.ok(k8s.some((item) => item.id === 'kubernetes'));
  assert.ok(k8s.every((item) => item.domain === 'Kubernetes'));
});

test('inline metadata formatter skips empty entries', () => {
  assert.equal(
    formatInlineMetadata(['Kubernetes', '', null, '8 min read', undefined, '2026']),
    'Kubernetes · 8 min read · 2026'
  );
});

test('contact draft validator rejects incomplete inputs and builds mailto URL when valid', () => {
  const invalid = validateContactDraft({
    name: 'A',
    email: 'invalid-email',
    scope: 'Cloud & Infrastructure Setup',
    message: 'Too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const validDraft = {
    name: 'Riya Sharma',
    email: 'riya@example.com',
    scope: 'CI/CD & Delivery Automation',
    message: 'We need help automating our Azure Kubernetes release pipeline.',
  };
  assert.equal(validateContactDraft(validDraft).valid, true);
  const mailto = buildMailtoUrl('ayushtrivedi11jan@gmail.com', validDraft);
  assert.ok(mailto.startsWith('mailto:ayushtrivedi11jan@gmail.com?subject='));
  assert.ok(mailto.includes('Riya%20Sharma'));
  assert.ok(formatBriefText(validDraft).includes('Scope: CI/CD & Delivery Automation'));
});
