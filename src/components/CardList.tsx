import type { Item } from '../types/items'
import { Card } from './Card'

interface CardListProps {
  items: Item[]
  selectedItemId: number | null
  onItemSelect: (itemId: number) => void
}

export function CardList({ items, selectedItemId, onItemSelect }: CardListProps) {
  if (items.length === 0) {
    return <p className="empty-state">No matching items found.</p>
  }

  return (
    <div className="results-list">
      <div className="results-header">
        <p className="image-cell">Image</p>
        <p className="name-cell">Item Name</p>
        <p className="description-cell">Item Description</p>
      </div>
      {items.map((item) => (
        <Card
          key={item.id}
          item={item}
          isSelected={selectedItemId === item.id}
          onSelect={onItemSelect}
        />
      ))}
    </div>
  )
}
