import type { NavItem } from './types';

export const site = {
  name: 'Biblioteca Inca',
  tagline: 'Libros de herencia cultural',
  since: 1985,
  description:
    'La Biblioteca Inca conserva más de 300.000 ejemplares de historia, filosofía, arte y literatura latinoamericana para lectura. Además, nuestra librería ofrece obras únicas para adquirir y enriquecer tu colección. Un verdadero legado cultural desde 1985.',
  logo: { src: '/images/logo-trimmed.png', width: 1317, height: 682 },
  // Nav labels are the owner's words. Slugs are a proposal pending owner confirmation.
  nav: [
    { label: 'Acerca de nosotros', href: '/acerca-de-nosotros/' },
    { label: 'Colección de libros', href: '/coleccion-de-libros/' },
    { label: 'Librería', href: '/libreria/' },
    { label: 'Investigación', href: '/investigacion/' },
    { label: 'Actividades', href: '/actividades/' },
    { label: 'Contáctanos', href: '/contactanos/' },
  ] satisfies NavItem[],
  contact: {
    address: 'Barrio El Frutillar, Cochabamba, Bolivia. TODO: dirección exacta y mapa',
    hours:
      'Abierta al público en fechas especiales, de 10:00 a 17:00, con entrada libre. TODO: confirmar fechas y horario de atención regular',
    phone: 'TODO: teléfono',
    whatsapp: 'TODO: WhatsApp',
    email: 'TODO: correo electrónico',
    mapUrl: '', // TODO: link to the map
  },
  // Full URLs. The Facebook page could not be read automatically; confirm it with the owner.
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/bibliotecainca.bo/' },
    { label: 'Instagram', href: 'https://www.instagram.com/bibliotecainca1985/' },
    // TODO: WhatsApp, YouTube
  ] as NavItem[],
  legal: [] as NavItem[], // TODO: privacy and terms pages, only if the owner needs them
  ui: {
    skipLink: 'Saltar al contenido',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    navMain: 'Principal',
    navFooter: 'Pie de página',
    followUs: 'Síguenos',
    contactTitle: 'Contacto',
    rights: 'Biblioteca Inca. Todos los derechos reservados.',
    notFoundTitle: 'Página no encontrada',
    notFoundText: 'La página que buscas no existe o cambió de lugar.',
    backHome: 'Volver al inicio',
  },
};
