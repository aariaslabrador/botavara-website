import { type FormEvent, useState } from 'react'
import Reveal from './Reveal'
import { site } from '../data/site'
import { useLanguage } from '../i18n/useLanguage'
import { waLink } from '../lib/whatsapp'

export default function Reservations() {
  const { t } = useLanguage()
  const [form, setForm] = useState({ name: '', people: '2', date: '', time: '', notes: '' })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    window.open(waLink(t.reservations.waMessage(form)), '_blank', 'noreferrer')
  }

  const inputClass =
    'mt-1 w-full border-0 border-b border-line bg-transparent px-0 py-2 text-ink outline-none transition-colors focus:border-accent'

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
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft/70">
                {t.reservations.form.name}
              </label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className={inputClass}
                placeholder={t.reservations.form.namePlaceholder}
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label htmlFor="date" className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft/70">
                  {t.reservations.form.date}
                </label>
                <input
                  id="date"
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="time" className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft/70">
                  {t.reservations.form.time}
                </label>
                <input
                  id="time"
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="people" className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft/70">
                {t.reservations.form.people}
              </label>
              <input
                id="people"
                type="number"
                min={1}
                max={30}
                value={form.people}
                onChange={(e) => setForm((f) => ({ ...f, people: e.target.value }))}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="notes" className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft/70">
                {t.reservations.form.notes}
              </label>
              <textarea
                id="notes"
                rows={2}
                value={form.notes}
                onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                className={inputClass}
                placeholder={t.reservations.form.notesPlaceholder}
              />
            </div>

            <button
              type="submit"
              className="w-full border border-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {t.reservations.form.submit}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
