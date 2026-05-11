import { vi } from 'vitest'

interface MockFetchResponseOptions {
  ok: boolean
  status?: number
  jsonData?: unknown
}

export const mockFetchResponse = ({ ok, status = 200, jsonData = [] }: MockFetchResponseOptions) =>
  vi.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok,
    status,
    json: async () => jsonData,
  } as Response)

export const getFetchCalledUrl = (fetchSpy: ReturnType<typeof mockFetchResponse>) =>
  String(fetchSpy.mock.calls[0]?.[0] ?? '')
