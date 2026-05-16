import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { CardList } from './CardList'

describe('CardList', () => {
  it('renders empty state when items array is empty', () => {
    render(
      <CardList items={[]} selectedItemId={null} onItemSelect={vi.fn()} />,
    )

    expect(screen.getByText(/no matching items found/i)).toBeInTheDocument()
  })

  it('renders header and all items when data is provided', () => {
    render(
      <CardList
        items={[
          {
            id: 1,
            name: 'Lipstick',
            description: 'Red matte lipstick',
            imageUrl: null,
          },
          {
            id: 2,
            name: 'Mascara',
            description: 'Waterproof mascara',
            imageUrl: null,
          },
        ]}
        selectedItemId={1}
        onItemSelect={vi.fn()}
      />,
    )

    expect(screen.getByText('Item Name')).toBeInTheDocument()
    expect(screen.getByText('Item Description')).toBeInTheDocument()
    expect(screen.getByText('Lipstick')).toBeInTheDocument()
    expect(screen.getByText('Mascara')).toBeInTheDocument()
  })
})
