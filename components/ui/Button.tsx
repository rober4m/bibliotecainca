import Link from 'next/link';
import type { ReactNode } from 'react';

export function Button({
  href, children, variant = 'primary',
}: { href: string; children: ReactNode; variant?: 'primary' | 'secondary' }) {
  const style =
    variant === 'primary'
      ? 'bg-ochre-600 text-paper hover:bg-ochre-700'
      : 'border border-ink text-ink hover:bg-ochre-50';
  return (
    <Link href={href} className={`inline-flex min-h-[44px] items-center rounded px-6 py-2 font-medium motion-safe:transition-colors ${style}`}>
      {children}
    </Link>
  );
}
