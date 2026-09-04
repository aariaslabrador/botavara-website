import { useLanguage } from '../i18n/useLanguage'
import { waLink } from '../lib/whatsapp'

export default function WhatsAppFab() {
  const { t } = useLanguage()

  return (
    <a
      href={waLink(t.reservations.waDefault)}
      target="_blank"
      rel="noreferrer"
      aria-label={t.reservations.whatsappCta}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:shadow-xl"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.39 1.26 4.82L2 22l5.4-1.42a9.9 9.9 0 0 0 4.64 1.18h.01c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.16c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.8-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.58-.36.78-.36h.55c.18 0 .42-.03.64.5.24.58.82 2 .89 2.15.07.15.11.32.02.5-.09.19-.14.31-.27.47-.14.16-.29.36-.42.48-.14.14-.28.29-.12.56.16.28.71 1.18 1.53 1.92 1.05.95 1.94 1.25 2.21 1.39.27.14.43.12.59-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.6-.13.24.09 1.55.73 1.82.86.27.13.44.19.51.3.07.11.07.63-.17 1.3Z" />
      </svg>
    </a>
  )
}
