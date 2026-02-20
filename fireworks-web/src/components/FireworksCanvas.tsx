import { useEffect, useRef } from 'react'
import type { FireworksTheme } from '../types'

interface FireworksCanvasProps {
  theme: FireworksTheme
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  color: string
}

interface Firework {
  x: number
  y: number
  vy: number
  exploded: boolean
  color: string
}

interface Heart {
  x: number
  y: number
  vy: number
  life: number
  maxLife: number
}

function getThemeColors(theme: FireworksTheme): string[] {
  switch (theme) {
    case 'star-blue':
      return ['#9ae6ff', '#7f9cff', '#ffffff']
    case 'candy-pink':
      return ['#ff9acb', '#ffd1e8', '#fff0b8']
    case 'red-gold':
    default:
      return ['#ffed9a', '#ff6363', '#ffb347']
  }
}

export function FireworksCanvas({ theme }: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const fireworksRef = useRef<Firework[]>([])
  const particlesRef = useRef<Particle[]>([])
  const heartsRef = useRef<Heart[]>([])
  const animationRef = useRef<number | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const colors = getThemeColors(theme)

    const createFirework = (x?: number) => {
      const rect = canvas.getBoundingClientRect()
      const startX = typeof x === 'number' ? x - rect.left : Math.random() * rect.width
      // 确保烟花从可视区域内开始发射（从底部 90% 位置开始）
      const startY = rect.height * 0.9
      const fw: Firework = {
        x: startX,
        y: startY,
        vy: -4 - Math.random() * 2,
        exploded: false,
        color: colors[Math.floor(Math.random() * colors.length)],
      }
      fireworksRef.current.push(fw)
    }

    const explode = (fw: Firework) => {
      const rect = canvas.getBoundingClientRect()
      // 把爆炸高度限制在可视区域中上部，避免飞出视野
      const minY = rect.height * 0.25
      const maxY = rect.height * 0.7
      fw.y = Math.max(minY, Math.min(maxY, fw.y))

      const particleCount = 50 + Math.floor(Math.random() * 30)
      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount
        const speed = 1.5 + Math.random() * 2.5
        particlesRef.current.push({
          x: fw.x,
          y: fw.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 60 + Math.random() * 20,
          color: fw.color,
        })
      }
    }

    const spawnHearts = () => {
      const rect = canvas.getBoundingClientRect()
      const count = 16
      for (let i = 0; i < count; i++) {
        heartsRef.current.push({
          x: Math.random() * rect.width,
          y: rect.height + Math.random() * 40,
          vy: -1.2 - Math.random() * 0.8,
          life: 0,
          maxLife: 120 + Math.random() * 40,
        })
      }
    }

    const drawHeart = (ctx2: CanvasRenderingContext2D, heart: Heart) => {
      const size = 10
      ctx2.save()
      ctx2.translate(heart.x, heart.y)
      const opacity = 1 - heart.life / heart.maxLife
      ctx2.scale(0.7, 0.7)
      ctx2.beginPath()
      ctx2.moveTo(0, size / 4)
      ctx2.bezierCurveTo(size / 2, -size / 2, size * 1.5, size / 2, 0, size * 1.5)
      ctx2.bezierCurveTo(-size * 1.5, size / 2, -size / 2, -size / 2, 0, size / 4)
      ctx2.closePath()
      ctx2.fillStyle = `rgba(255, 120, 180, ${opacity.toFixed(2)})`
      ctx2.fill()
      ctx2.restore()
    }

    const update = () => {
      const rect = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, rect.width, rect.height)

      // 渐隐的背景尾迹
      ctx.fillStyle = 'rgba(0, 0, 0, 0.25)'
      ctx.fillRect(0, 0, rect.width, rect.height)

      // 更新烟花上升
      fireworksRef.current.forEach((fw) => {
        if (!fw.exploded) {
          fw.y += fw.vy
          fw.vy += 0.03
          ctx.beginPath()
          ctx.arc(fw.x, fw.y, 2, 0, Math.PI * 2)
          ctx.fillStyle = fw.color
          ctx.fill()
          if (fw.vy >= 0) {
            fw.exploded = true
            explode(fw)
          }
        }
      })
      fireworksRef.current = fireworksRef.current.filter((fw) => !fw.exploded)

      // 更新粒子
      particlesRef.current.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.03
        p.life += 1
        const opacity = 1 - p.life / p.maxLife
        if (opacity <= 0) return
        ctx.beginPath()
        ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2)
        ctx.fillStyle = `${p.color}${Math.floor(opacity * 255)
          .toString(16)
          .padStart(2, '0')}`
        ctx.fill()
      })
      particlesRef.current = particlesRef.current.filter((p) => p.life < p.maxLife)

      // 更新爱心
      heartsRef.current.forEach((h) => {
        h.y += h.vy
        h.life += 1
        drawHeart(ctx, h)
      })
      heartsRef.current = heartsRef.current.filter((h) => h.life < h.maxLife)

      animationRef.current = requestAnimationFrame(update)
    }

    const clickHandler = (event: MouseEvent) => {
      createFirework(event.clientX)
    }

    const triggerFireworkHandler = () => {
      createFirework()
    }

    const triggerHeartsHandler = () => {
      spawnHearts()
    }

    canvas.addEventListener('click', clickHandler)
    window.addEventListener('trigger-firework', triggerFireworkHandler)
    window.addEventListener('trigger-hearts', triggerHeartsHandler)

    animationRef.current = requestAnimationFrame(update)

    // 初始化时自动放几枚烟花
    for (let i = 0; i < 3; i++) {
      setTimeout(() => createFirework(), 400 * i)
    }

    return () => {
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('click', clickHandler)
      window.removeEventListener('trigger-firework', triggerFireworkHandler)
      window.removeEventListener('trigger-hearts', triggerHeartsHandler)
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [theme])

  return <canvas ref={canvasRef} className="fireworks-canvas" />
}

