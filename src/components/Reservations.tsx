import Reveal from './Reveal'
import InquiryForm from './InquiryForm'
import { site } from '../data/site'
import { useLanguage } from '../i18n/useLanguage'
import { waLink } from '../lib/whatsapp'

export default function Reservations() {
  const { t } = useLanguage()

  return (
    <section id="reservas" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-5xl gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <Reveal>
          <p className="eyebrow">{t.reservations.eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl text-ink sm:text-5xl">{t.reservations.title}</h2>
          <p className="mt-5 max-w-md text-ink-soft/80">{t.reservations.lead}</p>

          <a
            href={site.qamarero}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block bg-ink px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-paper transition-colors hover:bg-accent"
          >
            {t.reservations.qamareroCta} →
          </a>

          <div className="mt-6 space-y-3">
            <a
              href={waLink(t.reservations.waDefault)}
              target="_blank"
              rel="noreferrer"
              className="block font-semibold text-ink hover:text-accent"
            >
              {t.reservations.whatsappCta}: {site.phone} →
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="block font-semibold text-ink hover:text-accent"
            >
              {t.reservations.instagramCta} →
            </a>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="eyebrow">{t.inquiry.eyebrow}</p>
          <h3 className="mt-4 font-display text-2xl text-ink sm:text-3xl">{t.inquiry.title}</h3>
          <p className="mt-3 text-ink-soft/80">{t.inquiry.lead}</p>
          <div className="mt-8">
            <InquiryForm />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
