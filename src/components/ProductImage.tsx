import { useState } from 'react'

interface ProductImageProps {
  imageUrl: string | null
  alt: string
  className?: string
  variant?: 'thumb' | 'detail'
}

export function ProductImage({
  imageUrl,
  alt,
  className = '',
  variant = 'thumb',
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false)

  if (!imageUrl || hasError) {
    return (
      <div
        className={`product-image product-image--placeholder product-image--${variant} ${className}`.trim()}
        aria-hidden="true"
      >
        <span>No image</span>
      </div>
    )
  }

  return (
    <img
      className={`product-image product-image--${variant} ${className}`.trim()}
      src={imageUrl}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
    />
  )
}
