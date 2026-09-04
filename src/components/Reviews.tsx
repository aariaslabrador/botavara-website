import Reveal from './Reveal'
import { site } from '../data/site'
import { useLanguage } from '../i18n/useLanguage'

export default function Reviews() {
  const { t } = useLanguage()

  return (
    <section id="resenas" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">{t.reviews.eyebrow}</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
              {t.reviews.title}
            </h2>

            <div className="mt-8 flex items-baseline gap-2">
              <span className="font-display text-6xl text-ink">{site.rating.value}</span>
              <span className="text-ink-soft/70">/ 5 {t.reviews.ratingLabel}</span>
            </div>
            <p className="mt-1 text-sm text-ink-soft/60">
              #{site.rating.ranking} {t.reviews.rankingLabel}
            </p>

            <a
              href={site.tripadvisor}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block border-b border-ink pb-0.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {t.reviews.cta} →
            </a>
          </Reveal>

          <div className="grid gap-8 sm:grid-cols-3">
            {t.reviews.quotes.map((quote, i) => (
              <Reveal key={i} delay={i * 100}>
                <blockquote className="border-t border-line pt-5">
                  <p className="font-display text-lg italic leading-snug text-ink-soft">“{quote.text}”</p>
                  <footer className="mt-4 text-xs uppercase tracking-[0.15em] text-ink-soft/50">
                    {quote.source}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
