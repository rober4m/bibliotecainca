import type { Metadata } from 'next';
import { BookSearch } from '@/components/sections/BookSearch';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { collection } from '@/content/collection';
import { defaultLocale } from '@/content/i18n';
import { home } from '@/content/home';

const t = collection[defaultLocale];
export const metadata: Metadata = { title: t.metaTitle, description: t.metaDescription };

export default function CollectionPage() {
  return (
    <>
      <Section id="coleccion">
        <SectionHeading id="coleccion" level={1} title={t.title} lead={t.lead} />
        <div className="max-w-3xl space-y-4">{t.intro.map((p) => <p key={p}>{p}</p>)}</div>
      </Section>
      <Section id="buscador" tone="soft">
        <SectionHeading id="buscador" title={home[defaultLocale].search.title} lead={home[defaultLocale].search.lead} />
        <BookSearch />
      </Section>
      <Section id="temas">
        <SectionHeading id="temas" title={t.subjectsTitle} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.subjects.map((s) => <Card key={s.title} title={s.title}>{s.text}</Card>)}
        </div>
      </Section>
      <Section id="consulta" tone="soft">
        <SectionHeading id="consulta" title={t.consultTitle} />
        <ol className="max-w-3xl list-decimal space-y-2 pl-6">{t.consult.map((c) => <li key={c}>{c}</li>)}</ol>
        <div className="mt-8"><Button href={t.reading.href} variant="secondary">{t.reading.linkLabel}</Button></div>
      </Section>
    </>
  );
}
