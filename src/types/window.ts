
export type AppId =
  | 'about'
  | 'experience'
  | 'skills'
  | 'projects'
  | 'resume'
  | 'terminal'
  | 'contact'

export interface WindowState {
  id: AppId
  title: string
  isMinimized: boolean
  isMaximized: boolean
}
