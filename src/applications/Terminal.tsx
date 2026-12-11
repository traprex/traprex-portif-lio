
import { useEffect, useState } from 'react'
import type { KeyboardEvent } from 'react'
import '../styles/terminal.css'

const welcomeMessage = [
  'TrapRex Linux — Developer Edition',
  'Terminal iniciado com sucesso.',
  'Digite sudo help para visualizar os comandos.',
  '',
]

const commands = [
  'sudo help',
  'sudo whoami',
  'sudo neofetch',
  'sudo date',
  'sudo ls',
  'sudo about',
  'sudo skills',
  'sudo projects',
  'sudo experience',
  'sudo matrix',
  'clear',
]

export default function Terminal() {
  const [command, setCommand] = useState('')
  const [history, setHistory] = useState<string[]>(welcomeMessage)
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [matrixActive, setMatrixActive] = useState(false)
  const [matrixLines, setMatrixLines] = useState<string[]>([])

  const suggestions = commands.filter(item =>
    item.toLowerCase().startsWith(command.toLowerCase().trim())
  )

  useEffect(() => {
    if (!matrixActive) return

    const characters = '01アイウエオカキクケコサシスセソタチツテト'

    const interval = window.setInterval(() => {
      const lines = Array.from({ length: 35 }, () =>
        Array.from(
          { length: 25 },
          () => characters[Math.floor(Math.random() * characters.length)]
        ).join('')
      )

      setMatrixLines(lines)
    }, 100)

    const timeout = window.setTimeout(() => {
      setMatrixActive(false)
      setHistory(previous => [
        ...previous,
        'Matrix encerrado.',
        '',
      ])
    }, 8000)

    return () => {
      window.clearInterval(interval)
      window.clearTimeout(timeout)
    }
  }, [matrixActive])

  function executeCommand(value = command) {
    const input = value.trim()

    if (!input) return

    const normalized = input.replace(/^sudo\s+/, '').toLowerCase()

    setCommandHistory(previous => [...previous, input])
    setHistoryIndex(-1)

    if (normalized === 'matrix') {
      setHistory(previous => [
        ...previous,
        `[ traprex@linux ~ ]$ ${input}`,
        'Iniciando sequência Matrix...',
        '',
      ])

      setCommand('')
      setMatrixActive(true)
      return
    }

    let output = ''

    switch (normalized) {
      case 'help':
        output = commands.join('\n')
        break

      case 'whoami':
        output = 'traprex'
        break

      case 'neofetch':
        output = `
       .--.
      |o_o |
      |:_/ |
     //   \\ \\
    (|     | )
   /'\\_   _/ \`\\
   \\___)=(___/

    traprex@linux
    -------------------------
    OS: TrapRex Linux
    Edition: Developer Edition
    User: Thomas Henrique
    Shell: TrapRex Terminal
    Language: TypeScript
    Framework: React
    Theme: Retro Green
    Mascot: Tux Linux
    Status: Online
`
        break

      case 'date':
        output = new Date().toLocaleString('pt-BR')
        break

      case 'ls':
        output = `
about/
experience/
skills/
projects/
resume/
terminal/
contact/
`
        break

      case 'about':
        output =
          'Thomas Henrique Ferreira | Estudante de Desenvolvimento Full Stack | Campinas - SP'
        break

      case 'skills':
        output =
          'Python | Java | JavaScript | TypeScript | React | FastAPI | SQL | PostgreSQL | Git | Linux'
        break

      case 'projects':
        output =
          'Sistema de E-commerce | Automação com Python | Gerador de Chamados'
        break

      case 'experience':
        output =
          '3Corp — Analista de Suporte Pleno (2026 - Atual)\nVia Connect — Analista de Suporte CFTV (2023 - 2025)'
        break

      case 'clear':
        setHistory(welcomeMessage)
        setCommand('')
        setSelectedIndex(0)
        setHistoryIndex(-1)
        setMatrixActive(false)
        return

      default:
        output = `Comando não encontrado: ${input}. Digite sudo help.`
    }

    setHistory(previous => [
      ...previous,
      `[ traprex@linux ~ ]$ ${input}`,
      ...output.split('\n'),
      '',
    ])

    setCommand('')
    setSelectedIndex(0)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault()

      if (suggestions.length > 0) {
        executeCommand(suggestions[selectedIndex])
      } else {
        executeCommand()
      }
    }

    if (event.key === 'ArrowDown' && suggestions.length > 0) {
      event.preventDefault()
      setSelectedIndex(index => (index + 1) % suggestions.length)
    }

    if (event.key === 'ArrowUp' && suggestions.length > 0) {
      event.preventDefault()
      setSelectedIndex(index =>
        index <= 0 ? suggestions.length - 1 : index - 1
      )
    }

    if (event.key === 'ArrowUp' && suggestions.length === 0) {
      if (commandHistory.length === 0) return

      event.preventDefault()

      const newIndex =
        historyIndex === -1
          ? commandHistory.length - 1
          : Math.max(0, historyIndex - 1)

      setHistoryIndex(newIndex)
      setCommand(commandHistory[newIndex])
    }

    if (event.key === 'ArrowDown' && suggestions.length === 0) {
      if (historyIndex === -1) return

      event.preventDefault()

      const newIndex = historyIndex + 1

      if (newIndex >= commandHistory.length) {
        setHistoryIndex(-1)
        setCommand('')
      } else {
        setHistoryIndex(newIndex)
        setCommand(commandHistory[newIndex])
      }
    }
  }

  return (
    <section className="terminal-app">
      {matrixActive ? (
        <div className="matrix-screen">
          {matrixLines.map((line, index) => (
            <div className="matrix-column" key={index}>
              {line}
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="terminal-output">
            {history.map((line, index) => (
              <div className="terminal-line" key={index}>
                {line}
              </div>
            ))}
          </div>

          {command.trim().length > 0 && suggestions.length > 0 && (
            <div className="terminal-suggestions">
              {suggestions.map((item, index) => (
                <div
                  key={item}
                  className={`terminal-suggestion ${
                    selectedIndex === index ? 'selected' : ''
                  }`}
                  onClick={() => executeCommand(item)}
                >
                  {selectedIndex === index ? '➜ ' : '  '}
                  {item}
                </div>
              ))}
            </div>
          )}

          <div className="terminal-input-line">
            <span>[ traprex@linux ~ ]$</span>

            <input
              autoFocus
              value={command}
              onChange={event => {
                setCommand(event.target.value)
                setSelectedIndex(0)
                setHistoryIndex(-1)
              }}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              autoComplete="off"
            />
          </div>
        </>
      )}
    </section>
  )
}
