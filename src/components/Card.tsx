import { Component } from 'react'
import type { Item } from '../types/items'

interface CardProps {
  item: Item
}

export class Card extends Component<CardProps> {
  render() {
    const { item } = this.props

    return (
      <article className="result-row">
        <p className="name-cell">{item.name}</p>
        <p className="description-cell">{item.description}</p>
      </article>
    )
  }
}
