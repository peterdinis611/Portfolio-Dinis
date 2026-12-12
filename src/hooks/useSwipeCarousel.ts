'use client'

import { type RefObject, useCallback, useEffect, useRef } from 'react'

type UseSwipeCarouselOptions = {
  enabled?: boolean
  threshold?: number
  onSwipeLeft: () => void
  onSwipeRight: () => void
}

/** Pointer/touch swipe on an element — left = next, right = previous. */
export function useSwipeCarousel(
  ref: RefObject<HTMLElement | null>,
  { enabled = true, threshold = 48, onSwipeLeft, onSwipeRight }: UseSwipeCarouselOptions,
) {
  const startX = useRef<number | null>(null)
  const startY = useRef<number | null>(null)
  const tracking = useRef(false)

  const onPointerDown = useCallback((event: PointerEvent) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    startX.current = event.clientX
    startY.current = event.clientY
    tracking.current = true
  }, [])

  const onPointerUp = useCallback(
    (event: PointerEvent) => {
      if (!tracking.current || startX.current == null || startY.current == null) return
      const dx = event.clientX - startX.current
      const dy = event.clientY - startY.current
      tracking.current = false
      startX.current = null
      startY.current = null
      if (Math.abs(dx) < threshold || Math.abs(dx) < Math.abs(dy) * 1.2) return
      if (dx < 0) onSwipeLeft()
      else onSwipeRight()
    },
    [onSwipeLeft, onSwipeRight, threshold],
  )

  const onPointerCancel = useCallback(() => {
    tracking.current = false
    startX.current = null
    startY.current = null
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    el.addEventListener('pointerdown', onPointerDown)
    el.addEventListener('pointerup', onPointerUp)
    el.addEventListener('pointercancel', onPointerCancel)
    return () => {
      el.removeEventListener('pointerdown', onPointerDown)
      el.removeEventListener('pointerup', onPointerUp)
      el.removeEventListener('pointercancel', onPointerCancel)
    }
  }, [enabled, onPointerCancel, onPointerDown, onPointerUp, ref])
}
