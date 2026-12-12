
import Phaser from 'phaser'

const TEXTURE_KEY = 'noc-analyst-sprites'

const W = 64
const H = 80
const FRAMES = 4

type Pose = 'idle' | 'typing' | 'walk'

const C = {
  skin: '#e6b98e',
  skinLight: '#f5d1a8',
  skinDark: '#a96e50',
  hair: '#27252b',
  hairLight: '#494049',
  jacket: '#263c59',
  jacketLight: '#42668d',
  jacketDark: '#192b43',
  shirt: '#b9d8df',
  pants: '#273343',
  pantsLight: '#43566e',
  shoes: '#171c25',
  chair: '#263b50',
  chairLight: '#49647c',
  headset: '#131f2c',
  headsetLight: '#728da4',
}

function rect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
): void {
  ctx.fillStyle = color
  ctx.fillRect(x, y, w, h)
}

function drawShadow(
  ctx: CanvasRenderingContext2D
): void {
  rect(ctx, 11, 70, 42, 4, '#101923')
  rect(ctx, 16, 68, 32, 3, '#172431')
}

function drawChair(
  ctx: CanvasRenderingContext2D
): void {
  rect(ctx, 13, 42, 38, 25, C.chair)
  rect(ctx, 17, 45, 30, 18, C.chairLight)
  rect(ctx, 19, 63, 26, 5, C.chair)
  rect(ctx, 29, 66, 6, 5, '#8196a8')
  rect(ctx, 19, 71, 26, 2, '#8196a8')
}

function drawHead(
  ctx: CanvasRenderingContext2D,
  bob: number
): void {
  // Pescoço
  rect(ctx, 26, 29 + bob, 12, 7, C.skinDark)
  rect(ctx, 27, 29 + bob, 10, 5, C.skin)

  // Cabeça vista por trás
  rect(ctx, 20, 9 + bob, 24, 22, C.skinDark)
  rect(ctx, 22, 10 + bob, 20, 19, C.skin)
  rect(ctx, 21, 16 + bob, 22, 12, C.skinLight)

  // Cabelo
  rect(ctx, 19, 7 + bob, 26, 8, C.hair)
  rect(ctx, 17, 11 + bob, 6, 15, C.hair)
  rect(ctx, 42, 11 + bob, 6, 15, C.hair)
  rect(ctx, 21, 6 + bob, 20, 5, C.hairLight)
  rect(ctx, 20, 18 + bob, 5, 12, C.hair)
  rect(ctx, 39, 18 + bob, 6, 12, C.hair)

  // Headset
  rect(ctx, 17, 10 + bob, 4, 12, C.headset)
  rect(ctx, 43, 10 + bob, 4, 12, C.headset)
  rect(ctx, 16, 8 + bob, 4, 6, C.headsetLight)
  rect(ctx, 44, 8 + bob, 4, 6, C.headsetLight)

  // Microfone
  rect(ctx, 43, 24 + bob, 3, 3, C.headset)
  rect(ctx, 39, 27 + bob, 5, 2, C.headset)
}

function drawTorso(
  ctx: CanvasRenderingContext2D,
  bob: number
): void {
  // Tronco
  rect(ctx, 17, 32 + bob, 30, 25, C.jacketDark)
  rect(ctx, 19, 33 + bob, 26, 21, C.jacket)
  rect(ctx, 21, 34 + bob, 22, 18, C.jacketLight)

  // Costas do uniforme
  rect(ctx, 26, 36 + bob, 12, 13, C.jacket)

  // Gola
  rect(ctx, 26, 32 + bob, 12, 6, C.shirt)
  rect(ctx, 29, 36 + bob, 6, 5, '#e4f1f2')

  // Costuras
  rect(ctx, 18, 43 + bob, 2, 10, C.jacketLight)
  rect(ctx, 44, 43 + bob, 2, 10, C.jacketDark)

  // Identificação
  rect(ctx, 39, 42 + bob, 7, 9, '#e1d9bb')
  rect(ctx, 40, 43 + bob, 5, 2, '#43859a')
  rect(ctx, 41, 47 + bob, 3, 2, '#343e4b')

  // Cinto
  rect(ctx, 20, 55 + bob, 24, 3, '#182333')
}

