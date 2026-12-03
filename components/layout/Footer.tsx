import Link from 'next/link';
import { site } from '@/content/site';
import { Container } from '../ui/Container';

const link = 'text-ochre-300 underline-offset-4 hover:underline focus-visible:ring-ochre-300';

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <Container className="grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="text-xl font-semibold uppercase tracking-wide">{site.name}</p>
          <p className="mt-1 text-ochre-300">{site.tagline}</p>
          <p>Desde {site.since}</p>
        </div>
        <nav aria-label={site.ui.navFooter}>
          <ul className="space-y-1">
            {site.nav.map((item) => (
              <li key={item.href}><Link href={item.href} className={link}>{item.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-lg font-semibold">{site.ui.followUs}</h2>
          <ul className="mt-2 flex flex-wrap gap-4">
            {site.social.map((s) => (
              <li key={s.href}><a href={s.href} className={link} rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
          <p className="mt-4 text-sm">{site.contact.address}</p>
        </div>
      </Container>
      <Container className="flex flex-wrap justify-between gap-2 border-t border-ink-700 py-4 text-sm">
        <p>© {new Date().getFullYear()} {site.ui.rights}</p>
        <ul className="flex gap-4">
          {site.legal.map((l) => <li key={l.href}><a href={l.href} className={link}>{l.label}</a></li>)}
        </ul>
      </Container>
    </footer>
  );
}
