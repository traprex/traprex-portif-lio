
import type {
  IncomingIncident,
  IncidentResult,
  NocState,
  NocTicket,
  OperationLog,
  TicketComment,
  TicketQueue,
  TicketStatus,
  WorkflowStage,
} from '../domain/types'

// Status considerados ativos para deduplicação.
const ACTIVE_STATUSES: TicketStatus[] = [
  'ABERTO',
  'EM_ATENDIMENTO',
  'AGUARDANDO_USUARIO',
  'AGUARDANDO_CAMPO',
]

// Cria o estado inicial do NOC.
export function createInitialNocState(): NocState {
  return {
    tickets: [],
    logs: [],
    nextTicketNumber: 1001,
  }
}

// Normaliza o hostname.
function normalizeHost(value: string): string {
  return value.trim().toUpperCase()
}

// Classifica a fila conforme as regras do webhook.
export function normalizeQueue(
  rawQueue?: string
): TicketQueue {
  const queue = rawQueue?.trim().toUpperCase()

  if (queue === 'PROTOCOLO') return 'PROTOCOLO'

  if (queue === 'EVENTO') return 'EVENTO'

  return 'NÃO CLASSIFICADO'
}

// Verifica se o chamado ainda está ativo.
function isActive(ticket: NocTicket): boolean {
  return ACTIVE_STATUSES.includes(ticket.status)
}

// Cria um registro de histórico.
function createLog(
  number: number,
  ticketId: string,
  message: string,
  actor: OperationLog['actor'],
  level: OperationLog['level'],
  createdAt: string
): OperationLog {
  return {
    id: `LOG-${number}`,
    ticketId,
    message,
    actor,
    level,
    createdAt,
  }
}

// Procura chamado ativo do mesmo equipamento e fila.
export function findActiveTicket(
  state: NocState,
  hostName: string,
  queue: TicketQueue
): NocTicket | undefined {
  const normalizedHost = normalizeHost(hostName)

  return state.tickets.find((ticket) => {
    return (
      normalizeHost(ticket.hostName) === normalizedHost &&
      ticket.queue === queue &&
      isActive(ticket)
    )
  })
}

// Processa um novo evento recebido pelo NOC.
export function processIncident(
  state: NocState,
  event: IncomingIncident
): IncidentResult {
  if (
    !event.hostName.trim() ||
    !event.subject.trim() ||
    !event.message.trim()
  ) {
    throw new Error(
      'Evento inválido: hostname, assunto e mensagem são obrigatórios.'
    )
  }

  const queue = normalizeQueue(event.rawQueue)
  const occurredAt = event.occurredAt

  // Verifica se já existe chamado ativo.
  const existingTicket = findActiveTicket(
    state,
    event.hostName,
    queue
  )

  // CASO 1: chamado existente.
  // Adiciona comentário sem criar outro chamado.
  if (existingTicket) {
    const comment: TicketComment = {
      id: `COMMENT-${existingTicket.comments.length + 1}`,
      message: event.message.trim(),
      source: 'ZABBIX',
      createdAt: occurredAt,
    }

    const updatedTicket: NocTicket = {
      ...existingTicket,
      updatedAt: occurredAt,
      comments: [
        ...existingTicket.comments,
        comment,
      ],
    }

    const log = createLog(
      state.logs.length + 1,
      existingTicket.id,
      `Novo evento recebido para ${event.hostName}. Comentário adicionado ao chamado existente.`,
      'ZABBIX',
      'INFO',
      occurredAt
    )

    return {
      state: {
        ...state,
        tickets: state.tickets.map((ticket) =>
          ticket.id === existingTicket.id
            ? updatedTicket
            : ticket
        ),
        logs: [...state.logs, log],
      },
      outcome: 'UPDATED',
      ticketId: existingTicket.id,
    }
  }

  // CASO 2: nenhum chamado ativo encontrado.
  // Cria um novo chamado.
  const ticketNumber = state.nextTicketNumber
  const ticketId = `HD-${ticketNumber}`

  let status: TicketStatus = 'ABERTO'
  let workflow: WorkflowStage = 'UNCLASSIFIED'
  let assignedTeam = 'TRIAGEM NOC'
  let serviceOrderId: string | undefined

  // Incidente de configuração de OLT.
  if (event.kind === 'OLT_CONFIGURATION') {
    status = 'EM_ATENDIMENTO'
    workflow = 'ANALYZING'
    assignedTeam = 'ANALISTA NOC'
  }

  // Incidente de rompimento de fibra.
  if (event.kind === 'FIBER_BREAK') {
    status = 'AGUARDANDO_CAMPO'
    workflow = 'DISPATCHED'
    assignedTeam = 'TÉCNICO DE CAMPO'
    serviceOrderId = `OS-${ticketNumber}`
  }

  // Evento sem classificação específica.
  if (event.kind === 'UNKNOWN') {
    status = 'ABERTO'
    workflow = 'UNCLASSIFIED'
    assignedTeam = 'TRIAGEM NOC'
  }

  const ticket: NocTicket = {
    id: ticketId,
    incidentKind: event.kind,
    hostName: event.hostName.trim(),
    subject: event.subject.trim(),
    description: event.message.trim(),
    queue,
    pop: event.pop?.trim() || 'NÃO INFORMADO',
    priority: event.priority,
    status,
    workflow,
    assignedTeam,
    serviceOrderId,
    comments: [
      {
        id: 'COMMENT-1',
        message: event.message.trim(),
        source: 'ZABBIX',
        createdAt: occurredAt,
      },
    ],
    createdAt: occurredAt,
    updatedAt: occurredAt,
  }

  // Registra as primeiras operações.
  const newLogs: OperationLog[] = [
    createLog(
      state.logs.length + 1,
      ticketId,
      `Alarme recebido do equipamento ${event.hostName}.`,
      'ZABBIX',
      'WARNING',
      occurredAt
    ),

    createLog(
      state.logs.length + 2,
      ticketId,
      `Evento classificado na fila ${queue}.`,
      'SYSTEM',
      'INFO',
      occurredAt
    ),
  ]

  // Define automaticamente a ação do analista.
  const routingMessage =
    event.kind === 'OLT_CONFIGURATION'
      ? 'Analista NOC designado. Diagnóstico da configuração da OLT iniciado.'
      : event.kind === 'FIBER_BREAK'
        ? `Analista NOC encaminhou a ordem de serviço ${serviceOrderId} ao técnico de campo.`
        : 'Evento sem classificação específica. Encaminhado para triagem NOC.'

  const routingLevel: OperationLog['level'] =
    event.kind === 'UNKNOWN' ? 'WARNING' : 'INFO'

  newLogs.push(
    createLog(
      state.logs.length + 3,
      ticketId,
      routingMessage,
      'NOC_ANALYST',
      routingLevel,
      occurredAt
    )
  )

  return {
    state: {
      tickets: [ticket, ...state.tickets],
      logs: [...state.logs, ...newLogs],
      nextTicketNumber: ticketNumber + 1,
    },
    outcome: 'CREATED',
    ticketId,
  }
}

