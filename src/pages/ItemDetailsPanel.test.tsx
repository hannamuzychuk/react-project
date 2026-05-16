import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchItemById } from '../api/itemsApi'
import { ItemDetailsPanel } from './ItemDetailsPanel'

vi.mock('../api/itemsApi', () => ({
  fetchItemById: vi.fn(),
}))

const mockedFetchItemById = vi.mocked(fetchItemById)

describe('ItemDetailsPanel', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders nothing when details query param is missing', () => {
    const { container } = render(
      <MemoryRouter>
        <ItemDetailsPanel />
      </MemoryRouter>,
    )

    expect(container).toBeEmptyDOMElement()
  })

  it('shows loading state and item details when details id is present', async () => {
    mockedFetchItemById.mockResolvedValueOnce({
      id: 1,
      name: 'Lipstick',
      description: 'Matte finish',
      imageUrl: 'https://example.com/lipstick.jpg',
    })

    render(
      <MemoryRouter initialEntries={['/?details=1']}>
        <ItemDetailsPanel />
      </MemoryRouter>,
    )

    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: /lipstick/i })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /lipstick/i })).toBeInTheDocument()
    expect(screen.getByText('Matte finish')).toBeInTheDocument()
    expect(mockedFetchItemById).toHaveBeenCalledWith(1)
  })

  it('shows error message when item details request fails', async () => {
    mockedFetchItemById.mockRejectedValueOnce(new Error('API failed'))

    render(
      <MemoryRouter initialEntries={['/?details=1']}>
        <ItemDetailsPanel />
      </MemoryRouter>,
    )

    expect(
      await screen.findByText(/could not load item details/i),
    ).toBeInTheDocument()
  })

  it('removes details query param when close button is clicked', async () => {
    mockedFetchItemById.mockResolvedValueOnce({
      id: 1,
      name: 'Lipstick',
      description: 'Matte finish',
      imageUrl: 'https://example.com/lipstick.jpg',
    })

    render(
      <MemoryRouter initialEntries={['/?page=2&details=1']}>
        <ItemDetailsPanel />
      </MemoryRouter>,
    )

    await screen.findByRole('heading', { name: /lipstick/i })
    screen.getByRole('button', { name: /close details panel/i }).click()

    await waitFor(() => {
      expect(screen.queryByRole('heading', { name: /item details/i })).toBeNull()
    })
  })
})
