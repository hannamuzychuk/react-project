import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LoadingIndicator } from './LoadingIndicator'

describe('LoadingIndicator', () => {
  it('renders loading text', () => {
    render(<LoadingIndicator />)
    expect(screen.getByText(/loading/i)).toBeInTheDocument()
  })
})
