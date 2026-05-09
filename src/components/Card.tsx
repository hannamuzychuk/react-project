import { Component } from 'react'
import type { Item } from '../types/items'

interface CardProps {
  item: Item
}

export class Card extends Component<CardProps> {
  render() {
    const { item } = this.props

    return (
      <article className="result-card">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
      </article>
    )
  }
}