// Avança uma etapa do atendimento de configuração da OLT.
export function advanceOltWorkflow(
  state: NocState,
  ticketId: string,
  occurredAt: string = new Date().toISOString()
): NocState {
  const ticket = state.tickets.find(
    (item) => item.id === ticketId
  )

  if (
    !ticket ||
    ticket.incidentKind !== 'OLT_CONFIGURATION'
  ) {
    return state
  }

  // Não permite avançar chamados encerrados.
  if (
    ticket.status === 'RESOLVIDO' ||
    ticket.status === 'CANCELADO'
  ) {
    return state
  }

  // Define a próxima etapa do atendimento.
  const nextSteps: Partial<
    Record<WorkflowStage, WorkflowStage>
  > = {
    ANALYZING: 'CONFIGURING',
    CONFIGURING: 'VALIDATING',
    VALIDATING: 'COMPLETED',
  }

  const nextWorkflow = nextSteps[ticket.workflow]

  if (!nextWorkflow) {
    return state
  }

  const messages: Record<WorkflowStage, string> = {
    RECEIVED: 'Evento recebido pelo NOC.',
    ANALYZING: 'Analista iniciou o diagnóstico.',
    CONFIGURING:
      'Analista está executando a correção simulada da configuração da OLT.',
    VALIDATING:
      'Configuração aplicada. Validando a conectividade do equipamento.',
    DISPATCHED:
      'Ordem de serviço encaminhada ao técnico de campo.',
    UNCLASSIFIED:
      'Evento aguardando classificação.',
    COMPLETED:
      'Validação concluída. Equipamento normalizado e chamado resolvido.',
  }

  const message = messages[nextWorkflow]

  const newStatus: TicketStatus =
    nextWorkflow === 'COMPLETED'
      ? 'RESOLVIDO'
      : 'EM_ATENDIMENTO'

  const updatedTicket: NocTicket = {
    ...ticket,
    workflow: nextWorkflow,
    status: newStatus,
    updatedAt: occurredAt,
    comments: [
      ...ticket.comments,
      {
        id: `COMMENT-${ticket.comments.length + 1}`,
        message,
        source: 'NOC_ANALYST',
        createdAt: occurredAt,
      },
    ],
  }

  const log = createLog(
    state.logs.length + 1,
    ticketId,
    message,
    'NOC_ANALYST',
    'INFO',
    occurredAt
  )

  return {
    ...state,
    tickets: state.tickets.map((item) =>
      item.id === ticketId ? updatedTicket : item
    ),
    logs: [...state.logs, log],
  }
}
