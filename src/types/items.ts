export interface ApiCharacter {
  id: number
  name: string
  species: string
  status: string
}

export interface ApiResponse {
  results: ApiCharacter[]
}

export interface Item {
  id: number
  name: string
  description: string
}
