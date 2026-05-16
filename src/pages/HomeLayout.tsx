import { useCallback, useEffect, useMemo, useState } from 'react'
import { Outlet, useSearchParams } from 'react-router-dom'
import { fetchItems } from '../api/itemsApi'
import { Header } from '../components/Header'
import { Pagination } from '../components/Pagination'
import { ResultsSection } from '../components/ResultsSection'
import { Search } from '../components/Search'
import {
  DETAILS_QUERY_PARAM,
  PAGE_QUERY_PARAM,
  applyDetailsToSearchParams,
  applyPageToSearchParams,
  clearDetailsFromSearchParams,
  parseDetailsId,
  parsePageParam,
  resetListSearchParams,
} from '../constants/routing'
import { SEARCH_TERM_STORAGE_KEY } from '../constants/storage'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Item } from '../types/items'
import '../App.css'

export function HomeLayout() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [storedSearch, setStoredSearch] = useLocalStorage(
    SEARCH_TERM_STORAGE_KEY,
    '',
  )
  const [searchInput, setSearchInput] = useState(storedSearch)
  const [lastSearch, setLastSearch] = useState(storedSearch)
  const [items, setItems] = useState<Item[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasLoaded, setHasLoaded] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [shouldCrash, setShouldCrash] = useState(false)

  const currentPage = useMemo(
    () => parsePageParam(searchParams.get(PAGE_QUERY_PARAM)),
    [searchParams],
  )

  const selectedItemId = useMemo(
    () => parseDetailsId(searchParams.get(DETAILS_QUERY_PARAM)),
    [searchParams],
  )

  const isDetailsOpen = selectedItemId !== null

  const loadItems = useCallback(async (searchTerm: string, page: number) => {
    setIsLoading(true)
    setErrorMessage(null)

    try {
      const fetchedItems = await fetchItems(searchTerm, page)
      setItems(fetchedItems)
    } catch {
      setItems([])
      setErrorMessage('Could not load data. Please try again later.')
    } finally {
      setIsLoading(false)
      setHasLoaded(true)
    }
  }, [])

  useEffect(() => {
    void loadItems(lastSearch, currentPage)
  }, [currentPage, lastSearch, loadItems])

  const closeDetails = () => {
    if (!isDetailsOpen) {
      return
    }

    setSearchParams(
      (currentParams) => clearDetailsFromSearchParams(currentParams),
      { replace: true },
    )
  }

  const handleMainPanelClick = () => {
    closeDetails()
  }

  const handleItemSelect = (itemId: number) => {
    setSearchParams(
      (currentParams) => applyDetailsToSearchParams(currentParams, itemId),
      { replace: true },
    )
  }

  const handleSearch = () => {
    const trimmedSearch = searchInput.trim()

    if (trimmedSearch === lastSearch) {
      return
    }

    setStoredSearch(trimmedSearch)
    setSearchInput(trimmedSearch)
    setLastSearch(trimmedSearch)
    setSearchParams(
      (currentParams) => resetListSearchParams(currentParams),
      { replace: true },
    )
  }

  const handlePageChange = (page: number) => {
    setSearchParams(
      (currentParams) => {
        const nextParams = applyPageToSearchParams(currentParams, page)
        return clearDetailsFromSearchParams(nextParams)
      },
      { replace: true },
    )
  }

  const triggerBoundaryError = () => {
    setShouldCrash(true)
  }

  const showPagination = hasLoaded && !isLoading && errorMessage === null

  if (shouldCrash) {
    throw new Error('Simulated application crash')
  }

  return (
    <main className="app-shell">
      <Header />
      <div
        className={`home-layout${isDetailsOpen ? ' home-layout--split' : ''}`}
      >
        <div className="home-layout__main" onClick={handleMainPanelClick}>
          <Search
            value={searchInput}
            onInputChange={setSearchInput}
            onSearch={handleSearch}
          />
          <ResultsSection
            isLoading={isLoading}
            errorMessage={errorMessage}
            items={items}
            selectedItemId={selectedItemId}
            onItemSelect={handleItemSelect}
          />
          {showPagination && (
            <Pagination
              currentPage={currentPage}
              hasNextPage={items.length > 0}
              onPageChange={handlePageChange}
            />
          )}
          <button
            type="button"
            className="error-test-button"
            onClick={(event) => {
              event.stopPropagation()
              triggerBoundaryError()
            }}
          >
            Trigger Error
          </button>
        </div>
        <div className="home-layout__details">
          <Outlet />
        </div>
      </div>
    </main>
  )
}
