export const PAGE_QUERY_PARAM = 'page'
export const DETAILS_QUERY_PARAM = 'details'

export function parseDetailsId(value: string | null): number | null {
  if (!value) {
    return null
  }

  const parsed = Number.parseInt(value, 10)

  if (Number.isNaN(parsed) || parsed < 1) {
    return null
  }

  return parsed
}

export function parsePageParam(value: string | null): number {
  if (!value) {
    return 1
  }

  const parsed = Number.parseInt(value, 10)

  if (Number.isNaN(parsed) || parsed < 1) {
    return 1
  }

  return parsed
}

export function applyPageToSearchParams(
  params: URLSearchParams,
  page: number,
): URLSearchParams {
  const nextParams = new URLSearchParams(params)

  if (page <= 1) {
    nextParams.delete(PAGE_QUERY_PARAM)
  } else {
    nextParams.set(PAGE_QUERY_PARAM, String(page))
  }

  return nextParams
}

export function applyDetailsToSearchParams(
  params: URLSearchParams,
  detailsId: number | null,
): URLSearchParams {
  const nextParams = new URLSearchParams(params)

  if (detailsId === null) {
    nextParams.delete(DETAILS_QUERY_PARAM)
  } else {
    nextParams.set(DETAILS_QUERY_PARAM, String(detailsId))
  }

  return nextParams
}

export function clearDetailsFromSearchParams(
  params: URLSearchParams,
): URLSearchParams {
  return applyDetailsToSearchParams(params, null)
}

export function resetListSearchParams(
  params: URLSearchParams,
): URLSearchParams {
  return clearDetailsFromSearchParams(applyPageToSearchParams(params, 1))
}
