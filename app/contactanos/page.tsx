import type { Metadata } from 'next';
import { ContactBlock } from '@/components/sections/ContactBlock';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: 'Contáctanos',
  description: 'Dirección, horarios y redes sociales de la Biblioteca Inca.',
};

export default function ContactPage() {
  return (
    <Section id="contacto">
      <SectionHeading id="contacto" level={1} title="Contáctanos" lead="Escríbenos o visítanos." />
      <ContactBlock />
    </Section>
  );
}
