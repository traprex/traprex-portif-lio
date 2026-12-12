
export type AppId =
  | 'about'
  | 'experience'
  | 'skills'
  | 'projects'
  | 'resume'
  | 'terminal'
  | 'contact'
  | 'helpdesk-rpg'

export interface WindowState {
  id: AppId
  title: string
  isMinimized: boolean
  isMaximized: boolean
}
