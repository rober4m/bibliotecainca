'use client';

// Client-side search over src/data/books.json (copied to /data/books.json at build).
// The 4 MB catalog is fetched only when the visitor first uses the search.
import MiniSearch from 'minisearch';
import { useDeferredValue, useMemo, useRef, useState } from 'react';
import { bookSearch } from '@/content/collection';
import { defaultLocale } from '@/content/i18n';
import type { CatalogRecord } from '@/content/types';

type Status = 'idle' | 'loading' | 'ready' | 'error';
type Doc = CatalogRecord & { n: number };

const MAX_RESULTS = 30;
const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function BookSearch() {
  const t = bookSearch[defaultLocale];
  const [query, setQuery] = useState('');
  const [dewey, setDewey] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const index = useRef<MiniSearch<Doc> | null>(null);
  const docs = useRef<Doc[]>([]);
  const deferred = useDeferredValue(query.trim());

  async function load() {
    if (status !== 'idle') return;
    setStatus('loading');
    try {
      const res = await fetch('/data/books.json');
      const data: { rows: string[][] } = await res.json();
      docs.current = data.rows.map((r, n) => ({
        n, id: r[0], author: r[1], title: r[2], city: r[3], publisher: r[4], year: r[5], dewey: r[6],
      }));
      const ms = new MiniSearch<Doc>({
        idField: 'n',
        fields: ['title', 'author', 'publisher'],
        processTerm: fold,
        searchOptions: { prefix: true, fuzzy: 0.2, combineWith: 'AND', boost: { title: 2 } },
      });
      ms.addAll(docs.current);
      index.current = ms;
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }

  const found = useMemo(() => {
    if (status !== 'ready' || deferred.length < 2 || !index.current) return null;
    const hits = index.current.search(deferred, {
      filter: dewey ? (r) => docs.current[r.id as number].dewey.startsWith(dewey) : undefined,
    });
    return { total: hits.length, shown: hits.slice(0, MAX_RESULTS).map((h) => docs.current[h.id as number]) };
  }, [status, deferred, dewey]);

  return (
    <div>
      <form role="search" onSubmit={(e) => { e.preventDefault(); load(); }} className="grid gap-4 md:grid-cols-[1fr_auto]">
        <div className="md:col-span-2">
          <label htmlFor="buscar" className="mb-1 block font-medium">{t.label}</label>
          <input
            id="buscar" type="search" value={query} placeholder={t.placeholder}
            onFocus={load} onChange={(e) => { setQuery(e.target.value); load(); }}
            aria-describedby="buscar-ayuda" autoComplete="off"
            className="min-h-[44px] w-full rounded border border-ink px-4 py-2"
          />
          <p id="buscar-ayuda" className="mt-1 text-sm text-ink-700">{t.hint}</p>
        </div>
        <div>
          <label htmlFor="materia" className="mb-1 block text-sm font-medium">{t.filter}</label>
          <select id="materia" value={dewey} onChange={(e) => setDewey(e.target.value)} className="min-h-[44px] w-full rounded border border-ink bg-paper px-3">
            <option value="">{t.all}</option>
            {Object.entries(t.classes).map(([k, v]) => <option key={k} value={k}>{k}00 {v}</option>)}
          </select>
        </div>
        <button type="submit" className="min-h-[44px] self-end rounded bg-ochre-600 px-6 py-2 font-medium text-paper hover:bg-ochre-700">{t.button}</button>
      </form>

      <div aria-live="polite" className="mt-4 text-sm text-ink-700">
        {status === 'loading' && t.loading}
        {status === 'error' && t.error}
        {found && (found.total ? t.results(found.shown.length, found.total) : t.noResults)}
      </div>

      {found && found.shown.length > 0 && (
        <ul className="mt-4 divide-y divide-ochre-100 rounded border border-ochre-100">
          {found.shown.map((b) => (
            <li key={b.n} className="p-4">
              <p className="font-semibold">{b.title}</p>
              <p className="text-ink-700">{b.author}</p>
              <p className="text-sm text-ink-700 lining-nums">
                {[b.publisher, b.city, b.year].filter(Boolean).join(', ')} · {t.cols.inventory} {b.id} · {t.cols.dewey} {b.dewey}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
