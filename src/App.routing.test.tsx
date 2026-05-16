import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { fetchItemById, fetchItems } from './api/itemsApi'
import { createMockItem } from './test/fixtures'
import { renderAppAt } from './test/appTestUtils'

vi.mock('./api/itemsApi', () => ({
  fetchItems: vi.fn(),
  fetchItemById: vi.fn(),
}))

const mockedFetchItems = vi.mocked(fetchItems)
const mockedFetchItemById = vi.mocked(fetchItemById)

describe('App routing', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockedFetchItems.mockResolvedValue([createMockItem()])
    mockedFetchItemById.mockResolvedValue(createMockItem())
  })

  it('navigates between home and about using header links', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(mockedFetchItems).toHaveBeenCalled()
    })

    fireEvent.click(screen.getByRole('link', { name: /^about$/i }))

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /^about$/i })).toBeInTheDocument()
    })

    fireEvent.click(screen.getByRole('link', { name: /^home$/i }))

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /^results$/i })).toBeInTheDocument()
    })
  })

  it('renders home route with an empty outlet when details query is missing', async () => {
    renderAppAt('/')

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /^results$/i })).toBeInTheDocument()
    })

    expect(
      screen.queryByRole('heading', { name: /^item details$/i }),
    ).toBeNull()
    expect(mockedFetchItemById).not.toHaveBeenCalled()
  })

  it('renders item details in the outlet for a deep link with page and details query', async () => {
    const router = renderAppAt('/?page=2&details=1')

    await waitFor(() => {
      expect(mockedFetchItems).toHaveBeenCalledWith('', 2)
      expect(mockedFetchItemById).toHaveBeenCalledWith(1)
    })

    expect(router.state.location.search).toContain('page=2')
    expect(router.state.location.search).toContain('details=1')
    expect(
      screen.getByRole('heading', { name: /^item details$/i }),
    ).toBeInTheDocument()
  })

  it('navigates from 404 page back to home via return link', async () => {
    render(
      <MemoryRouter initialEntries={['/missing-route']}>
        <App />
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', { name: /page not found/i }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: /back to product search/i }))

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /^results$/i })).toBeInTheDocument()
    })
  })
})
