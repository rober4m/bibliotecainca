import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { defaultLocale } from '@/content/i18n';
import { research } from '@/content/research';

const t = research[defaultLocale];
export const metadata: Metadata = { title: t.metaTitle, description: t.metaDescription };

export default function ResearchPage() {
  return (
    <>
      <Section id="investigacion">
        <SectionHeading id="investigacion" level={1} title={t.title} lead={t.lead} />
        <div className="max-w-3xl space-y-4">{t.intro.map((p) => <p key={p}>{p}</p>)}</div>
      </Section>
      <Section id="oferta" tone="soft">
        <SectionHeading id="oferta" title={t.offerTitle} />
        <ul className="max-w-3xl list-disc space-y-2 pl-6">{t.offer.map((o) => <li key={o}>{o}</li>)}</ul>
      </Section>
      <Section id="acceso">
        <SectionHeading id="acceso" title={t.accessTitle} />
        <p className="text-ink-700">{t.access}</p>
        <p className="mt-6">{t.catalog.text}</p>
        <div className="mt-4"><Button href={t.catalog.href}>{t.catalog.label}</Button></div>
      </Section>
    </>
  );
}
