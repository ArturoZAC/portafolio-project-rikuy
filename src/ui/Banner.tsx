import { type ReactNode } from 'react'
import { Container } from './Container'

interface BannerProps {
  children: ReactNode
  backgroundImage?: string
  backgroundColor?: string
  overlay?: boolean
  overlayColor?: string
  className?: string
  useContainer?: boolean
}

export function Banner({
  children,
  backgroundImage,
  backgroundColor = 'bg-black',
  overlay = true,
  overlayColor = 'bg-black/60',
  className = '',
  useContainer = true,
}: BannerProps) {
  const style = backgroundImage
    ? {
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : {}

  const content = useContainer ? <Container>{children}</Container> : children

  return (
    <section className={`relative ${backgroundColor} ${className}`} style={style}>
      {overlay && <div className={`absolute inset-0 ${overlayColor}`} />}
      <div className="relative z-10">{content}</div>
    </section>
  )
}
