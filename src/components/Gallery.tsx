import Reveal from './Reveal'
import HorizonMark from './HorizonMark'
import InstagramIcon from './InstagramIcon'
import { site } from '../data/site'
import { useLanguage } from '../i18n/useLanguage'

export default function Gallery() {
  const { t } = useLanguage()

  return (
    <section id="ambiente" className="bg-paper-dim py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-xl">
            <p className="eyebrow">{t.gallery.eyebrow}</p>
            <h2 className="mt-4 font-display text-4xl text-ink sm:text-5xl">{t.gallery.title}</h2>
            <p className="mt-4 text-ink-soft/80">{t.gallery.lead}</p>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label={t.gallery.linkLabel}
              className="mt-4 inline-flex text-ink-soft/80 transition-colors hover:text-accent"
            >
              <InstagramIcon className="h-6 w-6" />
            </a>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
          {t.gallery.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 80} className="bg-paper-dim">
              <div className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden bg-ink p-6 text-paper">
                <HorizonMark
                  stroke="var(--color-paper)"
                  className="pointer-events-none absolute inset-0 m-auto h-2/3 w-2/3 opacity-[0.12] transition-transform duration-500 group-hover:scale-105"
                />
                <div className="relative">
                  <h3 className="font-display text-lg">{item.title}</h3>
                  <p className="mt-1 text-sm text-paper/60">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
