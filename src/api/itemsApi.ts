import type { Item, ItemsResponse } from '../types/items'

const BASE_URL = 'https://dummyjson.com/products'
const PAGE_LIMIT = 12

interface DummyJsonProduct {
  id: number
  title: string
  description: string
}

interface DummyJsonResponse {
  products: DummyJsonProduct[]
  total: number
}

const toItem = (product: DummyJsonProduct): Item => ({
  id: product.id,
  name: product.title,
  description: product.description,
})

export const fetchItems = async (searchTerm: string): Promise<ItemsResponse> => {
  const trimmedTerm = searchTerm.trim()
  const endpoint =
    trimmedTerm.length > 0
      ? `${BASE_URL}/search?q=${encodeURIComponent(trimmedTerm)}&limit=${PAGE_LIMIT}&skip=0`
      : `${BASE_URL}?limit=${PAGE_LIMIT}&skip=0`

  const response = await fetch(endpoint)

  if (!response.ok) {
    throw new Error('Could not load items. Please try again.')
  }

  const data = (await response.json()) as DummyJsonResponse

  return {
    items: data.products.map(toItem),
    total: data.total,
  }
}
