import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchItems } from './api/itemsApi'
import App from './App'
import { ErrorBoundary } from './components/ErrorBoundary'
import { SEARCH_TERM_STORAGE_KEY } from './constants/storage'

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

    render(<App />)

    await waitFor(() => {
      expect(mockedFetchItems).toHaveBeenCalledWith('maybelline', 1)
    })

    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(input.value).toBe('maybelline')
  })

  it('loads all items on mount when localStorage is empty', async () => {
    render(<App />)

    await waitFor(() => {
      expect(mockedFetchItems).toHaveBeenCalledWith('', 1)
    })
  })

  it('trims input, saves value, and triggers search request', async () => {
    render(<App />)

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
    render(<App />)

    await waitFor(() => {
      expect(mockedFetchItems).toHaveBeenCalledTimes(1)
    })

    fireEvent.click(screen.getByRole('button', { name: /search/i }))
    expect(mockedFetchItems).toHaveBeenCalledTimes(1)
  })

  it('shows API error message when request fails', async () => {
    mockedFetchItems.mockRejectedValueOnce(new Error('API failed'))
    render(<App />)

    await waitFor(() => {
      expect(
        screen.getByText('Could not load data. Please try again later.'),
      ).toBeTruthy()
    })
  })

  it('shows loading state while request is pending', async () => {
    let resolveRequest: (value: []) => void = () => {}
    const pendingRequest = new Promise<[]>((
      resolve,
    ) => {
      resolveRequest = resolve
    })
    mockedFetchItems.mockReturnValueOnce(pendingRequest)

    render(<App />)

    await waitFor(() => {
      expect(screen.getByText(/loading/i)).toBeTruthy()
    })

    resolveRequest([])

    await waitFor(() => {
      expect(screen.queryByText(/loading/i)).toBeNull()
    })
  })

  it('shows boundary fallback when trigger error button is clicked', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    render(
      <ErrorBoundary>
        <App />
      </ErrorBoundary>,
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
