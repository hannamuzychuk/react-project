import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Card } from './Card'

describe('Card', () => {
  it('renders item name and description', () => {
    render(
      <Card
        item={{
          id: 1,
          name: 'Lipstick',
          description: 'Matte and long-lasting',
        }}
      />,
    )

    expect(screen.getByText('Lipstick')).toBeInTheDocument()
    expect(screen.getByText('Matte and long-lasting')).toBeInTheDocument()
  })
})
