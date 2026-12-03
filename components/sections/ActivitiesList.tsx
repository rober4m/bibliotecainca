import { activitiesText } from '@/content/activities';
import { defaultLocale } from '@/content/i18n';
import type { Activity } from '@/content/types';
import { ActivityCard } from './ActivityCard';

const grid = 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3';

// Upcoming first; past activities below. `limit` trims each group (used on the home page).
export function ActivitiesList({ upcoming, past, limit }: { upcoming: Activity[]; past: Activity[]; limit?: number }) {
  const t = activitiesText[defaultLocale];
  const cut = (list: Activity[]) => (limit ? list.slice(0, limit) : list);
  return (
    <div className="space-y-12">
      <div>
        <h3 className="mb-4 text-xl font-semibold">{t.upcoming}</h3>
        {upcoming.length ? (
          <div className={grid}>{cut(upcoming).map((a) => <ActivityCard key={a.slug} activity={a} />)}</div>
        ) : (
          <p className="text-ink-700">{t.emptyUpcoming}</p>
        )}
      </div>
      {past.length > 0 && (
        <div>
          <h3 className="mb-4 text-xl font-semibold">{t.past}</h3>
          <div className={grid}>{cut(past).map((a) => <ActivityCard key={a.slug} activity={a} />)}</div>
        </div>
      )}
    </div>
  );
}
