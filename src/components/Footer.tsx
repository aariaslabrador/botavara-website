import { site } from '../data/site'
import { useLanguage } from '../i18n/useLanguage'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-line bg-paper py-10 text-ink-soft">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-center sm:flex-row sm:justify-between sm:px-8 sm:text-left">
        <p className="font-display text-lg text-ink">{site.fullName}</p>
        <div className="flex gap-6 text-sm">
          <a href={site.instagram} target="_blank" rel="noreferrer" className="hover:text-accent">
            Instagram
          </a>
          <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-accent">
            {site.phone}
          </a>
        </div>
        <p className="text-xs">
          © {new Date().getFullYear()} {site.fullName}. {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}
