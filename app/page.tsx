import Link from 'next/link';
import { ActivitiesList } from '@/components/sections/ActivitiesList';
import { BookSearch } from '@/components/sections/BookSearch';
import { BookshopList } from '@/components/sections/BookshopList';
import { FriendsAndDonors } from '@/components/sections/FriendsAndDonors';
import { Hero } from '@/components/sections/Hero';
import { Button } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { home } from '@/content/home';
import { defaultLocale } from '@/content/i18n';
import { splitActivities } from '@/lib/activities';

export default function HomePage() {
  const t = home[defaultLocale];
  const { upcoming, past } = splitActivities();
  return (
    <>
      <Hero />
      <Section id="buscador" tone="soft">
        <SectionHeading id="buscador" title={t.search.title} lead={t.search.lead} />
        <BookSearch />
      </Section>
      <Section id="libreria">
        <SectionHeading id="libreria" title={t.bookshop.title} lead={t.bookshop.lead} />
        <BookshopList onlyFeatured />
        <div className="mt-8"><Button href="/libreria/">{t.bookshop.cta}</Button></div>
      </Section>
      <Section id="actividades" tone="soft">
        <SectionHeading id="actividades" title={t.activities.title} lead={t.activities.lead} />
        <ActivitiesList upcoming={upcoming} past={past} limit={3} />
        <div className="mt-8"><Button href="/actividades/" variant="secondary">{t.activities.cta}</Button></div>
      </Section>
      <Section id="amigos">
        <SectionHeading id="amigos" title={t.friends.title} lead={t.friends.lead} />
        <FriendsAndDonors />
      </Section>
    </>
  );
}
