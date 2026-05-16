import type { Item } from '../types/items'

export const createMockItem = (overrides: Partial<Item> = {}): Item => ({
  id: 1,
  name: 'Lipstick',
  description: 'Matte finish',
  imageUrl: 'https://example.com/lipstick.jpg',
  ...overrides,
})
