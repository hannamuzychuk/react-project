import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { fetchItemById } from '../api/itemsApi'
import { LoadingIndicator } from '../components/LoadingIndicator'
import { ProductImage } from '../components/ProductImage'
import {
  DETAILS_QUERY_PARAM,
  clearDetailsFromSearchParams,
  parseDetailsId,
} from '../constants/routing'
import type { Item } from '../types/items'

export function ItemDetailsPanel() {
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedItemId = parseDetailsId(searchParams.get(DETAILS_QUERY_PARAM))
  const [item, setItem] = useState<Item | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const closeDetails = () => {
    setSearchParams(
      (currentParams) => clearDetailsFromSearchParams(currentParams),
      { replace: true },
    )
  }

  useEffect(() => {
    if (selectedItemId === null) {
      setItem(null)
      setErrorMessage(null)
      setIsLoading(false)
      return
    }

    let isCancelled = false

    const loadItemDetails = async () => {
      setIsLoading(true)
      setErrorMessage(null)
      setItem(null)

      try {
        const fetchedItem = await fetchItemById(selectedItemId)

        if (!isCancelled) {
          setItem(fetchedItem)
        }
      } catch {
        if (!isCancelled) {
          setErrorMessage('Could not load item details. Please try again later.')
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false)
        }
      }
    }

    void loadItemDetails()

    return () => {
      isCancelled = true
    }
  }, [selectedItemId])

  if (selectedItemId === null) {
    return null
  }

  return (
    <aside className="item-details-panel" aria-label="Item details">
      <div className="item-details-panel__header">
        <h2>Item details</h2>
        <button
          type="button"
          className="item-details-panel__close"
          aria-label="Close details panel"
          onClick={closeDetails}
        >
          Close
        </button>
      </div>
      {isLoading && <LoadingIndicator />}
      {!isLoading && errorMessage && (
        <p className="error-state">{errorMessage}</p>
      )}
      {!isLoading && !errorMessage && item && (
        <div className="item-details-panel__content">
          <ProductImage
            imageUrl={item.imageUrl}
            alt={item.name}
            variant="detail"
          />
          <h3>{item.name}</h3>
          <p>{item.description}</p>
        </div>
      )}
    </aside>
  )
}
