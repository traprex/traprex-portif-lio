
import Wallpaper from './components/Wallpaper'
import DesktopIcons from './components/DesktopIcons'
import Taskbar from './components/Taskbar'
import Window from './components/Window'
import useWindowManager from './hooks/useWindowManager'

import About from './applications/About'
import Experience from './applications/Experience'
import Skills from './applications/Skills'
import Projects from './applications/Projects'
import Terminal from './applications/Terminal'
import Contact from './applications/Contact'
import Resume from './applications/Resume'
import SystemMonitor from './components/SystemMonitor'
import HelpDeskRPG from './applications/helpDeskRPG/helpDeskRPG'

function App() {
  const {
    windows,
    openWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
  } = useWindowManager()

  return (
    <main>
      <Wallpaper />
      <SystemMonitor />
      <DesktopIcons onOpen={openWindow} />

      {windows.map((app, index) => (
        <Window
          key={app.id}
          window={app}
          zIndex={30 + index}
          onClose={closeWindow}
          onMinimize={minimizeWindow}
          onMaximize={maximizeWindow}
          onFocus={openWindow}
        >
          {app.id === 'about' ? (
            <About onOpen={openWindow} />
          ) : app.id === 'experience' ? (
            <Experience />
          ) : app.id === 'skills' ? (
            <Skills />
          ) : app.id === 'projects' ? (
            <Projects />
          ) : app.id === 'terminal' ? (
            <Terminal />
          ) : app.id === 'contact' ? (
            <Contact />
          ) : app.id === 'resume' ? (
            <Resume />
          ) : app.id === 'helpdesk-rpg' ? (
            <HelpDeskRPG />
          ) : (
            <>
              <h2>{app.title}</h2>
              <p>Aplicativo iniciado com sucesso.</p>
              <p>TrapRex Linux — Developer Edition</p>
              <p>Status: Running</p>
            </>
          )}
        </Window>
      ))}

      <Taskbar
        windows={windows}
        onOpen={openWindow}
        onMinimize={minimizeWindow}
      />
    </main>
  )
}

export default App
