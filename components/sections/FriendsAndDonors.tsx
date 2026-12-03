import { donors } from '@/content/donors';
import { home } from '@/content/home';
import { defaultLocale } from '@/content/i18n';

export function FriendsAndDonors() {
  const t = home[defaultLocale].friends;
  return (
    <div>
      {donors.length ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {donors.map((d) => (
            <li key={d.name} className="rounded border border-ochre-100 p-4">
              {d.url ? <a className="text-ochre-700 hover:underline" href={d.url}>{d.name}</a> : d.name}
              <span className="block text-sm uppercase tracking-wide text-ink-700">{d.kind}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-ink-700">{t.empty}</p>
      )}
      <p className="mt-4 text-ink-700">{t.support}</p>
    </div>
  );
}
