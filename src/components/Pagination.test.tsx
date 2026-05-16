import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Pagination } from './Pagination'

describe('Pagination', () => {
  it('disables previous on the first page and next when there is no next page', () => {
    const onPageChange = vi.fn()

    render(
      <Pagination currentPage={1} hasNextPage={false} onPageChange={onPageChange} />,
    )

    expect(screen.getByRole('button', { name: /previous/i })).toBeDisabled()
    expect(screen.getByRole('button', { name: /next/i })).toBeDisabled()
    expect(screen.getByText('1')).toBeInTheDocument()
  })

  it('requests adjacent pages when controls are clicked', () => {
    const onPageChange = vi.fn()

    render(
      <Pagination currentPage={2} hasNextPage onPageChange={onPageChange} />,
    )

    fireEvent.click(screen.getByRole('button', { name: /previous/i }))
    fireEvent.click(screen.getByRole('button', { name: /next/i }))

    expect(onPageChange).toHaveBeenNthCalledWith(1, 1)
    expect(onPageChange).toHaveBeenNthCalledWith(2, 3)
  })
})
