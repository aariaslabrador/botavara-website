import { menu } from '../data/content'

export default function Menu() {
  return (
    <section id="carta" className="bg-navy-950 py-20 text-sand-50 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sun-400">
            La carta
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Sabores frente al agua</h2>
          <p className="mx-auto mt-3 max-w-xl text-sand-100/70">
            Selección orientativa. La carta completa y de temporada está disponible en sala.
          </p>
        </div>

        <div className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2">
          {menu.map((section) => (
            <div key={section.category}>
              <h3 className="font-display text-2xl text-sun-400">{section.category}</h3>
              <ul className="mt-5 space-y-4">
                {section.items.map((item) => (
                  <li key={item.name} className="flex items-baseline justify-between gap-4">
                    <span className="text-sand-100/90">{item.name}</span>
                    <span className="flex-1 border-b border-dotted border-sand-100/20 translate-y-[-3px]" />
                    <span className="font-semibold text-sand-50">{item.price}&nbsp;€</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
