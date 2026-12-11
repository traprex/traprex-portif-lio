
import { applications } from '../data/applications'
import type { AppId } from '../types/window'
import RetroIcon from './RetroIcon'
import '../styles/desktop-icons.css'

interface DesktopIconsProps {
  onOpen: (id: AppId) => void
}

export default function DesktopIcons({
  onOpen,
}: DesktopIconsProps) {

  return (
    <div className="desktop-icons">

      {applications.map(app => (
        <button
          key={app.id}
          className="desktop-icon"
          onClick={() => onOpen(app.id)}
        >

          <span className="icon-image">
            <RetroIcon id={app.id} size={44} />
          </span>

          <span className="icon-label">
            {app.name}
          </span>

        </button>
      ))}

    </div>
  )
}
