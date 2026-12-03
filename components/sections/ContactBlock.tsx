import { site } from '@/content/site';

const rows: [string, string][] = [
  ['Dirección', site.contact.address],
  ['Horario', site.contact.hours],
  ['Teléfono', site.contact.phone],
  ['WhatsApp', site.contact.whatsapp],
  ['Correo', site.contact.email],
];

export function ContactBlock() {
  return (
    <div className="grid gap-10 md:grid-cols-2">
      <dl className="space-y-4">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm font-medium uppercase tracking-wide text-ochre-700">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        {site.contact.mapUrl && (
          <div><a className="text-ochre-700 underline-offset-4 hover:underline" href={site.contact.mapUrl}>Ver en el mapa</a></div>
        )}
      </dl>
      <div>
        <h3 className="text-xl font-semibold">{site.ui.followUs}</h3>
        <ul className="mt-3 flex flex-wrap gap-4">
          {site.social.map((s) => (
            <li key={s.href}>
              <a className="text-ochre-700 underline-offset-4 hover:underline" href={s.href} rel="noopener noreferrer">{s.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
