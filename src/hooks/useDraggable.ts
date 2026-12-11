
import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'

export default function useDraggable() {
  const [position, setPosition] = useState<{
    x: number
    y: number
  } | null>(null)

  const windowRef = useRef<HTMLElement>(null)

  const drag = useRef({
    active: false,
    offsetX: 0,
    offsetY: 0,
  })

  function handlePointerDown(
    event: PointerEvent<HTMLElement>
  ) {
    if (event.button !== 0 || !windowRef.current) return

    const rect = windowRef.current.getBoundingClientRect()

    drag.current = {
      active: true,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
    }

    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function handlePointerMove(
    event: PointerEvent<HTMLElement>
  ) {
    if (!drag.current.active || !windowRef.current) return

    const rect = windowRef.current.getBoundingClientRect()

    const maxX = Math.max(0, window.innerWidth - rect.width)
    const maxY = Math.max(0, window.innerHeight - rect.height - 48)

    setPosition({
      x: Math.max(0, Math.min(
        maxX,
        event.clientX - drag.current.offsetX
      )),
      y: Math.max(0, Math.min(
        maxY,
        event.clientY - drag.current.offsetY
      )),
    })
  }

  function handlePointerUp() {
    drag.current.active = false
  }

  return {
    position,
    windowRef,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  }
}
