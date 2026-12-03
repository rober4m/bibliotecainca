import { bookshop, bookshopBooks, featured } from '@/content/bookshop';
import { defaultLocale } from '@/content/i18n';

// Librería only: shows price, availability. Never used for collection books.
export function BookshopList({ onlyFeatured = false }: { onlyFeatured?: boolean }) {
  const t = bookshop[defaultLocale];
  const books = onlyFeatured ? bookshopBooks.filter((b) => featured.includes(b.id)).slice(0, 6) : bookshopBooks;
  if (!books.length) return <p className="text-ink-700">{t.empty}</p>;
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((b) => (
        <li key={b.id} className="rounded border border-ochre-100 p-6">
          <h3 className="text-xl font-semibold">{b.title}</h3>
          <p className="text-ink-700">{b.author}</p>
          {b.condition && <p className="text-sm">{b.condition}</p>}
          <p className="mt-3 font-medium lining-nums">{b.price ?? t.priceTodo}</p>
          <p className="text-sm">{b.available ? t.available : t.unavailable}</p>
        </li>
      ))}
    </ul>
  );
}
