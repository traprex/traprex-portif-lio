
import type { ReactNode } from 'react'
import type { WindowState, AppId } from '../types/window'
import useDraggable from '../hooks/useDraggable'
import useResizable from '../hooks/useResizable'
import '../styles/window.css'

interface WindowProps {
  window: WindowState
  zIndex: number
  children: ReactNode
  onClose: (id: AppId) => void
  onMinimize: (id: AppId) => void
  onMaximize: (id: AppId) => void
  onFocus: (id: AppId) => void
}

export default function Window({
  window,
  zIndex,
  children,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
}: WindowProps) {

  const {
    position,
    windowRef,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  } = useDraggable()

  const {
    size,
    handleResizeStart,
    handleResizeMove,
    handleResizeEnd,
  } = useResizable()

  return (
    <section
      ref={windowRef}
      className={`retro-window ${
        window.isMaximized ? 'maximized' : ''
      }`}
      style={{
        zIndex,
        left: window.isMaximized ? 0 : position?.x,
        top: window.isMaximized ? 0 : position?.y,
        width: window.isMaximized
          ? undefined : size?.width,
        height: window.isMaximized
          ? undefined : size?.height,
        maxWidth: size ? '100vw' : undefined,
        maxHeight: size
          ? 'calc(100dvh - 48px)' : undefined,
        display: window.isMinimized
          ? 'none' : undefined,
      }}
      onPointerDown={() => onFocus(window.id)}
    >

      <header
        className="window-titlebar"
        onPointerDown={(event) => {
          if (!window.isMaximized) {
            handlePointerDown(event)
          }
        }}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onLostPointerCapture={handlePointerUp}
        onDoubleClick={() => onMaximize(window.id)}
      >

        <span className="window-title">
          {window.title}
        </span>

        <div
          className="window-controls"
          onPointerDown={(event) => {
            event.stopPropagation()
            onFocus(window.id)
          }}
          onDoubleClick={(event) => {
            event.stopPropagation()
          }}
        >

          <button
            aria-label="Minimizar"
            onClick={() => onMinimize(window.id)}
          >
            −
          </button>

          <button
            aria-label="Maximizar ou restaurar"
            onClick={() => onMaximize(window.id)}
          >
            {window.isMaximized ? '❐' : '□'}
          </button>

          <button
            className="window-close"
            aria-label="Fechar"
            onClick={() => onClose(window.id)}
          >
            ×
          </button>

        </div>

      </header>

      <div className="window-content">
        {children}
      </div>

      {!window.isMaximized && (
        <div
          className="window-resize-handle"
          onPointerDown={handleResizeStart}
          onPointerMove={handleResizeMove}
          onPointerUp={handleResizeEnd}
          onPointerCancel={handleResizeEnd}
          onLostPointerCapture={handleResizeEnd}
        />
      )}

    </section>
  )
}
