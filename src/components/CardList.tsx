import { Component } from 'react'
import type { Item } from '../types/items'
import { Card } from './Card'

interface CardListProps {
  items: Item[]
}

export class CardList extends Component<CardListProps> {
  render() {
    const { items } = this.props

    if (items.length === 0) {
      return <p className="empty-state">No matching items found.</p>
    }

    return (
      <div className="results-list">
        <div className="results-header">
          <p className="name-cell">Item Name</p>
          <p className="description-cell">Item Description</p>
        </div>
        {items.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    )
  }
}
