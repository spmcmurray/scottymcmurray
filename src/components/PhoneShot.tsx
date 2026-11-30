import Link from 'next/link'

export default function PhoneShot({
  src,
  alt,
  className,
  href,
  width,
  height,
  priority = false,
  loading = 'lazy',
}: {
  src: string
  alt: string
  className?: string
  href: string
  width: number
  height: number
  priority?: boolean
  loading?: 'eager' | 'lazy'
}) {
  return (
    <Link href={href} className={className ? `phone ${className}` : 'phone'}>
      <span className="island" aria-hidden="true" />
      <span className="scr">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          fetchPriority={priority ? 'high' : undefined}
          loading={priority ? 'eager' : loading}
        />
      </span>
    </Link>
  )
}
