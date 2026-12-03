// `id` must match the Section id: the heading gets `${id}-titulo`.
export function SectionHeading({
  id, title, lead, level = 2,
}: { id: string; title: string; lead?: string; level?: 1 | 2 }) {
  const Tag = level === 1 ? 'h1' : 'h2';
  const size = level === 1 ? 'text-4xl md:text-5xl' : 'text-2xl md:text-3xl';
  return (
    <header className="mb-8 max-w-3xl">
      <Tag id={`${id}-titulo`} className={`${size} font-semibold leading-tight`}>{title}</Tag>
      <span aria-hidden="true" className="mt-4 block h-0.5 w-16 bg-ochre-500" />
      {lead && <p className="mt-4 text-ink-700">{lead}</p>}
    </header>
  );
}
