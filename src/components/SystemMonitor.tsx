
import { useEffect, useState } from 'react'
import '../styles/system-monitor.css'

export default function SystemMonitor() {
  const [now, setNow] = useState(new Date())
  const [cpu, setCpu] = useState(18)
  const [ram, setRam] = useState(42)

  useEffect(() => {
    const clock = setInterval(() => {
      setNow(new Date())
    }, 1000)

    const monitor = setInterval(() => {
      setCpu(Math.floor(Math.random() * 35) + 8)
      setRam(Math.floor(Math.random() * 15) + 38)
    }, 3000)

    return () => {
      clearInterval(clock)
      clearInterval(monitor)
    }
  }, [])

  const time = now.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

  const date = now.toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

  return (
    <aside className="system-monitor">
      <div className="monitor-header">
        <span className="monitor-led" />
        <strong>SYSTEM MONITOR</strong>
        <span className="monitor-version">v1.0</span>
      </div>

      <div className="monitor-clock">
        <span className="monitor-time">{time}</span>
        <span className="monitor-date">{date}</span>
      </div>

      <div className="monitor-divider" />

      <div className="monitor-system">
        <div>
          <span className="monitor-label">SYSTEM</span>
          <strong>TrapRex Linux</strong>
        </div>
        <div>
          <span className="monitor-label">EDITION</span>
          <strong>Developer Edition</strong>
        </div>
        <div>
          <span className="monitor-label">KERNEL</span>
          <strong>TRX-2006</strong>
        </div>
      </div>

      <div className="monitor-divider" />

      <div className="monitor-resource">
        <div className="monitor-resource-heading">
          <span>CPU USAGE</span>
          <strong>{cpu}%</strong>
        </div>
        <div className="monitor-progress">
          <div
            className="monitor-progress-fill"
            style={{ width: `${cpu}%` }}
          />
        </div>
      </div>

      <div className="monitor-resource">
        <div className="monitor-resource-heading">
          <span>MEMORY RAM</span>
          <strong>{ram}%</strong>
        </div>
        <div className="monitor-progress">
          <div
            className="monitor-progress-fill"
            style={{ width: `${ram}%` }}
          />
        </div>
      </div>

      <div className="monitor-divider" />

      <div className="monitor-connection">
        <span className="connection-indicator" />
        <span>NETWORK STATUS</span>
        <strong>CONNECTED</strong>
      </div>

      <div className="monitor-footer">
        TRAPREX OS © 2026
      </div>
    </aside>
  )
}
