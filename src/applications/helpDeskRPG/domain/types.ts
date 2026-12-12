
export type IncidentKind =
  | 'OLT_CONFIGURATION'
  | 'FIBER_BREAK'
  | 'UNKNOWN'

export type TicketQueue =
  | 'PROTOCOLO'
  | 'EVENTO'
  | 'NÃO CLASSIFICADO'

export type TicketPriority =
  | 'BAIXA'
  | 'MÉDIA'
  | 'ALTA'
  | 'CRÍTICA'

export type TicketStatus =
  | 'ABERTO'
  | 'EM_ATENDIMENTO'
  | 'AGUARDANDO_USUARIO'
  | 'AGUARDANDO_CAMPO'
  | 'RESOLVIDO'
  | 'CANCELADO'

export type WorkflowStage =
  | 'RECEIVED'
  | 'ANALYZING'
  | 'CONFIGURING'
  | 'VALIDATING'
  | 'DISPATCHED'
  | 'UNCLASSIFIED'
  | 'COMPLETED'

export type LogLevel =
  | 'INFO'
  | 'WARNING'
  | 'ERROR'

export type LogActor =
  | 'SYSTEM'
  | 'ZABBIX'
  | 'NOC_ANALYST'

export interface IncomingIncident {
  id: string
  source: 'ZABBIX_SIMULATOR'
  kind: IncidentKind
  hostName: string
  subject: string
  message: string
  rawQueue?: string
  pop?: string
  priority: TicketPriority
  occurredAt: string
}

export interface TicketComment {
  id: string
  message: string
  source: LogActor
  createdAt: string
}

export interface NocTicket {
  id: string
  incidentKind: IncidentKind
  hostName: string
  subject: string
  description: string
  queue: TicketQueue
  pop: string
  priority: TicketPriority
  status: TicketStatus
  workflow: WorkflowStage
  assignedTeam: string
  serviceOrderId?: string
  comments: TicketComment[]
  createdAt: string
  updatedAt: string
}

export interface OperationLog {
  id: string
  ticketId?: string
  level: LogLevel
  actor: LogActor
  message: string
  createdAt: string
}

export interface NocState {
  tickets: NocTicket[]
  logs: OperationLog[]
  nextTicketNumber: number
}

export interface IncidentResult {
  state: NocState
  outcome: 'CREATED' | 'UPDATED'
  ticketId: string
}
