import type { BookshopBook } from './types';
import type { Locale } from './i18n';

// Librería: books for sale. Add real items only with owner data (title, author, price, availability).
export const bookshopBooks: BookshopBook[] = [];
export const featured: string[] = []; // ids shown on the home page (max 6)

const es = {
  metaTitle: 'Librería',
  metaDescription: 'Obras únicas para adquirir y enriquecer tu colección.',
  title: 'Librería',
  lead: 'Obras únicas para adquirir y enriquecer tu colección.',
  intro:
    'Además de conservar la colección para lectura, la Biblioteca Inca ofrece en su librería obras únicas que puedes comprar y llevar a casa.',
  empty: 'Pronto publicaremos las obras disponibles. TODO: lista de libros a la venta, con precio y disponibilidad.',
  howToBuy: { title: 'Cómo adquirir', text: 'TODO: confirmar cómo se compra (visita, WhatsApp o correo).' },
  available: 'Disponible',
  unavailable: 'Agotado',
  priceTodo: 'TODO: precio',
};
export const bookshop: Record<Locale, typeof es> = { es };
