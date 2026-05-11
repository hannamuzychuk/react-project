import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchItems } from './itemsApi'

describe('fetchItems', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('returns mapped items on successful response', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: 10,
          name: 'Lipstick',
          description: 'Matte finish',
          brand: 'maybelline',
          product_type: 'lipstick',
        },
      ],
    } as Response)

    const items = await fetchItems('maybelline', 1)

    expect(fetchSpy).toHaveBeenCalledTimes(1)
    expect(fetchSpy.mock.calls[0][0]).toContain('page=1')
    expect(fetchSpy.mock.calls[0][0]).toContain('brand=maybelline')
    expect(items).toEqual([
      {
        id: 10,
        name: 'Lipstick',
        description: 'Matte finish',
      },
    ])
  })

  it('throws error for non-ok response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
    } as Response)

    await expect(fetchItems('brand', 1)).rejects.toThrow('Request failed with status 500')
  })

  it('throws error for 4xx response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 404,
    } as Response)

    await expect(fetchItems('brand', 1)).rejects.toThrow('Request failed with status 404')
  })

  it('uses fallback description and generated id when fields are missing', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => [
        {
          name: 'Unknown product',
          description: '',
          brand: null,
          product_type: null,
        },
      ],
    } as Response)

    const items = await fetchItems('brand', 1)

    expect(items).toEqual([
      {
        id: 1,
        name: 'Unknown product',
        description: 'Unknown brand - beauty product',
      },
    ])
  })

  it('does not append brand query when search term is empty after trim', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => [],
    } as Response)

    await fetchItems('   ', 1)

    expect(fetchSpy).toHaveBeenCalledTimes(1)
    expect(fetchSpy.mock.calls[0][0]).toContain('page=1')
    expect(fetchSpy.mock.calls[0][0]).not.toContain('brand=')
  })
})
