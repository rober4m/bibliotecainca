import type { Locale } from './i18n';

const es = {
  metaTitle: 'Investigación',
  metaDescription: 'Un acervo para tesistas e investigadores de la región andina y de América Latina.',
  title: 'Investigación',
  lead: 'Un acervo especializado en ciencias sociales y en la región andina.',
  intro: [
    'Desde sus inicios, la Biblioteca Inca reúne publicaciones de circulación restringida, ponencias, avances de investigación y documentos de instituciones oficiales que difícilmente se encuentran en otros lugares.',
    'Su trabajo fue reconocido en el año 2000, cuando se incorporó al Latin Americanist Research Resources Project de la Association of Research Libraries.',
  ],
  offerTitle: 'Qué encontrarás',
  offer: [
    'Libros de historia, filosofía, arte y literatura latinoamericana.',
    'Material de ciencias sociales: antropología, sociología, política, demografía y estadística.',
    'Publicaciones de seis países andinos: Venezuela, Colombia, Ecuador, Perú, Chile y Bolivia.',
    'Salas y un auditorio para tesistas e investigadores.',
    'Jardines donde también se puede leer al aire libre.',
  ],
  accessTitle: 'Acceso para investigadores',
  access: 'TODO: cómo solicitar acceso, horarios de consulta, reproducciones y normas de uso.',
  catalog: { text: 'Empieza por el catálogo de la colección.', label: 'Ir a la colección de libros', href: '/coleccion-de-libros/' },
};
export const research: Record<Locale, typeof es> = { es };
