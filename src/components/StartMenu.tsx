
import { useMemo, useState } from 'react'
import type { AppId } from '../types/window'
import RetroIcon from './RetroIcon'
import avatar from '../assets/avatar.png'
import '../styles/startmenu.css'

interface StartMenuProps {
  onClose: () => void
  onOpen: (id: AppId) => void
}

const applications: {
  id: AppId
  title: string
  description: string
  category: string
}[] = [
  {
    id: 'about',
    title: 'Sobre mim',
    description: 'Perfil e apresentação',
    category: 'Sistema',
  },
  {
    id: 'terminal',
    title: 'Terminal',
    description: 'Console TrapRex',
    category: 'Sistema',
  },
  {
    id: 'skills',
    title: 'Habilidades',
    description: 'Tecnologias e conhecimentos',
    category: 'Desenvolvimento',
  },
  {
    id: 'projects',
    title: 'Projetos',
    description: 'Projetos de programação',
    category: 'Desenvolvimento',
  },
  {
    id: 'experience',
    title: 'Experiência',
    description: 'Histórico profissional',
    category: 'Carreira',
  },
  {
    id: 'resume',
    title: 'Currículo',
    description: 'Visualizar e baixar PDF',
    category: 'Carreira',
  },
  {
    id: 'contact',
    title: 'Contato',
    description: 'GitHub e WhatsApp',
    category: 'Comunicação',
  },
]

const categories = [
  'Todos',
  'Sistema',
  'Desenvolvimento',
  'Carreira',
  'Comunicação',
]

export default function StartMenu({
  onClose,
  onOpen,
}: StartMenuProps) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Todos')
  const [powerOff, setPowerOff] = useState(false)

  const filteredApplications = useMemo(() => {
    return applications.filter(app => {
      const matchesCategory =
        category === 'Todos' || app.category === category

      const searchText = search.toLowerCase()

      const matchesSearch =
        app.title.toLowerCase().includes(searchText) ||
        app.description.toLowerCase().includes(searchText) ||
        app.category.toLowerCase().includes(searchText)

      return matchesCategory && matchesSearch
    })
  }, [search, category])

  function handleOpen(id: AppId) {
    onOpen(id)
    onClose()
  }

  function handleRestart() {
    window.location.reload()
  }

  if (powerOff) {
    return (
      <div className="power-screen">
        <div className="power-content">
          <div className="power-logo">◈</div>
          <h1>TRAPREX LINUX</h1>
          <p>SESSÃO ENCERRADA</p>
          <span>O sistema foi desligado visualmente.</span>

          <button
            className="power-button"
            onClick={() => setPowerOff(false)}
          >
            ⏻ LIGAR SISTEMA
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="start-menu">

      {/* PERFIL */}
      <div className="start-profile">
        <div className="profile-avatar">
          <img
            src={avatar}
            alt="Foto de Thomas Henrique"
          />
        </div>

        <div className="profile-info">
          <strong>Thomas Henrique</strong>
          <span>Estudante de Desenvolvimento Full Stack</span>
          <small>Campinas - SP, Brasil</small>
        </div>

        <a
          href="https://github.com/traprex"
          target="_blank"
          rel="noreferrer"
          className="profile-github"
          title="Abrir GitHub"
        >
          ↗
        </a>
      </div>

      {/* PESQUISA */}
      <div className="start-search">
        <span>⌕</span>

        <input
          type="text"
          placeholder="Pesquisar aplicativos..."
          value={search}
          onChange={event => setSearch(event.target.value)}
        />

        {search && (
          <button onClick={() => setSearch('')}>
            ×
          </button>
        )}
      </div>

      {/* CATEGORIAS */}
      <div className="start-categories">
        {categories.map(item => (
          <button
            key={item}
            className={category === item ? 'active' : ''}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {/* APLICATIVOS */}
      <div className="start-apps-area">
        <div className="start-section-title">
          <span>APLICATIVOS</span>
          <small>{filteredApplications.length} encontrados</small>
        </div>

        {filteredApplications.length > 0 ? (
          <div className="start-apps-grid">
            {filteredApplications.map(app => (
              <button
                key={app.id}
                className="start-app-item"
                onClick={() => handleOpen(app.id)}
              >
                <div className="start-app-icon">
                  <RetroIcon id={app.id} size={30} />
                </div>

                <div className="start-app-text">
                  <strong>{app.title}</strong>
                  <span>{app.description}</span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="start-no-results">
            <span>⌕</span>
            <p>Nenhum aplicativo encontrado.</p>
          </div>
        )}
      </div>

      {/* RODAPÉ */}
      <div className="start-footer">
        <div className="start-footer-brand">
          <span>◈</span>
          <div>
            <strong>TrapRex OS</strong>
            <small>Developer Edition</small>
          </div>
        </div>

        <div className="start-power-actions">
          <button
            onClick={handleRestart}
            title="Reiniciar interface"
          >
            ↻
            <span>Reiniciar</span>
          </button>

          <button
            onClick={() => setPowerOff(true)}
            title="Encerrar sessão visual"
          >
            ⏻
            <span>Desligar</span>
          </button>

          <button
            onClick={onClose}
            title="Fechar menu"
          >
            ×
            <span>Fechar</span>
          </button>
        </div>
      </div>
    </div>
  )
}
