type Props = {
  className?: string
  stroke?: string
}

// Motivo náutico minimalista en línea fina: sol, horizonte y velero.
export default function HorizonMark({ className = '', stroke = 'currentColor' }: Props) {
  return (
    <svg
      viewBox="0 0 400 240"
      className={className}
      fill="none"
      stroke={stroke}
      strokeWidth="1"
      aria-hidden="true"
    >
      <circle cx="200" cy="96" r="46" />
      <line x1="20" y1="150" x2="380" y2="150" />
      <path d="M195 60v72l52-14z" />
      <path d="M60 190c22-10 44-10 66 0s44 10 66 0 44-10 66 0 44 10 66 0" />
      <path d="M40 210c22-10 44-10 66 0s44 10 66 0 44-10 66 0 44 10 66 0" opacity="0.5" />
    </svg>
  )
}
