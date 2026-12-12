
import Phaser from 'phaser'
import { createNocAnalystSprite } from './nocAnalystSprite'

interface NocIncidentEvent {
  incidentKind: string
  hostName: string
  ticketId: string
  outcome: string
  subject: string
}

interface NocWorkflowEvent {
  ticketId: string
  hostName: string
  workflow: string
  message: string
}

export class OfficeScene extends Phaser.Scene {
  private analyst!: Phaser.GameObjects.Sprite
  private primaryMonitor!: Phaser.GameObjects.Rectangle
  private screenLabel!: Phaser.GameObjects.Text
  private activityText!: Phaser.GameObjects.Text
  private hostText!: Phaser.GameObjects.Text
  private statusText!: Phaser.GameObjects.Text

  private statusLeds: Phaser.GameObjects.Rectangle[] = []
  private agents: Phaser.GameObjects.Sprite[] = []
  private activityTimer?: Phaser.Time.TimerEvent

  constructor() {
    super({ key: 'OfficeScene' })
  }

  create(): void {
    this.drawEnvironment()
    this.createWorkstation()
    this.createAgentStations()
    this.createAnalyst()
    this.createStatusPanel()

    this.startIdleAnimation()

    this.game.events.on(
      'noc:incident',
      this.handleIncident,
      this
    )

    this.game.events.on(
      'noc:workflow',
      this.handleWorkflow,
      this
    )

    this.events.once(
      Phaser.Scenes.Events.SHUTDOWN,
      this.shutdown,
      this
    )
  }

  // ==========================================
  // AMBIENTE NOC
  // ==========================================

  private drawEnvironment(): void {
    const graphics = this.add.graphics()

    // Piso principal
    graphics.fillStyle(0x263746)
    graphics.fillRect(0, 0, 960, 540)

    // Textura do piso
    for (let y = 32; y < 540; y += 32) {
      for (let x = 0; x < 960; x += 32) {
        const color =
          (x / 32 + y / 32) % 2 === 0
            ? 0x304956
            : 0x293f4c

        graphics.fillStyle(color)
        graphics.fillRect(x, y, 32, 32)
      }
    }

    // Paredes externas
    graphics.fillStyle(0x172a36)
    graphics.fillRect(0, 0, 960, 30)
    graphics.fillRect(0, 0, 18, 540)
    graphics.fillRect(942, 0, 18, 540)

    graphics.lineStyle(3, 0x607d8b)
    graphics.strokeRect(8, 8, 944, 524)

    this.add.text(
      35,
      12,
      'NETWORK OPERATIONS CENTER',
      {
        fontFamily: 'monospace',
        fontSize: '12px',
        color: '#b8e1dd',
      }
    ).setDepth(10)

    this.drawWallMonitors()
    this.drawServerRack(100, 275)
    this.drawServerRack(195, 275)

    this.add.text(
      65,
      355,
      'INFRAESTRUTURA',
      {
        fontFamily: 'monospace',
        fontSize: '10px',
        color: '#b8e1dd',
      }
    )

    this.add.text(
      675,
      355,
      'MONITORAMENTO',
      {
        fontFamily: 'monospace',
        fontSize: '10px',
        color: '#b8e1dd',
      }
    )
  }

  private drawWallMonitors(): void {
    const positions = [510, 665, 820]

    positions.forEach((x, index) => {
      this.add.rectangle(
        x,
        125,
        135,
        92,
        0x111b27
      ).setStrokeStyle(3, 0x78909c)

      this.add.rectangle(
        x,
        122,
        119,
        74,
        0x173343
      )

      const colors = [
        0x49c5b0,
        0x7dd3fc,
        0x86efac,
      ]

      for (let i = 0; i < 5; i++) {
        const barHeight = 8 + ((i + index) % 3) * 8

        this.add.rectangle(
          x - 42 + i * 20,
          166 - barHeight / 2,
          10,
          barHeight,
          colors[index]
        )
      }

      this.add.text(
        x - 55,
        82,
        index === 0
          ? 'LINKS'
          : index === 1
            ? 'EQUIPAMENTOS'
            : 'ALARMES',
        {
          fontFamily: 'monospace',
          fontSize: '8px',
          color: '#9fb8c7',
        }
      )
    })
  }

  // ==========================================
  // RACKS DE SERVIDORES
  // ==========================================

