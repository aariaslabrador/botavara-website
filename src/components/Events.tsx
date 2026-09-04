import Reveal from './Reveal'
import { useLanguage } from '../i18n/useLanguage'
import { waLink } from '../lib/whatsapp'

export default function Events() {
  const { t } = useLanguage()

  return (
    <section id="eventos" className="bg-ink py-24 text-paper sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">{t.events.eyebrow}</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl">{t.events.title}</h2>
            <p className="mt-6 max-w-md text-paper/65">{t.events.lead}</p>
            <a
              href={waLink(t.reservations.waDefault)}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-block border border-paper/70 px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:border-accent hover:text-accent-soft"
            >
              {t.events.cta}
            </a>
          </Reveal>

          <div className="space-y-0">
            {t.events.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 100}>
                <div className="border-t border-line-invert py-7 last:border-b">
                  <h3 className="font-display text-2xl">{item.title}</h3>
                  <p className="mt-2 max-w-md text-paper/65">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
