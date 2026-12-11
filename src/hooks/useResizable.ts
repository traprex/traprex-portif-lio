
import { useState, useRef } from 'react'
import type { PointerEvent } from 'react'

export default function useResizable() {

  const [size, setSize] = useState<{
    width: number
    height: number
  } | null>(null)

  const resize = useRef({
    active: false,
    startX: 0,
    startY: 0,
    width: 0,
    height: 0,
    left: 0,
    top: 0,
  })

  function handleResizeStart(
    event: PointerEvent<HTMLElement>
  ) {
    if (event.button !== 0) return

    const element = event.currentTarget.closest(
      '.retro-window'
    )

    if (!element) return

    const rect = element.getBoundingClientRect()

    resize.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      width: rect.width,
      height: rect.height,
      left: rect.left,
      top: rect.top,
    }

    event.currentTarget.setPointerCapture(
      event.pointerId
    )
  }

  function handleResizeMove(
    event: PointerEvent<HTMLElement>
  ) {
    if (!resize.current.active) return

    const current = resize.current

    const maxWidth = Math.max(
      0, window.innerWidth - current.left
    )

    const maxHeight = Math.max(
      0, window.innerHeight - current.top - 48
    )

    const width = current.width +
      event.clientX - current.startX

    const height = current.height +
      event.clientY - current.startY

    setSize({
      width: Math.min(
        maxWidth, Math.max(300, width)
      ),
      height: Math.min(
        maxHeight, Math.max(180, height)
      ),
    })
  }

  function handleResizeEnd() {
    resize.current.active = false
  }

  return {
    size,
    handleResizeStart,
    handleResizeMove,
    handleResizeEnd,
  }
}
