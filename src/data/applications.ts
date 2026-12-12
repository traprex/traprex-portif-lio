
import type { AppId } from '../types/window'

interface Application {
  id: AppId
  name: string
}

export const applications: Application[] = [
  { id: 'about', name: 'Sobre mim' },
  { id: 'experience', name: 'Experiência' },
  { id: 'skills', name: 'Habilidades' },
  { id: 'projects', name: 'Projetos' },
  { id: 'resume', name: 'Currículo.pdf' },
  { id: 'terminal', name: 'Terminal' },
  { id: 'contact', name: 'Contato' },
  { id: 'helpdesk-rpg', name: 'HelpDesk RPG' },
]
