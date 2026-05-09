import type { ApiCharacter, ApiResponse, Item } from '../types/items'

const BASE_URL = 'https://rickandmortyapi.com/api/character'

const mapCharacterToItem = (character: ApiCharacter): Item => ({
  id: character.id,
  name: character.name,
  description: `${character.species} - ${character.status}`,
})

export const fetchItems = async (searchTerm: string, page = 1): Promise<Item[]> => {
  const url = new URL(BASE_URL)
  url.searchParams.set('page', String(page))

  if (searchTerm.trim().length > 0) {
    url.searchParams.set('name', searchTerm)
  }

  const response = await fetch(url.toString())

  if (!response.ok) {
    if (response.status === 404) {
      return []
    }

    throw new Error(`Request failed with status ${response.status}`)
  }

  const data = (await response.json()) as ApiResponse
  return data.results.map(mapCharacterToItem)
}
