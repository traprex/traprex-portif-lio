
import type { IncomingIncident } from '../domain/types'

export interface ScheduledIncident {
  delayMs: number
  description: string
  incident: IncomingIncident
}

export function createDemoScenario(
  startAt: number = Date.now()
): ScheduledIncident[] {
  let elapsed = 0

  const createTimestamp = (delay: number): string => {
    elapsed += delay
    return new Date(startAt + elapsed).toISOString()
  }

  return [
    {
      delayMs: 2000,
      description: 'Alarme de configuração da OLT',

      incident: {
        id: 'DEMO-001',
        source: 'ZABBIX_SIMULATOR',
        kind: 'OLT_CONFIGURATION',
        hostName: 'OLT-CPS-01',
        subject: 'Falha de configuração - OLT-CPS-01',
        message:
          'Zabbix detectou inconsistência nos parâmetros de configuração da OLT.',
        rawQueue: 'PROTOCOLO',
        pop: 'CAMPINAS',
        priority: 'ALTA',
        occurredAt: createTimestamp(2000),
      },
    },

    {
      delayMs: 6000,
      description: 'Atualização do alarme da mesma OLT',

      incident: {
        id: 'DEMO-002',
        source: 'ZABBIX_SIMULATOR',
        kind: 'OLT_CONFIGURATION',
        hostName: 'OLT-CPS-01',
        subject: 'Falha de configuração - OLT-CPS-01',
        message:
          'Novo evento recebido: parâmetros da OLT continuam apresentando inconsistência.',
        rawQueue: 'PROTOCOLO',
        pop: 'CAMPINAS',
        priority: 'ALTA',
        occurredAt: createTimestamp(6000),
      },
    },

    {
      delayMs: 7000,
      description: 'Alarme de rompimento de fibra',

      incident: {
        id: 'DEMO-003',
        source: 'ZABBIX_SIMULATOR',
        kind: 'FIBER_BREAK',
        hostName: 'ENLACE-CPS-POP-CENTRO',
        subject: 'Possível rompimento de fibra - POP CENTRO',
        message:
          'Perda de comunicação no enlace. Necessária análise e possível atendimento externo.',
        rawQueue: 'EVENTO',
        pop: 'CAMPINAS - CENTRO',
        priority: 'CRÍTICA',
        occurredAt: createTimestamp(7000),
      },
    },

    {
      delayMs: 7000,
      description: 'Evento sem classificação',

      incident: {
        id: 'DEMO-004',
        source: 'ZABBIX_SIMULATOR',
        kind: 'UNKNOWN',
        hostName: 'SW-CPS-02',
        subject: 'Evento sem classificação - SW-CPS-02',
        message:
          'Equipamento apresentou um evento ainda não classificado pelo sistema.',
        rawQueue: 'OPERACAO',
        pop: 'CAMPINAS',
        priority: 'MÉDIA',
        occurredAt: createTimestamp(7000),
      },
    },
  ]
}
