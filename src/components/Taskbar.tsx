
import RetroIcon from './RetroIcon'
import { useState, useEffect, useRef } from 'react'
import type { AppId, WindowState } from '../types/window'
import StartMenu from './StartMenu'
import '../styles/taskbar.css'

interface TaskbarProps {
  windows: WindowState[]
  onOpen: (id: AppId) => void
  onMinimize: (id: AppId) => void
}

export default function Taskbar({
  windows,
  onOpen,
  onMinimize,
}: TaskbarProps) {
  const [time, setTime] = useState(new Date())
  const [menuOpen, setMenuOpen] = useState(false)

  const [musicPlaying, setMusicPlaying] = useState(true)
  const [playerReady, setPlayerReady] = useState(false)

  const playerRef = useRef<HTMLIFrameElement>(null)

  // Relógio da barra de tarefas
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Controle da reprodução do YouTube
  useEffect(() => {
    if (!playerReady || !playerRef.current) return

    const command = musicPlaying ? 'playVideo' : 'pauseVideo'

    playerRef.current.contentWindow?.postMessage(
      JSON.stringify({
        event: 'command',
        func: command,
        args: [],
      }),
      'https://www.youtube.com'
    )
  }, [musicPlaying, playerReady])

  return (
    <>
      {menuOpen && (
        <StartMenu
          onClose={() => setMenuOpen(false)}
          onOpen={onOpen}
        />
      )}

      {/* Player de música em segundo plano */}
      <iframe
        ref={playerRef}
        className="background-music-player"
        src={`https://www.youtube.com/embed/ZhIsAZO5gl0?enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}&playsinline=1`}
        title="TrapRex Background Music"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="autoplay; encrypted-media"
        onLoad={() => setPlayerReady(true)}
      />

      <footer className="taskbar">

        {/* Botão Iniciar */}
        <button
          className={`start-button ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
        >
          ◈ Iniciar
        </button>

        {/* Aplicativos abertos */}
        <div className="taskbar-apps">
          {windows.map(app => (
            <button
              key={app.id}
              className={`taskbar-window ${
                app.isMinimized ? 'minimized' : ''
              }`}
              onClick={() => {
                if (app.isMinimized) {
                  onOpen(app.id)
                } else {
                  onMinimize(app.id)
                }
              }}
            >
              <RetroIcon id={app.id} size={20} />
              <span>{app.title}</span>
            </button>
          ))}
        </div>

        {/* Área de status */}
        <div className="system-tray">

          {/* Controle da música */}
          <button
            className="music-toggle"
            onClick={() => setMusicPlaying(prev => !prev)}
            title={musicPlaying ? 'Pausar música' : 'Reproduzir música'}
          >
            {musicPlaying ? 'Ⅱ PAUSE' : '▶ PLAY'}
          </button>

          <span className="system-status">
            ● ONLINE
          </span>

          <span className="os-name">
            TrapRex OS
          </span>

          <div className="language-selector">
            <button className="language-active">
              PT
            </button>
            <button>EN</button>
          </div>

          {/* Relógio */}
          <span className="system-clock">
            {time.toLocaleTimeString('pt-BR', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>

        </div>
      </footer>
    </>
  )
}
