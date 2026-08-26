import { hours, site } from '../data/content'

export default function Info() {
  const mapsSrc = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=14&output=embed`
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`

  return (
    <section id="info" className="bg-navy-900 py-20 text-sand-50 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sun-400">
            Cómo llegar
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Encuéntranos</h2>

          <dl className="mt-8 space-y-6 text-sand-100/90">
            <div>
              <dt className="text-sm uppercase tracking-wide text-sun-400">Dirección</dt>
              <dd className="mt-1 text-lg">{site.address}</dd>
            </div>
            <div>
              <dt className="text-sm uppercase tracking-wide text-sun-400">Horario</dt>
              <dd className="mt-1 space-y-1 text-lg">
                {hours.map((h) => (
                  <p key={h.days}>
                    <span className="font-semibold">{h.days}:</span> {h.time}
                  </p>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-sm uppercase tracking-wide text-sun-400">Teléfono</dt>
              <dd className="mt-1 text-lg">
                <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-sun-400">
                  {site.phone}
                </a>
              </dd>
            </div>
          </dl>

          <a
            href={mapsLink}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block rounded-full border border-sand-100/40 px-6 py-3 font-semibold transition-colors hover:border-sun-400 hover:text-sun-400"
          >
            Abrir en Google Maps →
          </a>
        </div>

        <div className="overflow-hidden rounded-2xl border border-sand-100/15 shadow-2xl">
          <iframe
            title="Ubicación de Botavara Córdoba"
            src={mapsSrc}
            className="h-full min-h-[320px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
