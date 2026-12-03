import { activitiesText } from '@/content/activities';
import { defaultLocale } from '@/content/i18n';
import type { Activity } from '@/content/types';
import { formatDate } from '@/lib/activities';

export function ActivityCard({ activity }: { activity: Activity }) {
  const t = activitiesText[defaultLocale];
  return (
    <article className="flex flex-col overflow-hidden rounded border border-ochre-100 bg-paper">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={activity.image} alt={activity.imageAlt} loading="lazy" className="aspect-[4/5] w-full bg-paper-50 object-contain" />
      <div className="p-6">
        <h3 className="text-xl font-semibold">{activity.title}</h3>
        <p className="mt-1 text-sm font-medium uppercase tracking-wide text-ochre-700">{formatDate(activity)}</p>
        {activity.place && <p className="mt-1 text-ink-700"><span className="font-medium">{t.where}:</span> {activity.place}</p>}
        <p className="mt-3 text-ink-700">{activity.summary}</p>
        {activity.registration && <p className="mt-3 font-medium">{activity.registration}</p>}
      </div>
    </article>
  );
}
