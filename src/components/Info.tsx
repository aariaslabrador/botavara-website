import Reveal from './Reveal'
import { hours, site } from '../data/site'
import { useLanguage } from '../i18n/useLanguage'

export default function Info() {
  const { t, lang } = useLanguage()
  const mapsSrc = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=14&output=embed`
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`

  return (
    <section id="info" className="bg-ink py-24 text-paper sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="eyebrow">{t.info.eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">{t.info.title}</h2>

          <dl className="mt-10 space-y-7">
            <div className="border-t border-line-invert pt-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-paper/50">
                {t.info.addressLabel}
              </dt>
              <dd className="mt-2 text-lg text-paper/90">{site.address}</dd>
            </div>
            <div className="border-t border-line-invert pt-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-paper/50">
                {t.info.hoursLabel}
              </dt>
              <dd className="mt-2 space-y-1 text-lg text-paper/90">
                {hours.map((h) => (
                  <p key={h.days.es}>
                    <span className="text-paper/60">{h.days[lang]}:</span> {h.time}
                  </p>
                ))}
              </dd>
            </div>
            <div className="border-t border-line-invert pt-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-paper/50">
                {t.info.phoneLabel}
              </dt>
              <dd className="mt-2 text-lg text-paper/90">
                <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-accent-soft">
                  {site.phone}
                </a>
              </dd>
            </div>
          </dl>

          <a
            href={mapsLink}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-block border border-paper/60 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:border-accent hover:text-accent-soft"
          >
            {t.info.mapsCta} →
          </a>
        </Reveal>

        <Reveal delay={100}>
          <div className="h-full min-h-[320px] overflow-hidden border border-line-invert grayscale contrast-125 invert-[0.92] hue-rotate-180">
            <iframe
              title="Botavara Córdoba"
              src={mapsSrc}
              className="h-full min-h-[320px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
