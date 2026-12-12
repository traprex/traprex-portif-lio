
import { useEffect, useRef, useState } from 'react'
import Phaser from 'phaser'

import { OfficeScene } from './scenes/officescene'
import { createDemoScenario } from './services/zabbixSimulator'

import {
  advanceOltWorkflow,
  createInitialNocState,
  processIncident,
} from './services/incidentEngine'

import type {
  NocState,
  TicketStatus,
} from './domain/types'

import './helpdesk-rpg.css'

const STATUS_LABELS: Record<TicketStatus, string> = {
  ABERTO: 'Aberto',
  EM_ATENDIMENTO: 'Em atendimento',
  AGUARDANDO_USUARIO: 'Aguardando usuário',
  AGUARDANDO_CAMPO: 'Aguardando campo',
  RESOLVIDO: 'Resolvido',
  CANCELADO: 'Cancelado',
}

function formatTime(date: string): string {
  return new Date(date).toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

export default function HelpDeskRPG() {
  const gameContainerRef = useRef<HTMLDivElement>(null)
  const stateRef = useRef<NocState | null>(null)

  const [nocState, setNocState] = useState<NocState>(
    () => createInitialNocState()
  )

  const [simulationStatus, setSimulationStatus] =
    useState('INICIALIZANDO')

  const [currentAction, setCurrentAction] = useState(
    'Aguardando inicialização do monitoramento.'
  )

  const [lastEvent, setLastEvent] = useState(
    'Nenhum evento recebido.'
  )

  useEffect(() => {
    const parent = gameContainerRef.current

    if (!parent) return

    let cancelled = false
    const timers: number[] = []

    const initialState = createInitialNocState()

    stateRef.current = initialState
    setNocState(initialState)
    setSimulationStatus('EM EXECUÇÃO')

    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent,
      width: 960,
      height: 540,
      backgroundColor: '#111827',
      pixelArt: true,
      render: {
        antialias: false,
        roundPixels: true,
      },
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      scene: [OfficeScene],
    })

    const publishState = (nextState: NocState) => {
      if (cancelled) return

      stateRef.current = nextState
      setNocState(nextState)
    }

    const schedule = (
      callback: () => void,
      delay: number
    ) => {
      const timer = window.setTimeout(() => {
        if (!cancelled) callback()
      }, delay)

      timers.push(timer)
    }

    // Fluxo automático de configuração da OLT.
    const advanceOlt = (ticketId: string) => {
      if (cancelled) return

      const previousState = stateRef.current

      if (!previousState) return

      const nextState = advanceOltWorkflow(
        previousState,
        ticketId
      )

      if (nextState === previousState) return

      publishState(nextState)

      const ticket = nextState.tickets.find(
        (item) => item.id === ticketId
      )

      if (!ticket) return

      const message =
        ticket.comments[ticket.comments.length - 1]?.message ??
        'Atualização do atendimento.'

      setCurrentAction(message)

      game.events.emit('noc:workflow', {
        ticketId: ticket.id,
        hostName: ticket.hostName,
        workflow: ticket.workflow,
        message,
      })

      if (ticket.workflow !== 'COMPLETED') {
        schedule(
          () => advanceOlt(ticketId),
          4000
        )
      }
    }

    // Processamento dos alarmes simulados.
    const receiveIncident = (
      event: ReturnType<
        typeof createDemoScenario
      >[number]['incident']
    ) => {
      if (cancelled) return

      const currentState = stateRef.current

      if (!currentState) return

      try {
        const result = processIncident(
          currentState,
          event
        )

        publishState(result.state)

        const ticket = result.state.tickets.find(
          (item) => item.id === result.ticketId
        )

        if (!ticket) return

        setLastEvent(
          `${event.hostName} — ${event.subject}`
        )

        setCurrentAction(
          result.outcome === 'CREATED'
            ? `Chamado ${ticket.id} criado com sucesso.`
            : `Evento associado ao chamado ${ticket.id}.`
        )

        // Atualiza a janela do jogo.
        game.events.emit('noc:incident', {
          incidentKind: event.kind,
          hostName: event.hostName,
          ticketId: result.ticketId,
          outcome: result.outcome,
          subject: event.subject,
        })

        // Inicia o atendimento da OLT somente
        // quando um novo chamado for criado.
        if (
          event.kind === 'OLT_CONFIGURATION' &&
          result.outcome === 'CREATED'
        ) {
          schedule(
            () => advanceOlt(result.ticketId),
            4000
          )
        }
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : 'Erro desconhecido.'

        setCurrentAction(
          `Falha no processamento: ${message}`
        )

        setSimulationStatus('ERRO')
      }
    }

    // Executa o cenário automático.
    const scenario = createDemoScenario()

    let elapsed = 0

    scenario.forEach((item) => {
      elapsed += item.delayMs

      schedule(() => {
        receiveIncident(item.incident)
      }, elapsed)
    })

    schedule(() => {
      setSimulationStatus('CICLO CONCLUÍDO')
      setCurrentAction(
        'Todos os eventos programados foram processados.'
      )
    }, elapsed + 1000)

    return () => {
      cancelled = true

      timers.forEach((timer) => {
        window.clearTimeout(timer)
      })

      stateRef.current = null

      game.destroy(true)
    }
  }, [])

  // Indicadores.
  const activeTickets = nocState.tickets.filter(
    (ticket) =>
      ticket.status !== 'RESOLVIDO' &&
      ticket.status !== 'CANCELADO'
  )

  const resolvedTickets = nocState.tickets.filter(
    (ticket) => ticket.status === 'RESOLVIDO'
  )

  const serviceOrders = nocState.tickets.filter(
    (ticket) => Boolean(ticket.serviceOrderId)
  )

  const recentLogs = [...nocState.logs]
    .reverse()
    .slice(0, 7)

  const recentTickets = nocState.tickets.slice(0, 5)

  return (
    <article className="helpdesk-rpg-app">

      {/* CABEÇALHO PRINCIPAL */}

      <header className="noc-topbar">

        <div className="noc-brand-area">
          <div className="noc-brand-icon">N</div>

          <div>
            <strong>TRAPREX NETWORK OPERATIONS</strong>
            <small>HelpDesk NOC Simulator</small>
          </div>
        </div>

        <div className="noc-system-status">
          <span className="noc-status-indicator" />
          {simulationStatus}
        </div>

      </header>

      {/* INDICADORES OPERACIONAIS */}

      <section className="noc-metrics">

        <div className="noc-metric">
          <span>TOTAL DE CHAMADOS</span>
          <strong>{nocState.tickets.length}</strong>
          <small>Registros processados</small>
        </div>

        <div className="noc-metric">
          <span>CHAMADOS ATIVOS</span>
          <strong>{activeTickets.length}</strong>
          <small>Em atendimento ou pendentes</small>
        </div>

        <div className="noc-metric">
          <span>RESOLVIDOS</span>
          <strong>{resolvedTickets.length}</strong>
          <small>Atendimentos concluídos</small>
        </div>

        <div className="noc-metric">
          <span>ORDENS DE SERVIÇO</span>
          <strong>{serviceOrders.length}</strong>
          <small>Encaminhamentos externos</small>
        </div>

      </section>

      {/* DUAS JANELAS PRINCIPAIS */}

      <section className="noc-windows">

        {/* JANELA 01 - MONITORAMENTO */}

        <section className="noc-window monitor-window">

          <header className="noc-window-titlebar">

            <div className="window-controls">
              <span className="window-dot red" />
              <span className="window-dot yellow" />
              <span className="window-dot green" />
            </div>

            <div className="window-title">
              <span>◈</span>
              NOC MONITOR
            </div>

            <span className="window-indicator">
              ● SYSTEM
            </span>

          </header>

          <div className="monitor-window-content">

            {/* ATIVIDADE ATUAL */}

            <section className="monitor-current">

              <div className="monitor-section-title">
                <span>OPERAÇÃO ATUAL</span>
                <span className="live-indicator">● LIVE</span>
              </div>

              <p className="monitor-current-message">
                {currentAction}
              </p>

              <div className="monitor-last-event">
                <span>ÚLTIMO EVENTO</span>
                <p>{lastEvent}</p>
              </div>

            </section>

            {/* FILAS */}

            <section className="monitor-queues">

              <div className="monitor-section-title">
                <span>RESUMO OPERACIONAL</span>
              </div>

              <div className="queue-grid">

                <div className="queue-item">
                  <span>PROTOCOLO</span>
                  <strong>
                    {nocState.tickets.filter(
                      (ticket) => ticket.queue === 'PROTOCOLO'
                    ).length}
                  </strong>
                </div>

                <div className="queue-item">
                  <span>EVENTO</span>
                  <strong>
                    {nocState.tickets.filter(
                      (ticket) => ticket.queue === 'EVENTO'
                    ).length}
                  </strong>
                </div>

                <div className="queue-item">
                  <span>NÃO CLASSIFICADO</span>
                  <strong>
                    {nocState.tickets.filter(
                      (ticket) =>
                        ticket.queue === 'NÃO CLASSIFICADO'
                    ).length}
                  </strong>
                </div>

              </div>

            </section>

            {/* HISTÓRICO */}

            <section className="monitor-logs">

              <div className="monitor-section-title">
                <span>EVENT LOG</span>
                <span>{recentLogs.length} eventos</span>
              </div>

              <div className="monitor-log-list">

                {recentLogs.length === 0 ? (
                  <div className="monitor-empty">
                    Aguardando eventos do Zabbix...
                  </div>
                ) : (
                  recentLogs.map((log) => (
                    <div
                      className="monitor-log"
                      key={log.id}
                    >

                      <span className="log-time">
                        {formatTime(log.createdAt)}
                      </span>

                      <div className="log-content">
                        <strong>{log.actor}</strong>
                        <p>{log.message}</p>

                        {log.ticketId && (
                          <small>{log.ticketId}</small>
                        )}
                      </div>

                    </div>
                  ))
                )}

              </div>

            </section>

            {/* CHAMADOS RECENTES */}

            <section className="monitor-tickets">

              <div className="monitor-section-title">
                <span>CHAMADOS RECENTES</span>
                <span>{nocState.tickets.length} total</span>
              </div>

              {recentTickets.length === 0 ? (
                <div className="monitor-empty">
                  Nenhum chamado registrado.
                </div>
              ) : (
                recentTickets.map((ticket) => (
                  <article
                    className="monitor-ticket"
                    key={ticket.id}
                  >

                    <div className="monitor-ticket-heading">
                      <strong>{ticket.id}</strong>

                      <span
                        className={`ticket-badge status-${ticket.status.toLowerCase()}`}
                      >
                        {STATUS_LABELS[ticket.status]}
                      </span>
                    </div>

                    <p>{ticket.subject}</p>

                    <div className="monitor-ticket-details">
                      <span>{ticket.hostName}</span>
                      <span>{ticket.queue}</span>
                      <span>{ticket.priority}</span>
                    </div>

                    <small>
                      EQUIPE: {ticket.assignedTeam}
                      {ticket.serviceOrderId &&
                        ` · ${ticket.serviceOrderId}`}
                    </small>

                  </article>
                ))
              )}

            </section>

          </div>

          <footer className="noc-window-footer">
            <span>● MONITORAMENTO OPERACIONAL</span>
            <span>TRAPREX NOC</span>
          </footer>

        </section>

        {/* JANELA 02 - JOGO */}

        <section className="noc-window game-window">

          <header className="noc-window-titlebar">

            <div className="window-controls">
              <span className="window-dot red" />
              <span className="window-dot yellow" />
              <span className="window-dot green" />
            </div>

            <div className="window-title">
              <span>▣</span>
              NOC ENVIRONMENT
            </div>

            <span className="window-indicator">
              PIXEL ART
            </span>

          </header>

          <div className="game-window-content">

            <div className="game-toolbar">
              <div>
                <strong>NETWORK OPERATIONS CENTER</strong>
                <small>Ambiente virtual de monitoramento</small>
              </div>

              <span className="game-online">
                ● ONLINE
              </span>
            </div>

            <div className="noc-game-viewport">
              <div
                ref={gameContainerRef}
                className="helpdesk-rpg-canvas"
              />
            </div>

            <div className="game-information">

              <div>
                <span>FUNCIONÁRIO</span>
                <strong>Analista NOC</strong>
              </div>

              <div>
                <span>AMBIENTE</span>
                <strong>Sala de monitoramento</strong>
              </div>

              <div>
                <span>SIMULAÇÃO</span>
                <strong>Automática</strong>
              </div>

            </div>

            <div className="game-description">
              O ambiente visual representa o trabalho do analista
              durante o recebimento, diagnóstico e tratamento
              dos incidentes de rede.
            </div>

          </div>

          <footer className="noc-window-footer">
            <span>● PHASER ENGINE</span>
            <span>HELPDESK RPG</span>
          </footer>

        </section>

      </section>

      {/* RODAPÉ */}

      <footer className="helpdesk-rpg-statusbar">
        <span>● NOC SIMULATOR ONLINE</span>
        <span>TRAPREX OS · DEVELOPER EDITION</span>
      </footer>

    </article>
  )
}
