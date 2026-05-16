import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchItems } from './api/itemsApi'
import App from './App'
import { ErrorBoundary } from './components/ErrorBoundary'
import { SEARCH_TERM_STORAGE_KEY } from './constants/storage'
import { createDeferredPromise } from './test/testUtils'

vi.mock('./api/itemsApi', () => ({
  fetchItems: vi.fn(),
}))

const mockedFetchItems = vi.mocked(fetchItems)

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
    mockedFetchItems.mockResolvedValue([])
  })

  it('loads initial data using search term from localStorage', async () => {
    localStorage.setItem(SEARCH_TERM_STORAGE_KEY, 'maybelline')

    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(mockedFetchItems).toHaveBeenCalledWith('maybelline', 1)
    })

    const input = screen.getByRole('textbox')
    expect(input).toHaveValue('maybelline')
  })

  it('loads all items on mount when localStorage is empty', async () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(mockedFetchItems).toHaveBeenCalledWith('', 1)
    })
  })

  it('trims input, saves value, and triggers search request', async () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(mockedFetchItems).toHaveBeenCalledWith('', 1)
    })

    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: '  maybelline  ' } })
    fireEvent.click(screen.getByRole('button', { name: /search/i }))

    await waitFor(() => {
      expect(mockedFetchItems).toHaveBeenLastCalledWith('maybelline', 1)
    })
    expect(localStorage.getItem(SEARCH_TERM_STORAGE_KEY)).toBe('maybelline')
  })

  it('does not trigger new request when search text has not changed', async () => {
    localStorage.setItem(SEARCH_TERM_STORAGE_KEY, 'maybelline')
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(mockedFetchItems).toHaveBeenCalledTimes(1)
    })

    fireEvent.click(screen.getByRole('button', { name: /search/i }))
    expect(mockedFetchItems).toHaveBeenCalledTimes(1)
  })

  it('shows API error message when request fails', async () => {
    mockedFetchItems.mockRejectedValueOnce(new Error('API failed'))
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(
        screen.getByText('Could not load data. Please try again later.'),
      ).toBeInTheDocument()
    })
  })

  it('shows loading state while request is pending', async () => {
    const deferredRequest = createDeferredPromise<[]>()
    mockedFetchItems.mockReturnValueOnce(deferredRequest.promise)

    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByRole('status')).toBeInTheDocument()
    })

    deferredRequest.resolve([])

    await waitFor(() => {
      expect(screen.queryByText(/loading/i)).toBeNull()
    })
  })

  it('renders fetched items after successful API response', async () => {
    mockedFetchItems.mockResolvedValueOnce([
      { id: 1, name: 'Lipstick', description: 'Matte finish' },
    ])

    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    expect(await screen.findByText('Lipstick')).toBeInTheDocument()
    expect(screen.getByText('Matte finish')).toBeInTheDocument()
  })

  it('saves empty string and reloads full list when searching whitespace', async () => {
    localStorage.setItem(SEARCH_TERM_STORAGE_KEY, 'maybelline')
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(mockedFetchItems).toHaveBeenCalledWith('maybelline', 1)
    })

    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: '   ' } })
    fireEvent.click(screen.getByRole('button', { name: /search/i }))

    await waitFor(() => {
      expect(mockedFetchItems).toHaveBeenLastCalledWith('', 1)
    })
    expect(localStorage.getItem(SEARCH_TERM_STORAGE_KEY)).toBe('')
  })

  it('overwrites existing localStorage value when a new search is submitted', async () => {
    localStorage.setItem(SEARCH_TERM_STORAGE_KEY, 'old-brand')
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(mockedFetchItems).toHaveBeenCalledWith('old-brand', 1)
    })

    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'nyx' } })
    fireEvent.click(screen.getByRole('button', { name: /search/i }))

    await waitFor(() => {
      expect(mockedFetchItems).toHaveBeenLastCalledWith('nyx', 1)
    })
    expect(localStorage.getItem(SEARCH_TERM_STORAGE_KEY)).toBe('nyx')
  })

  it('navigates to About when About link is clicked', async () => {
    render(
      <MemoryRouter>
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
  })

  it('shows 404 page with return link for unknown routes', () => {
    render(
      <MemoryRouter initialEntries={['/unknown-path']}>
        <App />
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

  it('shows boundary fallback when trigger error button is clicked', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    render(
      <MemoryRouter>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(mockedFetchItems).toHaveBeenCalled()
    })

    fireEvent.click(screen.getByRole('button', { name: /trigger error/i }))

    await waitFor(() => {
      expect(screen.getByText(/something went wrong/i)).toBeInTheDocument()
    })

    errorSpy.mockRestore()
  })
})
