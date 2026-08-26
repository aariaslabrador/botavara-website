import { type FormEvent, useState } from 'react'
import { site } from '../data/content'
import { waLink } from '../lib/whatsapp'

export default function Reservations() {
  const [form, setForm] = useState({ name: '', people: '2', date: '', time: '', notes: '' })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const message = [
      `¡Hola! Soy ${form.name || '—'} y me gustaría reservar mesa en Botavara.`,
      `Personas: ${form.people}`,
      form.date && `Fecha: ${form.date}`,
      form.time && `Hora: ${form.time}`,
      form.notes && `Notas: ${form.notes}`,
    ]
      .filter(Boolean)
      .join('\n')

    window.open(waLink(message), '_blank', 'noreferrer')
  }

  return (
    <section id="reservas" className="bg-sand-50 py-20 sm:py-28">
      <div className="mx-auto grid max-w-5xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-teal-600">
            Reservas
          </p>
          <h2 className="mt-3 font-display text-4xl text-navy-900 sm:text-5xl">
            Guárdanos tu mesa
          </h2>
          <p className="mt-4 max-w-md text-navy-800/75">
            Completa el formulario y te llevamos directamente a WhatsApp con los datos
            listos para confirmar, o escríbenos por teléfono.
          </p>

          <div className="mt-8 space-y-3 text-navy-900">
            <a
              href={waLink('¡Hola! Me gustaría reservar una mesa en Botavara.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-teal-600 hover:text-sun-500"
            >
              WhatsApp: {site.phone} →
            </a>
            <br />
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-teal-600 hover:text-sun-500"
            >
              Síguenos en Instagram →
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-navy-900/10 bg-white/70 p-6 shadow-sm sm:p-8"
        >
          <div>
            <label htmlFor="name" className="text-sm font-medium text-navy-900">
              Nombre
            </label>
            <input
              id="name"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-navy-900/15 bg-white px-3 py-2 outline-none focus:border-sun-500"
              placeholder="Tu nombre"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="date" className="text-sm font-medium text-navy-900">
                Fecha
              </label>
              <input
                id="date"
                type="date"
                value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-navy-900/15 bg-white px-3 py-2 outline-none focus:border-sun-500"
              />
            </div>
            <div>
              <label htmlFor="time" className="text-sm font-medium text-navy-900">
                Hora
              </label>
              <input
                id="time"
                type="time"
                value={form.time}
                onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-navy-900/15 bg-white px-3 py-2 outline-none focus:border-sun-500"
              />
            </div>
          </div>

          <div>
            <label htmlFor="people" className="text-sm font-medium text-navy-900">
              Nº de personas
            </label>
            <input
              id="people"
              type="number"
              min={1}
              max={30}
              value={form.people}
              onChange={(e) => setForm((f) => ({ ...f, people: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-navy-900/15 bg-white px-3 py-2 outline-none focus:border-sun-500"
            />
          </div>

          <div>
            <label htmlFor="notes" className="text-sm font-medium text-navy-900">
              Notas (opcional)
            </label>
            <textarea
              id="notes"
              rows={3}
              value={form.notes}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-navy-900/15 bg-white px-3 py-2 outline-none focus:border-sun-500"
              placeholder="Alergias, celebraciones, mesa junto al agua…"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-sun-500 px-6 py-3 font-semibold text-navy-950 transition-colors hover:bg-sun-400"
          >
            Continuar por WhatsApp
          </button>
        </form>
      </div>
    </section>
  )
}