function drawSeated(
  ctx: CanvasRenderingContext2D,
  pose: Pose,
  frame: number
): void {
  const bob = pose === 'idle'
    ? [0, 0, 1, 0][frame]
    : 0

  drawShadow(ctx)
  drawChair(ctx)

  // Pernas
  rect(ctx, 20, 56, 9, 12, C.pants)
  rect(ctx, 35, 56, 9, 12, C.pants)
  rect(ctx, 18, 65, 12, 5, C.pantsLight)
  rect(ctx, 34, 65, 12, 5, C.pantsLight)

  // Sapatos
  rect(ctx, 16, 69, 14, 5, C.shoes)
  rect(ctx, 34, 69, 14, 5, C.shoes)
  rect(ctx, 18, 68, 8, 2, '#596474')
  rect(ctx, 36, 68, 8, 2, '#596474')

  drawTorso(ctx, bob)
  drawHead(ctx, bob)

  // Braços
  rect(ctx, 12, 35 + bob, 9, 17, C.jacket)
  rect(ctx, 43, 35 + bob, 9, 17, C.jacket)

  rect(ctx, 13, 45 + bob, 7, 10, C.jacketLight)
  rect(ctx, 44, 45 + bob, 7, 10, C.jacketLight)

  if (pose === 'typing') {
    const offsets = [0, 2, 1, -1]
    const offset = offsets[frame]

    // Mãos digitando
    rect(ctx, 15, 51 + offset, 8, 7, C.skin)
    rect(ctx, 41, 51 - offset, 8, 7, C.skinLight)

    // Dedos
    rect(ctx, 14, 56 + offset, 3, 3, C.skinLight)
    rect(ctx, 19, 57 + offset, 3, 2, C.skin)
    rect(ctx, 43, 56 - offset, 3, 3, C.skin)
    rect(ctx, 47, 57 - offset, 3, 2, C.skin)
  } else {
    // Mãos em repouso sobre a mesa
    rect(ctx, 15, 51, 8, 6, C.skin)
    rect(ctx, 41, 51, 8, 6, C.skin)
  }
}

function drawWalk(
  ctx: CanvasRenderingContext2D,
  frame: number
): void {
  drawShadow(ctx)

  const movement = [0, 2, 0, -2][frame]

  // Cabeça e corpo
  drawHead(ctx, 0)
  drawTorso(ctx, 0)

  // Pernas alternadas
  rect(ctx, 20, 56, 9, 12, C.pants)
  rect(ctx, 35, 56, 9, 12, C.pants)

  rect(ctx, 17 + movement, 66, 12, 5, C.pantsLight)
  rect(ctx, 35 - movement, 66, 12, 5, C.pantsLight)

  rect(ctx, 15 + movement, 70, 14, 5, C.shoes)
  rect(ctx, 35 - movement, 70, 14, 5, C.shoes)

  // Braços alternados
  rect(ctx, 11, 35 + movement, 8, 15, C.jacket)
  rect(ctx, 45, 35 - movement, 8, 15, C.jacket)

  rect(ctx, 10, 47 + movement, 7, 7, C.skin)
  rect(ctx, 47, 47 - movement, 7, 7, C.skin)
}

// ==========================================
// GERADOR DO SPRITESHEET
// ==========================================

function generateSprites(scene: Phaser.Scene): void {
  if (!scene.textures.exists(TEXTURE_KEY)) {
    const texture = scene.textures.createCanvas(
      TEXTURE_KEY,
      W * FRAMES,
      H * 3
    )

    if (!texture) {
      throw new Error(
        'Falha ao criar sprites do analista NOC.'
      )
    }

    const ctx = texture.getContext()

    ctx.imageSmoothingEnabled = false

    const poses: Pose[] = [
      'idle',
      'typing',
      'walk',
    ]

    poses.forEach((pose, row) => {
      for (let frame = 0; frame < FRAMES; frame++) {
        const x = frame * W
        const y = row * H

        ctx.clearRect(x, y, W, H)

        ctx.save()
        ctx.translate(x, y)

        if (pose === 'walk') {
          drawWalk(ctx, frame)
        } else {
          drawSeated(ctx, pose, frame)
        }

        ctx.restore()

        texture.add(
          `${pose}-${frame}`,
          0,
          x,
          y,
          W,
          H
        )
      }
    })

    texture.refresh()
  }

  const animations = [
    {
      key: 'noc-analyst-idle',
      prefix: 'idle',
      frameRate: 3,
    },
    {
      key: 'noc-analyst-typing',
      prefix: 'typing',
      frameRate: 9,
    },
    {
      key: 'noc-analyst-walk',
      prefix: 'walk',
      frameRate: 8,
    },
  ]

  animations.forEach((animation) => {
    if (scene.anims.exists(animation.key)) return

    scene.anims.create({
      key: animation.key,
      frames: Array.from(
        { length: FRAMES },
        (_, index) => ({
          key: TEXTURE_KEY,
          frame: `${animation.prefix}-${index}`,
        })
      ),
      frameRate: animation.frameRate,
      repeat: -1,
    })
  })
}

// ==========================================
// CRIAÇÃO DO PERSONAGEM
// ==========================================

export function createNocAnalystSprite(
  scene: Phaser.Scene,
  x: number,
  y: number
): Phaser.GameObjects.Sprite {
  generateSprites(scene)

  const analyst = scene.add.sprite(
    x,
    y,
    TEXTURE_KEY,
    'idle-0'
  )

  analyst
    .setOrigin(0.5, 0.5)
    .setScale(1.15)
    .setDepth(y)
    .play('noc-analyst-idle')

  return analyst
}
