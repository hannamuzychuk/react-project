import { describe, expect, it } from 'vitest'
import {
  DETAILS_QUERY_PARAM,
  PAGE_QUERY_PARAM,
  applyDetailsToSearchParams,
  applyPageToSearchParams,
  clearDetailsFromSearchParams,
  parseDetailsId,
  parsePageParam,
  resetListSearchParams,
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

  it('parses details id and updates details query param', () => {
    expect(parseDetailsId(null)).toBeNull()
    expect(parseDetailsId('3')).toBe(3)
    expect(parseDetailsId('abc')).toBeNull()

    const withDetails = applyDetailsToSearchParams(new URLSearchParams(), 5)
    expect(withDetails.get(DETAILS_QUERY_PARAM)).toBe('5')

    const withoutDetails = clearDetailsFromSearchParams(withDetails)
    expect(withoutDetails.get(DETAILS_QUERY_PARAM)).toBeNull()

    const reset = resetListSearchParams(
      applyDetailsToSearchParams(applyPageToSearchParams(new URLSearchParams(), 3), 2),
    )
    expect(reset.get(PAGE_QUERY_PARAM)).toBeNull()
    expect(reset.get(DETAILS_QUERY_PARAM)).toBeNull()
  })
})
