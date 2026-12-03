export type NavItem = { label: string; href: string };

// One row of src/data/books.json (library catalog). For reading and research. NOT for sale.
export type CatalogRecord = {
  id: string; // no_inventario
  author: string;
  title: string;
  city: string;
  publisher: string;
  year: string;
  dewey: string;
};

// Librería: for sale. Kept apart from the collection on purpose.
export type BookshopBook = {
  id: string; title: string; author: string;
  price?: string; // as given by the owner, with currency
  available: boolean;
  condition?: string;
  cover?: string; description?: string;
};

export type Activity = {
  slug: string; title: string;
  date: string; // ISO 8601
  dateLabel?: string; // optional text when the poster gives a range or hours
  place?: string; summary: string; image: string; imageAlt: string; registration?: string;
};

export type Donor = { name: string; kind: 'amigo' | 'donador'; url?: string; logo?: string };
