import SunsetScene from './SunsetScene'
import WaveDivider from './WaveDivider'
import { site } from '../data/content'
import { waLink } from '../lib/whatsapp'

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[92vh] flex-col justify-end overflow-hidden">
      <SunsetScene />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pt-28 text-center sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sun-400">
          {site.tagline}
        </p>
        <h1 className="mt-4 font-display text-5xl leading-[1.05] text-sand-50 sm:text-7xl">
          {site.fullName}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-balance text-lg text-sand-100/90">
          {site.claim}. Cocina mediterránea, brasa y cócteles frente al agua, en el
          Embalse de la Breña II.
        </p>

        <div className="mx-auto mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href={waLink('¡Hola! Me gustaría reservar una mesa en Botavara.')}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-sun-500 px-7 py-3 font-semibold text-navy-950 transition-transform hover:-translate-y-0.5 hover:bg-sun-400"
          >
            Reservar por WhatsApp
          </a>
          <a
            href="#carta"
            className="rounded-full border border-sand-100/40 px-7 py-3 font-semibold text-sand-50 transition-colors hover:border-sun-400 hover:text-sun-400"
          >
            Ver la carta
          </a>
        </div>
      </div>

      <div className="relative z-10">
        <WaveDivider />
      </div>
    </section>
  )
}
