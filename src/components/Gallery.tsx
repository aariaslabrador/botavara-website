import { gallery, site } from '../data/content'

const gradients = [
  'from-sun-500 via-sun-400 to-navy-800',
  'from-navy-700 via-teal-600 to-sun-500',
  'from-navy-900 via-navy-700 to-sun-400',
  'from-teal-600 via-navy-800 to-navy-950',
]

export default function Gallery() {
  return (
    <section id="ambiente" className="bg-sand-50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-teal-600">
            Ambiente
          </p>
          <h2 className="mt-3 font-display text-4xl text-navy-900 sm:text-5xl">
            El lugar donde se pone el sol
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-navy-800/70">
            Vista previa del ambiente. Próximamente, fotografías reales de la terraza en{' '}
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-teal-600 underline decoration-sun-500 underline-offset-4"
            >
              nuestro Instagram
            </a>
            .
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((item, i) => (
            <div
              key={item.title}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${gradients[i % gradients.length]} transition-transform duration-500 group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-navy-950/25" />
              <div className="relative flex h-full flex-col justify-end p-5 text-sand-50">
                <h3 className="font-display text-lg">{item.title}</h3>
                <p className="mt-1 text-sm text-sand-100/85">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
