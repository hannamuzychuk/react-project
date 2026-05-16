import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Card } from './Card'

describe('Card', () => {
  it('renders item name and description', () => {
    render(
      <Card
        item={{
          id: 1,
          name: 'Lipstick',
          description: 'Matte and long-lasting',
          imageUrl: 'https://example.com/lipstick.jpg',
        }}
        isSelected={false}
        onSelect={vi.fn()}
      />,
    )

    expect(screen.getByRole('img', { name: /lipstick/i })).toBeInTheDocument()
    expect(screen.getByText('Lipstick')).toBeInTheDocument()
    expect(screen.getByText('Matte and long-lasting')).toBeInTheDocument()
  })

  it('calls onSelect when clicked', () => {
    const onSelect = vi.fn()

    render(
      <Card
        item={{
          id: 1,
          name: 'Lipstick',
          description: 'Matte and long-lasting',
          imageUrl: 'https://example.com/lipstick.jpg',
        }}
        isSelected={false}
        onSelect={onSelect}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: /lipstick/i }))

    expect(onSelect).toHaveBeenCalledWith(1)
  })

  it('calls onSelect when Enter or Space is pressed', () => {
    const onSelect = vi.fn()

    render(
      <Card
        item={{
          id: 2,
          name: 'Mascara',
          description: 'Waterproof',
          imageUrl: null,
        }}
        isSelected={false}
        onSelect={onSelect}
      />,
    )

    const card = screen.getByRole('button', { name: /mascara/i })

    fireEvent.keyDown(card, { key: 'Enter' })
    fireEvent.keyDown(card, { key: ' ' })

    expect(onSelect).toHaveBeenCalledTimes(2)
    expect(onSelect).toHaveBeenCalledWith(2)
  })
})
