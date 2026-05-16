import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { NotFoundPage } from './NotFoundPage'

describe('NotFoundPage', () => {
  it('shows a clear not-found message and link back to home', () => {
    render(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', { name: /page not found/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/does not exist or may have been moved/i),
    ).toBeInTheDocument()

    const homeLink = screen.getByRole('link', {
      name: /back to product search/i,
    })
    expect(homeLink).toHaveAttribute('href', '/')
  })
})
