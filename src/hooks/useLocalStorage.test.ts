import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useLocalStorage } from './useLocalStorage'

const TEST_KEY = 'test-storage-key'

describe('useLocalStorage', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  beforeEach(() => {
    localStorage.clear()
  })

  it('returns initial value when localStorage is empty', () => {
    const { result } = renderHook(() => useLocalStorage(TEST_KEY, 'default'))

    expect(result.current[0]).toBe('default')
    expect(localStorage.getItem(TEST_KEY)).toBeNull()
  })

  it('reads existing plain string value from localStorage', () => {
    localStorage.setItem(TEST_KEY, 'saved')

    const { result } = renderHook(() => useLocalStorage(TEST_KEY, ''))

    expect(result.current[0]).toBe('saved')
  })

  it('persists updated value to localStorage', () => {
    const { result } = renderHook(() => useLocalStorage(TEST_KEY, ''))

    act(() => {
      result.current[1]('maybelline')
    })

    expect(result.current[0]).toBe('maybelline')
    expect(localStorage.getItem(TEST_KEY)).toBe('maybelline')
  })

  it('supports functional updates', () => {
    localStorage.setItem(TEST_KEY, 'nyx')
    const { result } = renderHook(() => useLocalStorage(TEST_KEY, ''))

    act(() => {
      result.current[1]((previous) => `${previous}-pro`)
    })

    expect(result.current[0]).toBe('nyx-pro')
    expect(localStorage.getItem(TEST_KEY)).toBe('nyx-pro')
  })

  it('returns initial value when reading from localStorage fails', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage blocked')
    })

    const { result } = renderHook(() => useLocalStorage(TEST_KEY, 'default'))

    expect(result.current[0]).toBe('default')
    expect(warnSpy).toHaveBeenCalled()
  })

  it('returns initial value when stored JSON is invalid', () => {
    localStorage.setItem(TEST_KEY, '{invalid-json')

    const { result } = renderHook(() => useLocalStorage(TEST_KEY, { page: 1 }))

    expect(result.current[0]).toEqual({ page: 1 })
  })

  it('keeps state update when writing to localStorage fails', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Quota exceeded')
    })

    const { result } = renderHook(() => useLocalStorage(TEST_KEY, ''))

    act(() => {
      result.current[1]('maybelline')
    })

    expect(result.current[0]).toBe('maybelline')
    expect(warnSpy).toHaveBeenCalled()
  })

  it('serializes non-string values as JSON', () => {
    const { result } = renderHook(() => useLocalStorage(TEST_KEY, { page: 1 }))

    act(() => {
      result.current[1]({ page: 2 })
    })

    expect(result.current[0]).toEqual({ page: 2 })
    expect(localStorage.getItem(TEST_KEY)).toBe('{"page":2}')
  })
})
