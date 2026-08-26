import { concept } from '../data/content'

const pillars = [
  { title: 'Producto fresco', text: 'Selección diaria de mercado, pescado y carnes de brasa.' },
  { title: 'Vistas al embalse', text: 'Terraza abierta con el agua como protagonista.' },
  { title: 'Sobremesa larga', text: 'Música suave y cócteles hasta que se apague el sol.' },
]

export default function Concept() {
  return (
    <section id="concepto" className="bg-sand-50 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-teal-600">
          Nuestro concepto
        </p>
        <h2 className="mt-3 font-display text-4xl text-navy-900 sm:text-5xl">
          {concept.title}
        </h2>
        <div className="mx-auto mt-6 max-w-2xl space-y-4 text-lg text-navy-800/80">
          {concept.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-14 grid gap-8 text-left sm:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="rounded-2xl border border-navy-900/10 bg-white/60 p-6">
              <h3 className="font-display text-xl text-navy-900">{pillar.title}</h3>
              <p className="mt-2 text-sm text-navy-800/70">{pillar.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
