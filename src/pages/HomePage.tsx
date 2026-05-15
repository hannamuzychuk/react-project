import { Component } from 'react'
import { fetchItems } from '../api/itemsApi'
import { Header } from '../components/Header'
import { ResultsSection } from '../components/ResultsSection'
import { Search } from '../components/Search'
import { SEARCH_TERM_STORAGE_KEY } from '../constants/storage'
import type { Item } from '../types/items'
import '../App.css'

interface HomePageState {
  searchInput: string
  lastSearch: string
  items: Item[]
  isLoading: boolean
  errorMessage: string | null
  shouldCrash: boolean
}

export class HomePage extends Component<object, HomePageState> {
  state: HomePageState = {
    searchInput: '',
    lastSearch: '',
    items: [],
    isLoading: false,
    errorMessage: null,
    shouldCrash: false,
  }

  componentDidMount() {
    const storedSearchTerm = localStorage.getItem(SEARCH_TERM_STORAGE_KEY) ?? ''
    this.setState(
      {
        searchInput: storedSearchTerm,
        lastSearch: storedSearchTerm,
      },
      () => {
        void this.loadItems(storedSearchTerm)
      },
    )
  }

  setSearchInput = (searchInput: string) => {
    this.setState({ searchInput })
  }

  handleSearch = () => {
    const trimmedSearch = this.state.searchInput.trim()

    if (trimmedSearch === this.state.lastSearch) {
      return
    }

    localStorage.setItem(SEARCH_TERM_STORAGE_KEY, trimmedSearch)

    this.setState(
      {
        searchInput: trimmedSearch,
        lastSearch: trimmedSearch,
      },
      () => {
        void this.loadItems(trimmedSearch)
      },
    )
  }

  triggerBoundaryError = () => {
    this.setState({ shouldCrash: true })
  }

  loadItems = async (searchTerm: string) => {
    this.setState({
      isLoading: true,
      errorMessage: null,
    })

    try {
      const items = await fetchItems(searchTerm, 1)
      this.setState({ items })
    } catch {
      this.setState({
        items: [],
        errorMessage: 'Could not load data. Please try again later.',
      })
    } finally {
      this.setState({ isLoading: false })
    }
  }

  render() {
    if (this.state.shouldCrash) {
      throw new Error('Simulated application crash')
    }

    return (
      <main className="app-shell">
        <Header />
        <Search
          value={this.state.searchInput}
          onInputChange={this.setSearchInput}
          onSearch={this.handleSearch}
        />
        <ResultsSection
          isLoading={this.state.isLoading}
          errorMessage={this.state.errorMessage}
          items={this.state.items}
        />
        <button
          type="button"
          className="error-test-button"
          onClick={this.triggerBoundaryError}
        >
          Trigger Error
        </button>
      </main>
    )
  }
}
