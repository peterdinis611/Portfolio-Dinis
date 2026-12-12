import { profilePhotoSources } from './profile-image'

function loadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve()
    img.onerror = () => resolve()
    img.src = src
  })
}

/** Lightweight warm-up — never blocks first paint; swallows failures. */
export function preloadApp(onProgress?: (value: number) => void): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve()

  const steps = [
    () => document.fonts.ready.catch(() => undefined),
    () => Promise.all(profilePhotoSources.map(loadImage)),
  ]

  let completed = 0
  return Promise.all(
    steps.map(async (step) => {
      await step()
      completed += 1
      onProgress?.(completed / steps.length)
    }),
  ).then(() => undefined)
}

export function getPreloadPromise(): Promise<void> {
  return preloadApp()
}
