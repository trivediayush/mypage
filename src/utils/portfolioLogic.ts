import type { ProjectCategory, ProjectItem, SkillDomain, SkillItem } from '../data/portfolio';

export type ThemeMode = 'light' | 'dark';

export interface ContactDraft {
  name: string;
  email: string;
  scope: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactDraft, string>>;
}

export function resolveInitialTheme(
  storedTheme: string | null | undefined,
  systemPrefersDark: boolean
): ThemeMode {
  if (storedTheme === 'dark' || storedTheme === 'light') {
    return storedTheme;
  }
  return systemPrefersDark ? 'dark' : 'light';
}

export function getNextTheme(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

export function filterProjectsByCategory(
  items: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function filterSkillsByDomain(
  items: SkillItem[],
  domain: SkillDomain
): SkillItem[] {
  if (domain === 'All') {
    return items;
  }
  return items.filter((item) => item.domain === domain);
}

export function countUniqueSkills(items: SkillItem[]): number {
  return new Set(items.map((skill) => skill.id.trim().toLowerCase())).size;
}

export function formatInlineMetadata(parts: Array<string | undefined | null>): string {
  return parts
    .map((part) => (part ?? '').trim())
    .filter((part) => part.length > 0)
    .join(' · ');
}

export function validateContactDraft(draft: ContactDraft): ContactValidationResult {
  const errors: Partial<Record<keyof ContactDraft, string>> = {};
  if (draft.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  const emailTrimmed = draft.email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (draft.message.trim().length < 10) {
    errors.message = 'Share at least a short sentence about your project or role.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoUrl(recipient: string, draft: ContactDraft): string {
  const subject = encodeURIComponent(
    `${draft.scope || 'Portfolio Inquiry'} — ${draft.name.trim()}`
  );
  const body = encodeURIComponent(
    `Hi Ayush,\n\n${draft.message.trim()}\n\n— ${draft.name.trim()}\n${draft.email.trim()}\nScope: ${draft.scope}`
  );
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

export function formatBriefText(draft: ContactDraft): string {
  return [
    `Scope: ${draft.scope}`,
    `From: ${draft.name.trim()} (${draft.email.trim()})`,
    `Details: ${draft.message.trim()}`,
  ].join('\n');
}
