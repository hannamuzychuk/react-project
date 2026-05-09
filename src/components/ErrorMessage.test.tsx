import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ErrorMessage } from './ErrorMessage'

describe('ErrorMessage', () => {
  it('renders provided error message', () => {
    render(<ErrorMessage message="Could not load data." />)
    expect(screen.getByText('Could not load data.')).toBeInTheDocument()
  })
})
