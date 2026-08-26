type Props = {
  fill?: string
  className?: string
  flip?: boolean
}

export default function WaveDivider({ fill = '#fbf7ef', className = '', flip = false }: Props) {
  return (
    <svg
      viewBox="0 0 1440 90"
      className={`block w-full ${flip ? 'rotate-180' : ''} ${className}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 40c120 20 240 20 360 8s240-32 360-32 240 24 360 24 240-20 360-8v58H0Z"
        fill={fill}
      />
    </svg>
  )
}
