
import { useState } from 'react'
import type { AppId, WindowState } from '../types/window'
import { applications } from '../data/applications'

export default function useWindowManager() {
  const [windows, setWindows] = useState<WindowState[]>([])

  function openWindow(id: AppId) {
    const app = applications.find(item => item.id === id)

    if (!app) return

    setWindows(previous => {
      const existing = previous.find(window => window.id === id)

      if (existing) {
        return [
          ...previous.filter(window => window.id !== id),
          { ...existing, isMinimized: false },
        ]
      }

      return [
        ...previous,
        {
          id: app.id,
          title: app.name,
          isMinimized: false,
          isMaximized: false,
        },
      ]
    })
  }

  function closeWindow(id: AppId) {
    setWindows(previous =>
      previous.filter(window => window.id !== id)
    )
  }

  function minimizeWindow(id: AppId) {
    setWindows(previous =>
      previous.map(window =>
        window.id === id
          ? { ...window, isMinimized: !window.isMinimized }
          : window
      )
    )
  }

  function maximizeWindow(id: AppId) {
    setWindows(previous =>
      previous.map(window =>
        window.id === id
          ? { ...window, isMaximized: !window.isMaximized }
          : window
      )
    )
  }

  return {
    windows,
    openWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
  }
}
