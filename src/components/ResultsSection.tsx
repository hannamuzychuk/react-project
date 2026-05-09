import { Component } from 'react'
import type { Item } from '../types/items'
import { CardList } from './CardList'
import { ErrorMessage } from './ErrorMessage'
import { LoadingIndicator } from './LoadingIndicator'

interface ResultsSectionProps {
  isLoading: boolean
  errorMessage: string | null
  items: Item[]
}

export class ResultsSection extends Component<ResultsSectionProps> {
  render() {
    const { isLoading, errorMessage, items } = this.props

    return (
      <section className="results-section">
        <h2>Results</h2>
        {isLoading && <LoadingIndicator />}
        {!isLoading && errorMessage && <ErrorMessage message={errorMessage} />}
        {!isLoading && !errorMessage && <CardList items={items} />}
      </section>
    )
  }
}
