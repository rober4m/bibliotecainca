import type { ReactNode } from 'react';
import { Container } from './Container';

// One page section. `tone` alternates the background; `labelledBy` points to the section heading id.
export function Section({
  id, tone = 'plain', children,
}: { id: string; tone?: 'plain' | 'soft'; children: ReactNode }) {
  return (
    <section aria-labelledby={`${id}-titulo`} className={`py-16 md:py-24 bg-paper`}>
      <Container>{children}</Container>
    </section>
  );
}
