import { AppEntry } from '../types';

export function getAppSlug(app: AppEntry): string {
  if (app.id === 'com-eventapp-gatherly') {
    return 'event-management';
  }

  const cleanName = app.name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  if (cleanName === 'eventmanagement') return 'event-management';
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

export const FACULTY_ROUTE = '/faculty';

export function isFacultyPath(pathname: string): boolean {
  const normalized = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  return normalized === 'faculty';
}

export function findAppByPath(apps: AppEntry[], pathname: string): AppEntry | null {
  const normalized = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!normalized || normalized === 'faculty') return null;
  if (normalized === 'eventmanagement') {
    return apps.find((app) => getAppSlug(app) === 'event-management') ?? null;
  }
  return apps.find((app) => getAppSlug(app) === normalized) ?? null;
}
