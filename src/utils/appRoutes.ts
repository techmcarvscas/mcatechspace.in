import { AppEntry } from '../types';

export function getAppSlug(app: AppEntry): string {
  const cleanName = app.name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  if (cleanName) return cleanName;

  const idLastPart = app.id
    .split('-')
    .filter(Boolean)
    .pop();
  return (idLastPart ?? app.id).toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function getAppPath(app: AppEntry): string {
  return `/${getAppSlug(app)}`;
}

export function findAppByPath(apps: AppEntry[], pathname: string): AppEntry | null {
  const normalized = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!normalized) return null;
  return apps.find((app) => getAppSlug(app) === normalized) ?? null;
}
