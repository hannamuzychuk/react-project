import type { ApiProduct, Item } from '../types/items'

const PRODUCTS_URL = 'https://makeup-api.herokuapp.com/api/v1/products.json'
const PRODUCT_BY_ID_URL = 'https://makeup-api.herokuapp.com/api/v1/products'

const mapProductToItem = (product: ApiProduct, index: number): Item => ({
  id: product.id ?? index + 1,
  name: product.name,
  description:
    product.description?.trim() ||
    `${product.brand ?? 'Unknown brand'} - ${product.product_type ?? 'beauty product'}`,
  imageUrl: product.image_link?.trim() || null,
})

export const fetchItemById = async (id: number): Promise<Item> => {
  const response = await fetch(`${PRODUCT_BY_ID_URL}/${id}.json`)

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  const data = (await response.json()) as ApiProduct
  return mapProductToItem(data, id)
}

export const fetchItems = async (searchTerm: string, page = 1): Promise<Item[]> => {
  const url = new URL(PRODUCTS_URL)
  url.searchParams.set('page', String(page))

  if (searchTerm.trim().length > 0) {
    url.searchParams.set('brand', searchTerm)
  }

  const response = await fetch(url.toString())

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  const data = (await response.json()) as ApiProduct[]
  return data.map(mapProductToItem)
}
