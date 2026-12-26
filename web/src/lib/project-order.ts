import type { ProjectItem } from '../i18n/types';

export function newestFirst(projects: readonly ProjectItem[]): ProjectItem[] {
  return [...projects].sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at));
}
