import HorizonMark from './HorizonMark'
import Reveal from './Reveal'
import { site } from '../data/site'
import { useLanguage } from '../i18n/useLanguage'
import { waLink } from '../lib/whatsapp'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-ink text-paper"
    >
      <HorizonMark
        stroke="var(--color-paper)"
        className="pointer-events-none absolute right-[-8%] top-1/2 h-[70vh] w-auto -translate-y-1/2 opacity-[0.08] sm:right-[2%]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-24 sm:px-8">
        <Reveal>
          <p className="eyebrow">{t.hero.eyebrow}</p>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="mt-6 font-display text-6xl leading-[0.98] tracking-tight sm:text-8xl lg:text-[8.5rem]">
            {site.name}
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-8 max-w-lg border-l border-line-invert pl-6">
            <p className="font-display text-2xl italic text-paper/90 sm:text-3xl">{t.hero.claim}</p>
            <p className="mt-4 text-base leading-relaxed text-paper/65">{t.hero.lead}</p>
          </div>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={waLink(t.reservations.waDefault)}
              target="_blank"
              rel="noreferrer"
              className="border border-paper px-7 py-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-paper transition-colors hover:border-accent hover:text-accent-soft"
            >
              {t.hero.ctaReserve}
            </a>
            <a
              href="#carta"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-paper/70 underline decoration-line-invert underline-offset-8 transition-colors hover:text-accent-soft hover:decoration-accent"
            >
              {t.hero.ctaMenu}
            </a>
          </div>
        </Reveal>
      </div>

      <div className="relative z-10 mx-auto mt-20 w-full max-w-6xl px-5 pb-10 sm:px-8">
        <div className="h-px w-full bg-line-invert" />
        <p className="mt-4 text-xs uppercase tracking-[0.2em] text-paper/40">{site.address}</p>
      </div>
    </section>
  )
}
