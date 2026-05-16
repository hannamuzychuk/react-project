import { useCallback, useEffect, useState } from 'react'
import { fetchItems } from '../api/itemsApi'
import { Header } from '../components/Header'
import { ResultsSection } from '../components/ResultsSection'
import { Search } from '../components/Search'
import { SEARCH_TERM_STORAGE_KEY } from '../constants/storage'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Item } from '../types/items'
import '../App.css'

export function HomePage() {
  const [storedSearch, setStoredSearch] = useLocalStorage(
    SEARCH_TERM_STORAGE_KEY,
    '',
  )
  const [searchInput, setSearchInput] = useState(storedSearch)
  const [lastSearch, setLastSearch] = useState(storedSearch)
  const [items, setItems] = useState<Item[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [shouldCrash, setShouldCrash] = useState(false)

  const loadItems = useCallback(async (searchTerm: string) => {
    setIsLoading(true)
    setErrorMessage(null)

    try {
      const fetchedItems = await fetchItems(searchTerm, 1)
      setItems(fetchedItems)
    } catch {
      setItems([])
      setErrorMessage('Could not load data. Please try again later.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial API load on mount
    void loadItems(storedSearch)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount
  }, [])

  const handleSearch = () => {
    const trimmedSearch = searchInput.trim()

    if (trimmedSearch === lastSearch) {
      return
    }

    setStoredSearch(trimmedSearch)
    setSearchInput(trimmedSearch)
    setLastSearch(trimmedSearch)
    void loadItems(trimmedSearch)
  }

  const triggerBoundaryError = () => {
    setShouldCrash(true)
  }

  if (shouldCrash) {
    throw new Error('Simulated application crash')
  }

  return (
    <main className="app-shell">
      <Header />
      <Search
        value={searchInput}
        onInputChange={setSearchInput}
        onSearch={handleSearch}
      />
      <ResultsSection
        isLoading={isLoading}
        errorMessage={errorMessage}
        items={items}
      />
      <button
        type="button"
        className="error-test-button"
        onClick={triggerBoundaryError}
      >
        Trigger Error
      </button>
    </main>
  )
}
