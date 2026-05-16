import type { Item } from '../types/items'
import { CardList } from './CardList'
import { ErrorMessage } from './ErrorMessage'
import { LoadingIndicator } from './LoadingIndicator'

interface ResultsSectionProps {
  isLoading: boolean
  errorMessage: string | null
  items: Item[]
  selectedItemId: number | null
  onItemSelect: (itemId: number) => void
}

export function ResultsSection({
  isLoading,
  errorMessage,
  items,
  selectedItemId,
  onItemSelect,
}: ResultsSectionProps) {
  return (
    <section className="results-section">
      <h2>Results</h2>
      {isLoading && <LoadingIndicator />}
      {!isLoading && errorMessage && <ErrorMessage message={errorMessage} />}
      {!isLoading && !errorMessage && (
        <CardList
          items={items}
          selectedItemId={selectedItemId}
          onItemSelect={onItemSelect}
        />
      )}
    </section>
  )
}