  private drawServerRack(x: number, y: number): void {
    this.add.rectangle(
      x,
      y,
      78,
      145,
      0x121e29
    ).setStrokeStyle(3, 0x78909c)

    this.add.rectangle(
      x,
      y,
      67,
      135,
      0x1e2d3b
    )

    for (let i = 0; i < 5; i++) {
      const serverY = y - 52 + i * 25

      this.add.rectangle(
        x,
        serverY,
        60,
        19,
        0x263746
      ).setStrokeStyle(1, 0x607d8b)

      this.add.rectangle(
        x - 23,
        serverY,
        5,
        4,
        0x49c5b0
      )

      this.add.rectangle(
        x - 10,
        serverY,
        5,
        4,
        0x49c5b0
      )

      const led = this.add.rectangle(
        x + 20,
        serverY,
        5,
        4,
        0x49c5b0
      )

      this.statusLeds.push(led)
    }
  }

  // ==========================================
  // ESTAÇÃO DE TRABALHO
  // ==========================================

  private createWorkstation(): void {
    // Mesa
    this.add.rectangle(
      480,
      310,
      440,
      91,
      0x543b2b
    ).setStrokeStyle(3, 0xb38b5f)

    this.add.rectangle(
      480,
      303,
      420,
      73,
      0x8b6747
    )

    // Monitores
    const positions = [350, 435, 520, 605]

    positions.forEach((x) => {
      this.add.rectangle(
        x,
        222,
        76,
        71,
        0x101a25
      ).setStrokeStyle(3, 0x78909c)

      this.add.rectangle(
        x,
        221,
        64,
        57,
        0x183b4c
      )

      // Indicadores internos
      this.add.rectangle(
        x,
        201,
        44,
        2,
        0x49c5b0
      )

      this.add.rectangle(
        x - 15,
        214,
        10,
        3,
        0x49c5b0
      )

      this.add.rectangle(
        x + 5,
        214,
        25,
        3,
        0x7dd3fc
      )

      // Suporte
      this.add.rectangle(
        x,
        263,
        6,
        12,
        0x536879
      )
    })

    // Tela principal do sistema
    this.primaryMonitor = this.add.rectangle(
      435,
      221,
      64,
      57,
      0x245b63
    )

    this.screenLabel = this.add.text(
      435,
      201,
      'ZBX / ONLINE',
      {
        fontFamily: 'monospace',
        fontSize: '8px',
        color: '#86efac',
      }
    ).setOrigin(0.5)

    // Teclado e mouse
    this.add.rectangle(
      480,
      342,
      115,
      13,
      0x263238
    ).setStrokeStyle(1, 0x90a4ae)

    for (let i = 0; i < 10; i++) {
      this.add.rectangle(
        430 + i * 10,
        342,
        2,
        3,
        0x90a4ae
      )
    }

    this.add.ellipse(
      565,
      342,
      13,
      18,
      0x263238
    ).setStrokeStyle(1, 0x90a4ae)

    // Painel de controle
    this.add.rectangle(
      690,
      316,
      65,
      24,
      0x263746
    ).setStrokeStyle(2, 0x78909c)

    this.add.rectangle(
      674,
      316,
      5,
      5,
      0x49c5b0
    )

    this.add.rectangle(
      690,
      316,
      5,
      5,
      0x49c5b0
    )

    this.add.rectangle(
      706,
      316,
      5,
      5,
      0xfacc15
    )
  }

  // Estações secundárias: cada agente representa uma função do fluxo de suporte.
  private createAgentStations(): void {
    const stations = [
      { x: 275, y: 374, role: 'TRIAGEM', tint: 0xffc857 },
      { x: 700, y: 374, role: 'AUTOMAÇÃO', tint: 0x8be9fd },
    ]

    stations.forEach((station) => {
      this.add.rectangle(station.x, station.y - 27, 108, 12, 0x7d573c)
        .setStrokeStyle(2, 0xd0a16a)
        .setDepth(station.y - 30)

      this.add.rectangle(station.x, station.y - 44, 34, 25, 0x101a25)
        .setStrokeStyle(2, 0x8aa6b5)
        .setDepth(station.y - 45)

      this.add.rectangle(station.x, station.y - 44, 26, 17, 0x245b63)
        .setDepth(station.y - 46)

      const agent = createNocAnalystSprite(this, station.x, station.y)
        .setTint(station.tint)
        .setDepth(station.y)

      this.agents.push(agent)

      this.add.text(station.x, station.y + 48, station.role, {
        fontFamily: 'monospace',
        fontSize: '9px',
        color: '#fff1c7',
        backgroundColor: '#302452',
        padding: { x: 5, y: 3 },
        stroke: '#171222',
        strokeThickness: 3,
      }).setOrigin(0.5).setDepth(station.y + 2)

      this.add.text(station.x + 35, station.y - 66, '●', {
        fontFamily: 'monospace',
        fontSize: '14px',
        color: station.tint === 0xffc857 ? '#ffd166' : '#55e4dc',
      }).setDepth(station.y + 3)
    })
  }

