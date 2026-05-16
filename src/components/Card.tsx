import type { Item } from '../types/items'

interface CardProps {
  item: Item
}

export function Card({ item }: CardProps) {
  return (
    <article className="result-row">
      <p className="name-cell">{item.name}</p>
      <p className="description-cell">{item.description}</p>
    </article>
  )
}
