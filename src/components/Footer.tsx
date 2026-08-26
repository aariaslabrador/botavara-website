import { site } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-navy-950 py-10 text-sand-100/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-center sm:flex-row sm:justify-between sm:px-8 sm:text-left">
        <p className="font-display text-lg text-sand-50">{site.fullName}</p>
        <div className="flex gap-6 text-sm">
          <a href={site.instagram} target="_blank" rel="noreferrer" className="hover:text-sun-400">
            Instagram
          </a>
          <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-sun-400">
            {site.phone}
          </a>
        </div>
        <p className="text-xs">© {new Date().getFullYear()} {site.fullName}. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
