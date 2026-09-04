import { useEffect, useState } from 'react'
import { site } from '../data/site'
import type { Lang } from '../i18n/types'
import { useLanguage } from '../i18n/useLanguage'
import { waLink } from '../lib/whatsapp'

function LangToggle({ lang, setLang }: { lang: Lang; setLang: (lang: Lang) => void }) {
  return (
    <div className="flex items-center gap-1 text-xs font-semibold tracking-wide">
      {(['es', 'en'] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          className={`px-1.5 py-1 uppercase transition-colors ${
            lang === code ? 'text-accent' : 'text-ink-soft/60 hover:text-ink'
          }`}
          aria-pressed={lang === code}
        >
          {code}
        </button>
      ))}
    </div>
  )
}

export default function Navbar() {
  const { lang, setLang, t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#concepto', label: t.nav.concept },
    { href: '#carta', label: t.nav.menu },
    { href: '#eventos', label: t.nav.events },
    { href: '#ambiente', label: t.nav.ambience },
    { href: '#resenas', label: t.nav.reviews },
    { href: '#info', label: t.nav.info },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'bg-paper/95 shadow-[0_1px_0_0_var(--color-line)] backdrop-blur' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a
          href="#top"
          className={`font-display text-lg tracking-[0.02em] transition-colors ${
            scrolled || open ? 'text-ink' : 'text-paper'
          }`}
        >
          {site.name}
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
                scrolled || open ? 'text-ink-soft hover:text-accent' : 'text-paper/85 hover:text-accent-soft'
              }`}
            >
              {link.label}
            </a>
          ))}
          <span className={scrolled || open ? 'text-ink-soft/40' : 'text-paper/40'}>|</span>
          <div className={scrolled || open ? '' : '[&_button]:text-paper/70 [&_button[aria-pressed=true]]:text-accent-soft'}>
            <LangToggle lang={lang} setLang={setLang} />
          </div>
          <a
            href={waLink(t.reservations.waDefault)}
            target="_blank"
            rel="noreferrer"
            className={`border px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
              scrolled || open
                ? 'border-ink text-ink hover:border-accent hover:text-accent'
                : 'border-paper/70 text-paper hover:border-accent-soft hover:text-accent-soft'
            }`}
          >
            {t.nav.reserveShort}
          </a>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <div className={scrolled || open ? '' : '[&_button]:text-paper/70 [&_button[aria-pressed=true]]:text-accent-soft'}>
            <LangToggle lang={lang} setLang={setLang} />
          </div>
          <button
            type="button"
            className={scrolled || open ? 'text-ink' : 'text-paper'}
            onClick={() => setOpen((v) => !v)}
            aria-label="Menú"
            aria-expanded={open}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="flex flex-col gap-1 border-t border-line bg-paper px-5 pb-6 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-3 text-sm font-semibold uppercase tracking-[0.1em] text-ink-soft hover:text-accent"
            >
              {link.label}
            </a>
          ))}
          <a
            href={waLink(t.reservations.waDefault)}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 border border-ink px-4 py-3 text-center text-sm font-semibold uppercase tracking-[0.1em] text-ink"
          >
            {t.nav.reserveShort}
          </a>
        </div>
      )}
    </header>
  )
}
