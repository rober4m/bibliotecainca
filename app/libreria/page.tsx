import type { Metadata } from 'next';
import { BookshopList } from '@/components/sections/BookshopList';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { bookshop } from '@/content/bookshop';
import { defaultLocale } from '@/content/i18n';

const t = bookshop[defaultLocale];
export const metadata: Metadata = { title: t.metaTitle, description: t.metaDescription };

export default function BookshopPage() {
  return (
    <>
      <Section id="libreria">
        <SectionHeading id="libreria" level={1} title={t.title} lead={t.lead} />
        <p className="max-w-3xl">{t.intro}</p>
      </Section>
      <Section id="obras" tone="soft">
        <SectionHeading id="obras" title="Obras disponibles" />
        <BookshopList />
      </Section>
      <Section id="comprar">
        <SectionHeading id="comprar" title={t.howToBuy.title} />
        <p className="text-ink-700">{t.howToBuy.text}</p>
      </Section>
    </>
  );
}
