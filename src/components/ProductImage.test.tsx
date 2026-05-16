import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ProductImage } from './ProductImage'

describe('ProductImage', () => {
  it('renders product image when url is provided', () => {
    render(
      <ProductImage
        imageUrl="https://example.com/product.jpg"
        alt="Lipstick"
      />,
    )

    const image = screen.getByRole('img', { name: /lipstick/i })
    expect(image).toHaveAttribute('src', 'https://example.com/product.jpg')
  })

  it('shows placeholder when image fails to load', () => {
    render(
      <ProductImage
        imageUrl="https://example.com/broken.jpg"
        alt="Lipstick"
      />,
    )

    fireEvent.error(screen.getByRole('img', { name: /lipstick/i }))

    expect(screen.getByText(/no image/i)).toBeInTheDocument()
  })

  it('shows placeholder when url is missing', () => {
    render(<ProductImage imageUrl={null} alt="Lipstick" />)

    expect(screen.getByText(/no image/i)).toBeInTheDocument()
    expect(screen.queryByRole('img')).toBeNull()
  })
})
