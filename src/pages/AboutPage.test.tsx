import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AboutPage } from './AboutPage'

describe('AboutPage', () => {
  it('shows author info and RS School React course link', () => {
    render(
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: /about/i })).toBeInTheDocument()
    expect(screen.getByText(/author:/i)).toBeInTheDocument()
    expect(screen.getByText(/hanna/i)).toBeInTheDocument()

    const courseLink = screen.getByRole('link', {
      name: /rs school react course/i,
    })
    expect(courseLink).toHaveAttribute('href', 'https://rs.school/react/')
    expect(courseLink).toHaveAttribute('target', '_blank')
    expect(courseLink).toHaveAttribute('rel', 'noreferrer')
  })
})
