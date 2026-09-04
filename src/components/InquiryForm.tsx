import { type FormEvent, useState } from 'react'
import { site } from '../data/site'
import { useLanguage } from '../i18n/useLanguage'

type Status = 'idle' | 'sending' | 'success' | 'error'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  reason: 'event' as 'event' | 'group' | 'general' | 'other',
  people: '',
  date: '',
  message: '',
}

const inputClass =
  'mt-1 w-full border-0 border-b border-line bg-transparent px-0 py-2 text-ink outline-none transition-colors focus:border-accent'

export default function InquiryForm() {
  const { t } = useLanguage()
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState<Status>('idle')
  const reasonLabel = t.inquiry.form.reasonOptions[form.reason]

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Botavara — ${reasonLabel}: ${form.name}`,
          Nombre: form.name,
          Email: form.email,
          Telefono: form.phone || '—',
          Motivo: reasonLabel,
          Personas: form.people || '—',
          Fecha: form.date || '—',
          Mensaje: form.message,
        }),
      })
      if (!res.ok) throw new Error('request failed')
      setStatus('success')
      setForm(initialForm)
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return <p className="text-ink-soft">{t.inquiry.form.success}</p>
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="inq-name" className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft/70">
            {t.inquiry.form.name}
          </label>
          <input
            id="inq-name"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className={inputClass}
            placeholder={t.inquiry.form.namePlaceholder}
          />
        </div>
        <div>
          <label htmlFor="inq-email" className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft/70">
            {t.inquiry.form.email}
          </label>
          <input
            id="inq-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className={inputClass}
            placeholder={t.inquiry.form.emailPlaceholder}
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="inq-phone" className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft/70">
            {t.inquiry.form.phone}
          </label>
          <input
            id="inq-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            className={inputClass}
            placeholder={t.inquiry.form.phonePlaceholder}
          />
        </div>
        <div>
          <label htmlFor="inq-reason" className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft/70">
            {t.inquiry.form.reason}
          </label>
          <select
            id="inq-reason"
            value={form.reason}
            onChange={(e) => setForm((f) => ({ ...f, reason: e.target.value as typeof f.reason }))}
            className={`${inputClass} bg-paper`}
          >
            {(Object.keys(t.inquiry.form.reasonOptions) as Array<keyof typeof t.inquiry.form.reasonOptions>).map(
              (key) => (
                <option key={key} value={key}>
                  {t.inquiry.form.reasonOptions[key]}
                </option>
              ),
            )}
          </select>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="inq-people" className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft/70">
            {t.inquiry.form.people}
          </label>
          <input
            id="inq-people"
            value={form.people}
            onChange={(e) => setForm((f) => ({ ...f, people: e.target.value }))}
            className={inputClass}
            placeholder={t.inquiry.form.peoplePlaceholder}
          />
        </div>
        <div>
          <label htmlFor="inq-date" className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft/70">
            {t.inquiry.form.date}
          </label>
          <input
            id="inq-date"
            type="date"
            value={form.date}
            onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="inq-message" className="text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft/70">
          {t.inquiry.form.message}
        </label>
        <textarea
          id="inq-message"
          required
          rows={3}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          className={inputClass}
          placeholder={t.inquiry.form.messagePlaceholder}
        />
      </div>

      {status === 'error' && <p className="text-sm text-accent">{t.inquiry.form.error}</p>}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full border border-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:border-accent hover:text-accent disabled:opacity-50"
      >
        {status === 'sending' ? t.inquiry.form.sending : t.inquiry.form.submit}
      </button>
    </form>
  )
}
