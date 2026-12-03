import { activities } from '@/content/activities';
import { dateLocale } from '@/content/i18n';
import type { Activity } from '@/content/types';

export function formatDate(a: Activity): string {
  return a.dateLabel ?? new Intl.DateTimeFormat(dateLocale, { dateStyle: 'long' }).format(new Date(a.date));
}

// Split at build time. A static site only re-splits when rebuilt (see biblioteca-add-content skill).
export function splitActivities(now = new Date()) {
  const byDate = [...activities].sort((a, b) => a.date.localeCompare(b.date));
  const upcoming = byDate.filter((a) => new Date(a.date) >= now);
  const past = byDate.filter((a) => new Date(a.date) < now).reverse();
  return { upcoming, past };
}
