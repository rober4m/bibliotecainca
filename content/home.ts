import type { Locale } from './i18n';

const es = {
  metaTitle: 'Biblioteca Inca | Libros de herencia cultural',
  heroTitle: 'Biblioteca Inca',
  heroAlt:
    'Tres libros sobre un estante de madera. Texto: "Un mundo en libros. Historia, literatura, antropología, arte y más". Banderas de Bolivia, Chile, Colombia, Perú, Venezuela y Ecuador.',
  intro:
    'Conservamos más de 300.000 ejemplares de historia, filosofía, arte y literatura latinoamericana para lectura. Un verdadero legado cultural desde 1985.',
  search: {
    title: 'Buscador de libros',
    lead: 'Consulta el catálogo de la colección por título, autor o editorial.',
  },
  bookshop: {
    title: 'Librería',
    lead: 'Obras únicas para adquirir y enriquecer tu colección.',
    cta: 'Ver la librería',
  },
  activities: {
    title: 'Actividades',
    lead: 'Exhibiciones, conversatorios, cine y encuentros con escritores.',
    cta: 'Ver todas las actividades',
  },
  friends: {
    title: 'Amigos y donadores',
    lead: 'La biblioteca crece gracias a quienes creen en el libro y en la cultura.',
    empty: 'TODO: nombres de amigos y donadores, con su permiso para publicarlos.',
    support: 'TODO: cómo apoyar a la biblioteca (donar libros, auspiciar actividades).',
  },
};
export const home: Record<Locale, typeof es> = { es };
