import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchItemById, fetchItems } from './itemsApi'
import { getFetchCalledUrl, mockFetchResponse } from '../test/mocks'

describe('fetchItems', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('returns mapped items on successful response', async () => {
    const fetchSpy = mockFetchResponse({
      ok: true,
      jsonData: [
        {
          id: 10,
          name: 'Lipstick',
          description: 'Matte finish',
          brand: 'maybelline',
          product_type: 'lipstick',
          image_link: 'https://example.com/lipstick.jpg',
        },
      ],
    })

    const items = await fetchItems('maybelline', 1)

    expect(fetchSpy).toHaveBeenCalledTimes(1)
    expect(getFetchCalledUrl(fetchSpy)).toContain('page=1')
    expect(getFetchCalledUrl(fetchSpy)).toContain('brand=maybelline')
    expect(items).toEqual([
      {
        id: 10,
        name: 'Lipstick',
        description: 'Matte finish',
        imageUrl: 'https://example.com/lipstick.jpg',
      },
    ])
  })

  it('throws error for non-ok response', async () => {
    mockFetchResponse({
      ok: false,
      status: 500,
    })

    await expect(fetchItems('brand', 1)).rejects.toThrow('Request failed with status 500')
  })

  it('throws error for 4xx response', async () => {
    mockFetchResponse({
      ok: false,
      status: 404,
    })

    await expect(fetchItems('brand', 1)).rejects.toThrow('Request failed with status 404')
  })

  it('uses fallback description and generated id when fields are missing', async () => {
    mockFetchResponse({
      ok: true,
      jsonData: [
        {
          name: 'Unknown product',
          description: '',
          brand: null,
          product_type: null,
        },
      ],
    })

    const items = await fetchItems('brand', 1)

    expect(items).toEqual([
      {
        id: 1,
        name: 'Unknown product',
        description: 'Unknown brand - beauty product',
        imageUrl: null,
      },
    ])
  })

  it('returns a single item by id', async () => {
    const fetchSpy = mockFetchResponse({
      ok: true,
      jsonData: {
        id: 10,
        name: 'Lipstick',
        description: 'Matte finish',
        brand: 'maybelline',
        product_type: 'lipstick',
        image_link: 'https://example.com/lipstick.jpg',
      },
    })

    const item = await fetchItemById(10)

    expect(fetchSpy).toHaveBeenCalledWith(
      'https://makeup-api.herokuapp.com/api/v1/products/10.json',
    )
    expect(item).toEqual({
      id: 10,
      name: 'Lipstick',
      description: 'Matte finish',
      imageUrl: 'https://example.com/lipstick.jpg',
    })
  })

  it('throws error when single item request fails', async () => {
    mockFetchResponse({
      ok: false,
      status: 404,
    })

    await expect(fetchItemById(99)).rejects.toThrow('Request failed with status 404')
  })

  it('does not append brand query when search term is empty after trim', async () => {
    const fetchSpy = mockFetchResponse({
      ok: true,
      jsonData: [],
    })

    await fetchItems('   ', 1)

    expect(fetchSpy).toHaveBeenCalledTimes(1)
    expect(getFetchCalledUrl(fetchSpy)).toContain('page=1')
    expect(getFetchCalledUrl(fetchSpy)).not.toContain('brand=')
  })
})
