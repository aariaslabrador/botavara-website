import { useEffect, useState } from 'react'
import { navLinks, site } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'bg-navy-950/95 shadow-lg backdrop-blur' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="font-display text-xl tracking-wide text-sand-50 sm:text-2xl">
          {site.name}
          <span className="ml-2 hidden text-xs font-sans font-medium uppercase tracking-[0.2em] text-sun-400 sm:inline">
            {site.tagline}
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-sand-100/90 transition-colors hover:text-sun-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservas"
            className="rounded-full bg-sun-500 px-5 py-2 text-sm font-semibold text-navy-950 transition-colors hover:bg-sun-400"
          >
            Reservar
          </a>
        </div>

        <button
          type="button"
          className="text-sand-50 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menú"
          aria-expanded={open}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-1 bg-navy-950 px-5 pb-6 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-sand-100 hover:bg-navy-900"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservas"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-sun-500 px-4 py-3 text-center font-semibold text-navy-950"
          >
            Reservar
          </a>
        </div>
      )}
    </header>
  )
}
