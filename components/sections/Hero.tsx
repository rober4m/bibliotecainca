import { home } from '@/content/home';
import { defaultLocale } from '@/content/i18n';
import { site } from '@/content/site';
import { Container } from '../ui/Container';

export function Hero() {
  const t = home[defaultLocale];
  return (
    <section aria-labelledby="inicio-titulo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/image-for-background-in-the-searcher.png" alt={t.heroAlt} width={1170} height={433} className="h-48 w-full object-cover object-right md:h-auto" />
      <Container className="py-10 md:py-14">
        <h1 id="inicio-titulo" className="text-4xl font-semibold uppercase tracking-wide md:text-5xl">{t.heroTitle}</h1>
        <p className="mt-2 text-xl text-ochre-700">{site.tagline} · Desde {site.since}</p>
        <p className="mt-4 max-w-3xl text-ink-700">{t.intro}</p>
      </Container>
    </section>
  );
}
