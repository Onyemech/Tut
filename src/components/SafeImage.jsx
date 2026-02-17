import { useState } from 'react'

const FALLBACK = '/placeholder.svg'

export default function SafeImage({
  src,
  alt,
  className,
  width,
  height,
  sizes = '(min-width: 768px) 50vw, 100vw',
}) {
  const [imgSrc, setImgSrc] = useState(src)
  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      width={width}
      height={height}
      sizes={sizes}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => {
        if (imgSrc !== FALLBACK) setImgSrc(FALLBACK)
      }}
    />
  )
}

