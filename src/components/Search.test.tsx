import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Search } from './Search'

describe('Search', () => {
  it('renders search input and search button', () => {
    render(<Search value="" onInputChange={vi.fn()} onSearch={vi.fn()} />)

    expect(screen.getByRole('textbox')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument()
  })

  it('calls onInputChange when user types', () => {
    const onInputChange = vi.fn()

    render(<Search value="" onInputChange={onInputChange} onSearch={vi.fn()} />)

    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'maybelline' } })

    expect(onInputChange).toHaveBeenCalledTimes(1)
    expect(onInputChange).toHaveBeenCalledWith('maybelline')
  })

  it('calls onSearch when search button is clicked', () => {
    const onSearch = vi.fn()

    render(<Search value="brand" onInputChange={vi.fn()} onSearch={onSearch} />)

    fireEvent.click(screen.getByRole('button', { name: /search/i }))

    expect(onSearch).toHaveBeenCalledTimes(1)
  })
})
