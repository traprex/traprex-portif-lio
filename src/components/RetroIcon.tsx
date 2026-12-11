
import type { AppId } from '../types/window'

interface RetroIconProps {
  id: AppId
  size?: number
}

export default function RetroIcon({
  id,
  size = 40,
}: RetroIconProps) {

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >

      {/* Sobre mim */}
      {id === 'about' && (
        <>
          <rect x="3" y="4" width="27" height="23"
            fill="#c7d8b9" stroke="#050c0b" strokeWidth="2" />

          <rect x="5" y="7" width="12" height="17"
            fill="#315d3d" />

          <path d="M9 9H13V15H9ZM7 17H15V23H7Z"
            fill="#9bdc70" />

          <path d="M20 9H27M20 14H27M20 19H25"
            stroke="#315d3d" strokeWidth="2" />
        </>
      )}

      {/* Experiência */}
      {id === 'experience' && (
        <>
          <path d="M11 8V3H21V8"
            fill="none" stroke="#a7cc8e" strokeWidth="3" />

          <rect x="2" y="8" width="28" height="20"
            fill="#a5a36b" stroke="#050c0b" strokeWidth="2" />

          <path d="M3 10H29"
            stroke="#dfe6b5" strokeWidth="2" />

          <path d="M3 16H29"
            stroke="#315d3d" strokeWidth="2" />

          <rect x="13" y="14" width="6" height="5"
            fill="#dfe6d5" />
        </>
      )}

      {/* Habilidades */}
      {id === 'skills' && (
        <>
          <path
            d="M3 9H29M3 16H29M3 23H29M9 3V29M16 3V29M23 3V29"
            stroke="#a7cc8e" strokeWidth="3" />

          <rect x="6" y="6" width="20" height="20"
            fill="#315d3d" stroke="#050c0b" strokeWidth="2" />

          <rect x="10" y="10" width="12" height="12"
            fill="#9bdc70" />

          <rect x="12" y="12" width="8" height="8"
            fill="#527d43" />
        </>
      )}

      {/* Projetos */}
      {id === 'projects' && (
        <>
          <path d="M2 6H13L17 11H30V27H2Z"
            fill="#a7cc8e" stroke="#050c0b" strokeWidth="2" />

          <path d="M3 13H29"
            stroke="#dfe6d5" strokeWidth="2" />

          <path d="M3 25H29"
            stroke="#527d43" strokeWidth="2" />
        </>
      )}

      {/* Currículo */}
      {id === 'resume' && (
        <>
          <path d="M6 2H20L27 9V30H6Z"
            fill="#dfe6d5" stroke="#050c0b" strokeWidth="2" />

          <path d="M20 2V10H27M10 15H23M10 20H23M10 25H20"
            fill="none" stroke="#315d3d" strokeWidth="2" />
        </>
      )}

      {/* Terminal */}
      {id === 'terminal' && (
        <>
          <rect x="1" y="4" width="30" height="24"
            fill="#c7d8b9" stroke="#050c0b" strokeWidth="2" />

          <rect x="4" y="9" width="24" height="16"
            fill="#091611" />

          <path d="M8 12L13 17L8 22M16 22H24"
            fill="none" stroke="#9bdc70" strokeWidth="2" />
        </>
      )}

      {/* Contato */}
      {id === 'contact' && (
        <>
          <rect x="1" y="6" width="29" height="22"
            fill="#c7d8b9" stroke="#050c0b" strokeWidth="2" />

          <path d="M2 7L15 19L29 7M2 27L11 16M29 27L20 16"
            fill="none" stroke="#315d3d" strokeWidth="2" />
        </>
      )}

    </svg>
  )
}
