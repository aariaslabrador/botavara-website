type Props = {
  className?: string
}

// Escena ilustrada de atardecer sobre el embalse, en CSS/SVG puro.
// Sirve de fondo de la portada mientras se incorporan fotos reales.
export default function SunsetScene({ className = '' }: Props) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #0b2740 0%, #1a4d6d 32%, #e98a4e 62%, #f2a35e 72%, #123a56 72%, #0b2740 100%)',
        }}
      />
      <div
        className="absolute left-1/2 top-[38%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-56 sm:w-56"
        style={{
          background: 'radial-gradient(circle, #fdd9a5 0%, #f2a35e 55%, rgba(242,163,94,0) 75%)',
          boxShadow: '0 0 90px 30px rgba(242,163,94,0.45)',
        }}
      />
      <svg
        className="absolute bottom-0 left-0 w-full opacity-90"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
      >
        <path
          d="M0 90c120 22 240 22 360 6s240-34 360-34 240 26 360 26 240-22 360-8v120H0Z"
          fill="#0f5959"
          opacity="0.55"
        />
        <path
          d="M0 120c150 18 300 18 450 2s270-26 420-26 270 24 420 24 270-18 150-6v86H0Z"
          fill="#071b2e"
        />
      </svg>
      <svg
        className="absolute bottom-16 left-1/2 h-20 w-28 -translate-x-[65%] opacity-95 sm:bottom-20 sm:h-28 sm:w-36"
        viewBox="0 0 100 100"
      >
        <path d="M50 10 L50 70 L18 62 Z" fill="#071b2e" />
        <path d="M50 25 L50 70 L78 64 Z" fill="#0b2740" />
        <path d="M14 78 Q50 92 86 78 L92 84 Q50 100 8 84 Z" fill="#071b2e" />
      </svg>
    </div>
  )
}
