import { useCallback, useState } from 'react'

function readStoredValue<T>(key: string, initialValue: T): T {
  try {
    const item = window.localStorage.getItem(key)
    if (item === null) {
      return initialValue
    }

    if (typeof initialValue === 'string') {
      return item as T
    }

    return JSON.parse(item) as T
  } catch (error) {
    console.warn(`Error reading localStorage key "${key}":`, error)
    return initialValue
  }
}

function writeStoredValue<T>(key: string, value: T): void {
  const serialized =
    typeof value === 'string' ? value : JSON.stringify(value)
  window.localStorage.setItem(key, serialized)
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, (value: T | ((previous: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() =>
    readStoredValue(key, initialValue),
  )

  const setValue = useCallback(
    (value: T | ((previous: T) => T)) => {
      setStoredValue((previous) => {
        const valueToStore =
          value instanceof Function ? value(previous) : value

        try {
          writeStoredValue(key, valueToStore)
        } catch (error) {
          console.warn(`Error writing localStorage key "${key}":`, error)
        }

        return valueToStore
      })
    },
    [key],
  )

  return [storedValue, setValue]
}
