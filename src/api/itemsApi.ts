import type { ApiProduct, Item } from '../types/items'

const BASE_URL = 'http://makeup-api.herokuapp.com/api/v1/products.json'

const mapProductToItem = (product: ApiProduct, index: number): Item => ({
  id: product.id ?? index + 1,
  name: product.name,
  description:
    product.description?.trim() ||
    `${product.brand ?? 'Unknown brand'} - ${product.product_type ?? 'beauty product'}`,
})

export const fetchItems = async (searchTerm: string, page = 1): Promise<Item[]> => {
  const url = new URL(BASE_URL)
  url.searchParams.set('page', String(page))

  if (searchTerm.trim().length > 0) {
    url.searchParams.set('brand', searchTerm)
  }

  const response = await fetch(url.toString())

  if (!response.ok) {
    if (response.status === 404) {
      return []
    }

    throw new Error(`Request failed with status ${response.status}`)
  }

  const data = (await response.json()) as ApiProduct[]
  return data.map(mapProductToItem)
}
