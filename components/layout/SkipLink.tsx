import { site } from '@/content/site';

export function SkipLink() {
  return (
    <a
      href="#contenido"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-paper focus:px-4 focus:py-2 focus:text-ink focus:ring-2 focus:ring-ochre-700"
    >
      {site.ui.skipLink}
    </a>
  );
}
