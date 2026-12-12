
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

  private activityTimer?: Phaser.Time.TimerEvent

  constructor() {
    super({ key: 'OfficeScene' })
  }

  create(): void {
    this.drawEnvironment()
    this.createWorkstation()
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

    // Escritório pastel e limpo, inspirado na composição do vídeo de referência.
    graphics.fillStyle(0xd9c7a2)
    graphics.fillRect(0, 0, 960, 540)

    // Piso modular com leitura isométrica simplificada.
    for (let y = 32; y < 540; y += 32) {
      for (let x = 0; x < 960; x += 32) {
        const color =
          (x / 32 + y / 32) % 2 === 0
            ? 0xe9d7ae
            : 0xd4bd91

        graphics.fillStyle(color)
        graphics.fillRect(x, y, 32, 32)
      }
    }

    // Paredes e rodapés em blocos, sem o aspecto de painel de servidor.
    graphics.fillStyle(0xb99b72)
    graphics.fillRect(0, 0, 960, 30)
    graphics.fillRect(0, 0, 18, 540)
    graphics.fillRect(942, 0, 18, 540)

    graphics.fillStyle(0xf0dfbd)
    graphics.fillRect(18, 30, 924, 9)
    graphics.lineStyle(4, 0x6f513e)
    graphics.strokeRect(8, 8, 944, 524)

    this.add.text(
      35,
      12,
      'NETWORK OPERATIONS CENTER',
      {
        fontFamily: 'monospace',
        fontSize: '12px',
      color: '#fff4d6',
      }
    ).setDepth(10)

    this.add.text(
      65,
      355,
      'ÁREA DE APOIO',
      {
        fontFamily: 'monospace',
        fontSize: '10px',
      color: '#6f513e',
      }
    )

    this.add.text(
      675,
      355,
      'ESPAÇO DE TRABALHO',
      {
        fontFamily: 'monospace',
        fontSize: '10px',
      color: '#6f513e',
      }
    )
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
      0x8f6546
    ).setStrokeStyle(3, 0x5e4435)

    this.add.rectangle(
      480,
      303,
      420,
      73,
      0xc58e5b
    )

    // Monitores
    const positions = [350, 435, 520, 605]

    positions.forEach((x) => {
      this.add.rectangle(
        x,
        222,
        76,
        71,
        0x3d4655
      ).setStrokeStyle(3, 0x5e4435)

      this.add.rectangle(
        x,
        221,
        64,
        57,
        0x7ad0c7
      )

      // Indicadores internos
      this.add.rectangle(
        x,
        201,
        44,
        2,
        0xffd166
      )

      this.add.rectangle(
        x - 15,
        214,
        10,
        3,
        0xfff1c7
      )

      this.add.rectangle(
        x + 5,
        214,
        25,
        3,
        0xff8b7f
      )

      // Suporte
      this.add.rectangle(
        x,
        263,
        6,
        12,
        0x5e4435
      )
    })

    // Tela principal do sistema
    this.primaryMonitor = this.add.rectangle(
      435,
      221,
      64,
      57,
      0x55c9bd
    )

    this.screenLabel = this.add.text(
      435,
      201,
      'ZBX / ONLINE',
      {
        fontFamily: 'monospace',
        fontSize: '8px',
        color: '#fff4d6',
      }
    ).setOrigin(0.5)

    // Teclado e mouse
    this.add.rectangle(
      480,
      342,
      115,
      13,
      0x5e4435
    ).setStrokeStyle(1, 0xe8c38e)

    for (let i = 0; i < 10; i++) {
      this.add.rectangle(
        430 + i * 10,
        342,
        2,
        3,
        0xfff1c7
      )
    }

    this.add.ellipse(
      565,
      342,
      13,
      18,
      0x5e4435
    ).setStrokeStyle(1, 0xe8c38e)

    // Painel de controle
    this.add.rectangle(
      690,
      316,
      65,
      24,
      0x7ad0c7
    ).setStrokeStyle(2, 0x5e4435)

    this.add.rectangle(
      674,
      316,
      5,
      5,
      0xffd166
    )

    this.add.rectangle(
      690,
      316,
      5,
      5,
      0xfff1c7
    )

    this.add.rectangle(
      706,
      316,
      5,
      5,
      0xfacc15
    )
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
        color: '#fff4d6',
        backgroundColor: '#80604b',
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
        color: '#6f513e',
      }
    ).setOrigin(0.5).setDepth(30)

    this.statusText = this.add.text(
      480,
      65,
      'NOC ONLINE',
      {
        fontFamily: 'monospace',
        fontSize: '13px',
        color: '#fff4d6',
        backgroundColor: '#4b9b8e',
        padding: { x: 10, y: 5 },
      }
    ).setOrigin(0.5).setDepth(30)
  }

  // ==========================================
  // ANIMAÇÕES
  // ==========================================

  private startIdleAnimation(): void {
    this.analyst.play('noc-analyst-idle')

  }

  private startTypingAnimation(): void {
    this.analyst.play('noc-analyst-typing')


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
    this.tweens.killTweensOf(this.primaryMonitor)
    this.tweens.killTweensOf(this.activityText)
    this.tweens.killTweensOf(this.statusText)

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
