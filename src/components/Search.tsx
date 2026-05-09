import { Component, type ChangeEvent } from 'react'

interface SearchProps {
  value: string
  onInputChange: (value: string) => void
  onSearch: () => void
}

export class Search extends Component<SearchProps> {
  handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    this.props.onInputChange(event.target.value)
  }

  render() {
    const { value, onSearch } = this.props

    return (
      <section className="search-section">
        <h2>Top controls</h2>
        <div className="search-controls">
          <input
            type="text"
            value={value}
            onChange={this.handleChange}
            placeholder="Search by brand, e.g. maybelline"
            aria-label="Search product brand input"
          />
          <button type="button" onClick={onSearch}>
            Search
          </button>
        </div>
      </section>
    )
  }
}
