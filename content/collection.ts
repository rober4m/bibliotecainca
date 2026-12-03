import type { Locale } from './i18n';

// Colección de libros: books to consult and read at the library. Never for sale, never a price.
const es = {
  metaTitle: 'Colección de libros',
  metaDescription: 'Más de 300.000 ejemplares de historia, filosofía, arte y literatura latinoamericana para consultar y leer.',
  title: 'Colección de libros',
  lead: 'Más de 300.000 ejemplares para consultar y leer en la biblioteca.',
  intro: [
    'La colección reúne libros de historia, filosofía, arte y literatura latinoamericana, además de ciencias sociales, antropología, demografía, política y temas de coyuntura. Muchos provienen de seis países andinos: Venezuela, Colombia, Ecuador, Perú, Chile y Bolivia.',
    'Los libros de la colección son para lectura y consulta; no están a la venta. Las obras que se pueden adquirir están en la Librería.',
  ],
  subjectsTitle: 'Temas principales',
  subjects: [
    { title: 'Historia', text: 'Libros de historia.' },
    { title: 'Filosofía', text: 'Libros de filosofía.' },
    { title: 'Arte', text: 'Libros de arte.' },
    { title: 'Literatura latinoamericana', text: 'Obras de autores latinoamericanos.' },
  ],
  consultTitle: 'Cómo consultar',
  consult: [
    'Busca el libro en el buscador: verás su número de inventario y su clasificación Dewey.',
    'Visita la biblioteca en sus fechas de apertura y lee en la sala o en los jardines.',
    'TODO: reglas de consulta, horario de la sala de lectura y si se requiere cita previa.',
  ],
  reading: { linkLabel: 'Consultas para investigadores', href: '/investigacion/' },
};
export const collection: Record<Locale, typeof es> = { es };

// Search UI text and the Dewey classes shown as filters. Source: Clasificación Decimal Dewey (10 main classes).
const search = {
  es: {
    label: 'Buscar en la colección',
    placeholder: 'Título, autor o editorial',
    button: 'Buscar',
    loading: 'Cargando el catálogo…',
    error: 'No pudimos cargar el catálogo. Intenta de nuevo más tarde.',
    hint: 'Escribe al menos 2 letras. Se toleran errores de tipeo y el orden de las palabras no importa.',
    filter: 'Materia',
    all: 'Todas',
    noResults: 'No encontramos libros con esa búsqueda.',
    results: (shown: number, total: number) =>
      total > shown ? `Mostrando ${shown} de ${total} resultados.` : `${total} ${total === 1 ? 'resultado' : 'resultados'}.`,
    cols: { author: 'Autor', publisher: 'Editorial', year: 'Año', inventory: 'Inventario', dewey: 'Dewey' },
    classes: {
      '0': 'Generalidades',
      '1': 'Filosofía y psicología',
      '2': 'Religión',
      '3': 'Ciencias sociales',
      '4': 'Lenguas',
      '5': 'Ciencias puras',
      '6': 'Tecnología',
      '7': 'Artes',
      '8': 'Literatura',
      '9': 'Historia y geografía',
    } as Record<string, string>,
  },
};
export const bookSearch: Record<Locale, (typeof search)['es']> = { es: search.es };
