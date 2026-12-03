import type { Metadata } from 'next';
import { ActivitiesList } from '@/components/sections/ActivitiesList';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { activitiesText } from '@/content/activities';
import { defaultLocale } from '@/content/i18n';
import { splitActivities } from '@/lib/activities';

const t = activitiesText[defaultLocale];
export const metadata: Metadata = { title: t.metaTitle, description: t.metaDescription };

export default function ActivitiesPage() {
  const { upcoming, past } = splitActivities();
  return (
    <Section id="actividades">
      <SectionHeading id="actividades" level={1} title={t.title} lead={t.lead} />
      <ActivitiesList upcoming={upcoming} past={past} />
    </Section>
  );
}
