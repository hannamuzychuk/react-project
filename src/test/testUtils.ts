export const createDeferredPromise = <T>() => {
  let resolve!: (value: T | PromiseLike<T>) => void
  const promise = new Promise<T>((internalResolve) => {
    resolve = internalResolve
  })

  return { promise, resolve }
}
