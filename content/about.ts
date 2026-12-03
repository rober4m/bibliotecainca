import type { Locale } from './i18n';

// Sources: owner description; Los Tiempos (17/11/2025); "Frutillar: la Biblioteca Inca" (Las páginas del editor, 2011).
const es = {
  metaTitle: 'Acerca de nosotros',
  metaDescription: 'Historia, identidad y misión de la Biblioteca Inca, un legado cultural desde 1985.',
  title: 'Acerca de nosotros',
  lead: 'Libros de herencia cultural, entre la naturaleza y la lectura, desde 1985.',
  sections: [
    {
      title: 'Quiénes somos',
      paragraphs: [
        'La Biblioteca Inca conserva más de 300.000 ejemplares de historia, filosofía, arte y literatura latinoamericana para lectura. Está en la zona de El Frutillar, al noreste de la ciudad de Cochabamba, Bolivia, en un entorno de bosque y naturaleza.',
        'Es una biblioteca privada y, a la vez, un espacio abierto a lectores, estudiantes e investigadores. Junto a la sala de lectura, nuestra librería ofrece obras únicas para adquirir.',
      ],
    },
    {
      title: 'Nuestra historia',
      paragraphs: [
        'La biblioteca nació en 1985 de la pasión de Alfredo Montalvo, bibliotecario y bibliófilo. Comenzó a fines de los años 70 como "placista", el librero que lleva sus libros de puerta en puerta, y reunió publicaciones que casi no circulaban: ponencias de seminarios, avances de investigación y ediciones de instituciones oficiales, el llamado "material gris".',
        'Bibliotecas universitarias de Estados Unidos y Europa pidieron ese material. Con el tiempo la búsqueda se amplió a seis países andinos: Venezuela, Colombia, Ecuador, Perú, Chile y Bolivia. Lo que fue casual se volvió sistemático, y los ejemplares reunidos formaron la colección que hoy conservamos.',
        'En el año 2000 la biblioteca se incorporó al Latin Americanist Research Resources Project de la Association of Research Libraries, y fue la primera biblioteca boliviana en participar en un proyecto de ese alcance. En 2001 su fundador fue distinguido como Ciudadano Meritorio de Cochabamba.',
      ],
    },
    {
      title: 'Nuestro nombre',
      paragraphs: [
        'INCA son las siglas de Instituto de Cultura Andina, una referencia al Tahuantinsuyu.',
      ],
    },
    {
      title: 'Hoy',
      paragraphs: [
        'Tras el fallecimiento de su fundador, la familia Montalvo administra la biblioteca y el Instituto de Cultura Andina. Es un complejo cultural cuya misión principal sigue siendo una biblioteca abierta, con salas y un auditorio para tesistas e investigadores, jardines para leer al aire libre y un programa de actividades culturales.',
        '"La vida sin conocimiento no tiene razón de ser", resume Marco Vargas, quien trabaja en la biblioteca desde 1994.',
      ],
    },
  ],
  values: {
    title: 'Qué hacemos',
    items: [
      { title: 'Conservamos', text: 'Más de 300.000 ejemplares de historia, filosofía, arte y literatura latinoamericana.' },
      { title: 'Compartimos', text: 'Lectura y consulta para lectores, estudiantes e investigadores, en salas y jardines.' },
      { title: 'Convocamos', text: 'Exhibiciones, conversatorios, cine y encuentros con escritores.' },
    ],
  },
  team: { title: 'Equipo', text: 'TODO: personas del equipo, solo con datos y permiso del propietario.' },
  sources: 'Fuentes: Los Tiempos (17 de noviembre de 2025) y "Frutillar: la Biblioteca Inca entre la naturaleza y los libros" (Las páginas del editor, 2011).',
};
export const about: Record<Locale, typeof es> = { es };
