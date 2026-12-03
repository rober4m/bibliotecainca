import type { ReactNode } from 'react';

// Plain card. Put a link inside when the whole card should be clickable.
export function Card({ title, kicker, children }: { title: string; kicker?: string; children?: ReactNode }) {
  return (
    <article className="rounded border border-ochre-100 bg-paper p-6">
      {kicker && <p className="text-sm font-medium uppercase tracking-wide text-ochre-700">{kicker}</p>}
      <h3 className="mt-1 text-xl font-semibold">{title}</h3>
      {children && <div className="mt-2 text-ink-700">{children}</div>}
    </article>
  );
}
