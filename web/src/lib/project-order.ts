import type { AvailableLanguage, ProjectItem } from '../i18n/types';

export function alphabeticalLanguages(languages: readonly AvailableLanguage[], locale: string) {
  return [...languages].sort((a, b) => a.name.localeCompare(b.name, locale, { sensitivity: 'base' }));
}

export function newestFirst(projects: readonly ProjectItem[]): ProjectItem[] {
  return [...projects].sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at));
}
