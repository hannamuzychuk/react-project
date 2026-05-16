import { describe, expect, it } from 'vitest'
import {
  PAGE_QUERY_PARAM,
  applyPageToSearchParams,
  parsePageParam,
} from './routing'

describe('pagination routing helpers', () => {
  it('parses valid page numbers and falls back to 1', () => {
    expect(parsePageParam(null)).toBe(1)
    expect(parsePageParam('2')).toBe(2)
    expect(parsePageParam('0')).toBe(1)
    expect(parsePageParam('abc')).toBe(1)
  })

  it('updates search params for page query', () => {
    const firstPage = applyPageToSearchParams(new URLSearchParams(), 1)
    expect(firstPage.get(PAGE_QUERY_PARAM)).toBeNull()

    const secondPage = applyPageToSearchParams(new URLSearchParams(), 2)
    expect(secondPage.get(PAGE_QUERY_PARAM)).toBe('2')
  })
})
