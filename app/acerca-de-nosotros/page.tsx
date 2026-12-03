import type { Metadata } from 'next';
import { Card } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { about } from '@/content/about';
import { defaultLocale } from '@/content/i18n';

const t = about[defaultLocale];
export const metadata: Metadata = { title: t.metaTitle, description: t.metaDescription };

export default function AboutPage() {
  return (
    <>
      <Section id="acerca">
        <SectionHeading id="acerca" level={1} title={t.title} lead={t.lead} />
        <div className="max-w-3xl space-y-12">
          {t.sections.map((s) => (
            <div key={s.title}>
              <h2 className="mb-3 text-2xl font-semibold">{s.title}</h2>
              <div className="space-y-4">{s.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            </div>
          ))}
        </div>
      </Section>
      <Section id="valores" tone="soft">
        <SectionHeading id="valores" title={t.values.title} />
        <div className="grid gap-6 md:grid-cols-3">
          {t.values.items.map((v) => <Card key={v.title} title={v.title}>{v.text}</Card>)}
        </div>
      </Section>
      <Section id="equipo">
        <SectionHeading id="equipo" title={t.team.title} />
        <p className="text-ink-700">{t.team.text}</p>
        <p className="mt-8 text-sm text-ink-700">{t.sources}</p>
      </Section>
    </>
  );
}