  // ==========================================
  // ANALISTA
  // ==========================================

  private createAnalyst(): void {
    this.analyst = createNocAnalystSprite(
      this,
      480,
      374
    )

    this.analyst.setDepth(374)

    this.add.text(
      480,
      420,
      'ANALISTA NOC',
      {
        fontFamily: 'monospace',
        fontSize: '11px',
        color: '#e0f7fa',
        stroke: '#000000',
        strokeThickness: 3,
      }
    ).setOrigin(0.5).setDepth(420)
  }

  // ==========================================
  // PAINEL DE STATUS
  // ==========================================

  private createStatusPanel(): void {
    this.activityText = this.add.text(
      480,
      475,
      'AGUARDANDO EVENTOS DO MONITORAMENTO',
      {
        fontFamily: 'monospace',
        fontSize: '12px',
        color: '#8caebd',
        backgroundColor: '#172b39',
        padding: { x: 12, y: 8 },
        align: 'center',
        wordWrap: { width: 650 },
      }
    ).setOrigin(0.5).setDepth(30)

    this.hostText = this.add.text(
      480,
      505,
      'HOST: AGUARDANDO',
      {
        fontFamily: 'monospace',
        fontSize: '10px',
        color: '#94a3b8',
      }
    ).setOrigin(0.5).setDepth(30)

    this.statusText = this.add.text(
      480,
      65,
      'NOC ONLINE',
      {
        fontFamily: 'monospace',
        fontSize: '13px',
        color: '#86efac',
        backgroundColor: '#14291f',
        padding: { x: 10, y: 5 },
      }
    ).setOrigin(0.5).setDepth(30)
  }

  // ==========================================
  // ANIMAÇÕES
  // ==========================================

  private startIdleAnimation(): void {
    this.analyst.play('noc-analyst-idle')

    this.statusLeds.forEach((led, index) => {
      this.tweens.add({
        targets: led,
        alpha: { from: 1, to: 0.2 },
        duration: 450 + (index % 3) * 120,
        delay: index * 90,
        yoyo: true,
        repeat: -1,
      })
    })
  }

  private startTypingAnimation(): void {
    this.analyst.play('noc-analyst-typing')

    this.agents.forEach((agent) => agent.play('noc-analyst-typing'))

    this.tweens.killTweensOf(this.primaryMonitor)

    this.primaryMonitor.setAlpha(1)

    this.tweens.add({
      targets: this.primaryMonitor,
      alpha: 0.55,
      duration: 300,
      yoyo: true,
      repeat: -1,
    })
  }

  private stopTypingAnimation(): void {
    this.analyst.play('noc-analyst-idle')

    this.agents.forEach((agent) => agent.play('noc-analyst-idle'))

    this.tweens.killTweensOf(this.primaryMonitor)

    this.primaryMonitor.setAlpha(1)
  }

  // ==========================================
  // RECEBIMENTO DE ALARMES
  // ==========================================

