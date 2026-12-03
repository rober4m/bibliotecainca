'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/content/site';

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); button.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav aria-label={site.ui.navMain}>
      <button
        ref={button}
        type="button"
        className="min-h-[44px] rounded border border-ink px-4 md:hidden"
        aria-expanded={open}
        aria-controls="menu-principal"
        onClick={() => setOpen(!open)}
      >
        {open ? site.ui.menuClose : site.ui.menuOpen}
      </button>
      <ul id="menu-principal" className={`${open ? 'mt-4 flex' : 'hidden'} flex-col gap-1 md:mt-0 md:flex md:flex-row md:gap-6`}>
        {site.nav.map((item) => {
          const current = pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center border-b-2 text-base ${current ? 'border-ochre-500' : 'border-transparent hover:border-ochre-300'}`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
