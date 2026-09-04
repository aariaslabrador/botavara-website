import Reveal from './Reveal'
import HorizonMark from './HorizonMark'
import { menuHighlights, site } from '../data/site'
import { useLanguage } from '../i18n/useLanguage'

export default function Menu() {
  const { t } = useLanguage()

  return (
    <section id="carta" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-xl">
            <p className="eyebrow">{t.menu.eyebrow}</p>
            <h2 className="mt-4 font-display text-4xl text-ink sm:text-5xl">{t.menu.title}</h2>
            <p className="mt-4 text-ink-soft/80">{t.menu.lead}</p>
            <a
              href={site.qamarero}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block border-b border-ink pb-0.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {t.menu.fullMenuCta} →
            </a>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {menuHighlights.map((dish, i) => {
            const text = t.menu.items[dish.key]
            return (
              <Reveal key={dish.key} delay={i * 80}>
                <div className="relative aspect-square overflow-hidden bg-ink">
                  <HorizonMark
                    stroke="var(--color-paper)"
                    className="pointer-events-none absolute inset-0 m-auto h-2/3 w-2/3 opacity-[0.12]"
                  />
                </div>
                <div className="mt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg text-ink">{text?.name}</h3>
                    <span className="whitespace-nowrap font-display text-ink">
                      {dish.price.toFixed(2).replace('.', ',')}&nbsp;€
                    </span>
                  </div>
                  {text?.description && (
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft/70">{text.description}</p>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
