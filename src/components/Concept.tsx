import Reveal from './Reveal'
import { useLanguage } from '../i18n/useLanguage'

export default function Concept() {
  const { t } = useLanguage()

  return (
    <section id="concepto" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">{t.concept.eyebrow}</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
              {t.concept.title}
            </h2>
          </Reveal>

          <div>
            <Reveal>
              <div className="max-w-xl space-y-5 text-lg leading-relaxed text-ink-soft">
                {t.concept.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>

            <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-3">
              {t.concept.pillars.map((pillar, i) => (
                <Reveal key={pillar.title} delay={i * 100}>
                  <div className="border-t border-line pt-5">
                    <h3 className="font-display text-xl text-ink">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft/80">{pillar.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
