import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { site } from '@/content/site';

export default function NotFound() {
  return (
    <Container className="py-24">
      <h1 className="text-4xl font-semibold">{site.ui.notFoundTitle}</h1>
      <p className="my-6 text-ink-700">{site.ui.notFoundText}</p>
      <Button href="/">{site.ui.backHome}</Button>
    </Container>
  );
}
