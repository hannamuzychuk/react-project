export interface ApiProduct {
  id?: number
  name: string
  brand: string | null
  product_type: string | null
  description: string | null
  image_link?: string | null
}

export interface Item {
  id: number
  name: string
  description: string
  imageUrl: string | null
}
