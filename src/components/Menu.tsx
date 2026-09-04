import Reveal from './Reveal'
import { menuPrices, site } from '../data/site'
import { useLanguage } from '../i18n/useLanguage'

const categoryOrder = ['parrilla', 'cocina'] as const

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

        <div className="mt-16 grid gap-x-16 gap-y-14 sm:grid-cols-2">
          {categoryOrder.map((category, i) => (
            <Reveal key={category} delay={i * 80}>
              <h3 className="eyebrow !text-ink">{t.menu.categories[category]}</h3>
              <ul className="mt-5 divide-y divide-line">
                {menuPrices[category].map((item) => {
                  const text = t.menu.items[item.key]
                  return (
                    <li key={item.key} className="flex items-start justify-between gap-4 py-3">
                      <div>
                        <span className="text-ink-soft">{text?.name}</span>
                        {text?.description && (
                          <p className="mt-0.5 text-sm text-ink-soft/60">{text.description}</p>
                        )}
                      </div>
                      <span className="whitespace-nowrap font-display text-lg text-ink">
                        {item.price.toFixed(2).replace('.', ',')}&nbsp;€
                      </span>
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
