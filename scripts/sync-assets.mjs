// Copies the editable sources in src/ to public/ so the static site can serve them.
//   src/data/books.json  -> public/data/books.json   (fetched by the book search)
//   src/img/*            -> public/images/*          (file names are made URL-safe)
// Edit files in src/, never in public/ (it is regenerated on every dev/build).
import { copyFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const slug = (name) =>
  name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9.]+/g, '-');

rmSync('public/images', { recursive: true, force: true });
mkdirSync('public/images', { recursive: true });
mkdirSync('public/data', { recursive: true });

copyFileSync('src/data/books.json', 'public/data/books.json');
for (const file of readdirSync('src/img')) {
  if (file.startsWith('.')) continue;
  copyFileSync(join('src/img', file), join('public/images', slug(file)));
}
console.log('sync-assets: done');
