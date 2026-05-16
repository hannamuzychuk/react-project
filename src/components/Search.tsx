import type { ChangeEvent } from 'react'

interface SearchProps {
  value: string
  onInputChange: (value: string) => void
  onSearch: () => void
}

export function Search({ value, onInputChange, onSearch }: SearchProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onInputChange(event.target.value)
  }

  return (
    <section className="search-section">
      <h2>Top controls</h2>
      <div className="search-controls">
        <input
          type="text"
          value={value}
          onChange={handleChange}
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
