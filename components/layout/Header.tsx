import Link from 'next/link';
import { site } from '@/content/site';
import { Container } from '../ui/Container';
import { Nav } from './Nav';

export function Header() {
  return (
    <header className="border-b border-ochre-100 bg-paper">
      <Container className="flex flex-wrap items-center justify-between gap-4 py-3">
        <Link href="/" className="block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.logo.src} alt={site.name} width={site.logo.width} height={site.logo.height} className="h-16 w-auto md:h-20" />
        </Link>
        {/* TODO: language switcher slot, hidden until the English version exists */}
        <Nav />
      </Container>
    </header>
  );
}
