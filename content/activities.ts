import type { Activity } from './types';
import type { Locale } from './i18n';

// Newest first does not matter: lists are sorted by date. Text comes from each poster (src/img/activity_*.jpg).
// The posters show day and month only. Year 2026 is inferred (17 Oct, 14 Nov and 20 Nov fall on the weekdays they show in 2026). TODO: owner confirms.
export const activities: Activity[] = [
  {
    slug: 'leer-el-cielo',
    title: 'Leer el cielo: exhibición inmersiva',
    date: '2026-09-15T19:00',
    dateLabel: 'Del 15 al 18 de septiembre de 2026, de 19:00 a 22:00',
    place: 'Biblioteca Inca',
    summary:
      'Realidad virtual, realidad aumentada y observación con telescopios. Organizada por Summergo, con el apoyo de la Biblioteca Inca. Cupos limitados.',
    image: '/images/activity-1.jpg',
    imageAlt: 'Afiche de Leer el cielo, exhibición inmersiva, del 15 al 18 de septiembre de 19:00 a 22:00 en la Biblioteca Inca.',
    registration: 'Informes y reservas: 77138874',
  },
  {
    slug: 'detras-de-leer-el-cielo',
    title: 'Conversatorio: detrás de Leer el cielo',
    date: '2026-10-17T20:00',
    dateLabel: 'Sábado 17 de octubre de 2026, de 20:00 a 20:40',
    place: 'Salón Néstor Taboada Terán',
    summary: 'Astronomía, cultura andina y tecnología XR para conocer las constelaciones oscuras, con Summergo Lab.',
    image: '/images/activity-2.jpg',
    imageAlt: 'Afiche del conversatorio Detrás de Leer el cielo, sábado 17 de octubre, 20:00 a 20:40, Salón Néstor Taboada Terán.',
  },
  {
    slug: 'noches-de-cine-la-ladrona-de-libros',
    title: 'Noches de cine: La ladrona de libros',
    date: '2026-11-14T18:00',
    dateLabel: '14 de noviembre de 2026, de 18:00 a 22:00',
    place: 'Av. Segunda Circunvalación n.º 500, casi calle Roma',
    summary: 'Una noche de cine con la película La ladrona de libros.',
    image: '/images/activity-3.jpg',
    imageAlt: 'Afiche de Noches de cine: La ladrona de libros, 14 de noviembre, de 18:00 a 22:00.',
  },
  {
    slug: 'radiografia-a-la-narrativa-de-gonzalo-lema',
    title: 'Radiografía a la narrativa de Gonzalo Lema',
    date: '2026-11-20T00:00',
    dateLabel: 'Viernes 20 de noviembre de 2026',
    summary: 'Una mirada a la obra narrativa de Gonzalo Lema. El afiche incluye un código QR de registro. TODO: hora y lugar.',
    image: '/images/activity-4.jpg',
    imageAlt: 'Afiche de Radiografía a la narrativa de Gonzalo Lema, viernes 20 de noviembre.',
  },
];

const es = {
  metaTitle: 'Actividades',
  metaDescription: 'Exhibiciones, conversatorios, cine y encuentros con escritores en la Biblioteca Inca.',
  title: 'Actividades',
  lead: 'Exhibiciones, conversatorios, cine y encuentros con escritores.',
  upcoming: 'Próximas actividades',
  past: 'Actividades anteriores',
  emptyUpcoming: 'Pronto anunciaremos nuevas actividades.',
  where: 'Lugar',
  when: 'Fecha',
};
export const activitiesText: Record<Locale, typeof es> = { es };
