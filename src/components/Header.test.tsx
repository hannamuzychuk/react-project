import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { Header } from './Header'

describe('Header', () => {
  function renderHeader(initialPath = '/') {
    render(
      <MemoryRouter initialEntries={[initialPath]}>
        <Header />
      </MemoryRouter>,
    )
  }

  it('renders title and helper description', () => {
    renderHeader()
    expect(screen.getByText(/beauty product finder/i)).toBeInTheDocument()
    expect(screen.getByText(/search the first page/i)).toBeInTheDocument()
  })

  it('renders navigation link to About', () => {
    renderHeader()
    const aboutLink = screen.getByRole('link', { name: /^about$/i })
    expect(aboutLink).toHaveAttribute('href', '/about')
  })

  it('renders navigation link to Home', () => {
    renderHeader('/about')
    const homeLink = screen.getByRole('link', { name: /^home$/i })
    expect(homeLink).toHaveAttribute('href', '/')
  })
})
