export const PAGE_QUERY_PARAM = 'page'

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
