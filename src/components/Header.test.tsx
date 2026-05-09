import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Header } from './Header'

describe('Header', () => {
  it('renders title and helper description', () => {
    render(<Header />)
    expect(screen.getByText(/beauty product finder/i)).toBeInTheDocument()
    expect(screen.getByText(/search the first page/i)).toBeInTheDocument()
  })
})
