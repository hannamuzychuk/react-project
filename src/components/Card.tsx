import type { KeyboardEvent, MouseEvent } from 'react'
import type { Item } from '../types/items'
import { ProductImage } from './ProductImage'

interface CardProps {
  item: Item
  isSelected: boolean
  onSelect: (itemId: number) => void
}

export function Card({ item, isSelected, onSelect }: CardProps) {
  const handleClick = (event: MouseEvent<HTMLElement>) => {
    event.stopPropagation()
    onSelect(item.id)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      event.stopPropagation()
      onSelect(item.id)
    }
  }

  return (
    <article
      className={`result-row${isSelected ? ' result-row--selected' : ''}`}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <div className="image-cell">
        <ProductImage imageUrl={item.imageUrl} alt={item.name} />
      </div>
      <p className="name-cell">{item.name}</p>
      <p className="description-cell">{item.description}</p>
    </article>
  )
}