  private handleIncident(payload: NocIncidentEvent): void {
    this.activityTimer?.remove()
    this.activityTimer = undefined

    this.hostText.setText(
      `HOST: ${payload.hostName} | ${payload.ticketId}`
    )

    if (payload.incidentKind === 'OLT_CONFIGURATION') {
      this.screenLabel.setText('OLT / CONFIG')
      this.screenLabel.setColor('#fde047')
      this.primaryMonitor.setFillStyle(0x57451f)

      this.statusText.setText('ALARME DE OLT')
      this.statusText.setColor('#fde047')

      this.showActivity(
        'ALARME OLT RECEBIDO - ANALISTA INICIANDO DIAGNOSTICO'
      )

      this.startTypingAnimation()

    } else if (payload.incidentKind === 'FIBER_BREAK') {
      this.screenLabel.setText('LINK / DOWN')
      this.screenLabel.setColor('#fca5a5')
      this.primaryMonitor.setFillStyle(0x592b32)

      this.statusText.setText('OS ENCAMINHADA')
      this.statusText.setColor('#fbbf24')

      this.showActivity(
        'ROMPIMENTO DETECTADO - ENCAMINHANDO ORDEM DE SERVICO'
      )

      this.startTypingAnimation()

      this.activityTimer = this.time.delayedCall(
        2800,
        () => {
          this.stopTypingAnimation()

          this.showActivity(
            'OS ENCAMINHADA - AGUARDANDO ATENDIMENTO DE CAMPO'
          )
        }
      )

    } else {
      this.screenLabel.setText('EVENT / CHECK')
      this.screenLabel.setColor('#fde047')
      this.primaryMonitor.setFillStyle(0x57451f)

      this.statusText.setText('TRIAGEM NOC')
      this.statusText.setColor('#fde047')

      this.showActivity(
        'EVENTO RECEBIDO - ANALISTA REALIZANDO TRIAGEM'
      )

      this.startTypingAnimation()

      this.activityTimer = this.time.delayedCall(
        2500,
        () => this.stopTypingAnimation()
      )
    }

    this.tweens.killTweensOf(this.statusText)

    this.tweens.add({
      targets: this.statusText,
      alpha: 0.4,
      duration: 250,
      yoyo: true,
      repeat: 3,
    })
  }

  // ==========================================
  // ATENDIMENTO OLT
  // ==========================================

  private handleWorkflow(payload: NocWorkflowEvent): void {
    this.hostText.setText(
      `HOST: ${payload.hostName} | ${payload.ticketId}`
    )

    this.showActivity(payload.message)

    if (payload.workflow === 'CONFIGURING') {
      this.screenLabel.setText('OLT / CFG')
      this.screenLabel.setColor('#7dd3fc')

      this.primaryMonitor.setFillStyle(0x194a65)

      this.statusText.setText('CONFIGURANDO OLT')
      this.statusText.setColor('#7dd3fc')

      this.startTypingAnimation()
    }

    if (payload.workflow === 'VALIDATING') {
      this.screenLabel.setText('TEST / LINK')
      this.screenLabel.setColor('#fde047')

      this.statusText.setText('VALIDANDO CONEXAO')
      this.statusText.setColor('#fde047')

      this.startTypingAnimation()
    }

    if (payload.workflow === 'COMPLETED') {
      this.screenLabel.setText('ONLINE / OK')
      this.screenLabel.setColor('#86efac')

      this.primaryMonitor.setFillStyle(0x245b63)

      this.statusText.setText('EQUIPAMENTO NORMALIZADO')
      this.statusText.setColor('#86efac')

      this.stopTypingAnimation()

      this.showActivity(
        'CONFIGURACAO VALIDADA - EQUIPAMENTO NORMALIZADO'
      )
    }
  }

  // ==========================================
  // ATIVIDADE
  // ==========================================

  private showActivity(message: string): void {
    this.activityText.setText(message)

    this.tweens.killTweensOf(this.activityText)

    this.activityText.setAlpha(1)

    this.tweens.add({
      targets: this.activityText,
      alpha: 0.6,
      duration: 350,
      yoyo: true,
      repeat: 2,
    })
  }

  // ==========================================
  // LIMPEZA
  // ==========================================

  private shutdown(): void {
    this.activityTimer?.remove()

    this.tweens.killTweensOf(this.analyst)
    this.agents.forEach((agent) => this.tweens.killTweensOf(agent))
    this.tweens.killTweensOf(this.primaryMonitor)
    this.tweens.killTweensOf(this.activityText)
    this.tweens.killTweensOf(this.statusText)

    this.statusLeds.forEach((led) => {
      this.tweens.killTweensOf(led)
    })

    this.game.events.off(
      'noc:incident',
      this.handleIncident,
      this
    )

    this.game.events.off(
      'noc:workflow',
      this.handleWorkflow,
      this
    )
  }
}
