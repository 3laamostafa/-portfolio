import { useEffect, useRef } from 'react'

/**
 * Architecture node network for the hero/contact backdrop: points
 * drift slowly and link to their neighbours like services in a
 * system diagram. Around the cursor the network wakes up — nodes
 * connect to the pointer, links brighten, and small request pulses
 * travel along the lines. Cyan on ink, matching the site identity.
 */

type Node = {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  hub: boolean
  phase: number
}

type Pulse = { from: Node; to: Node; t: number; speed: number }

const CYAN = '37, 194, 232'
const LINK_DIST = 132
const MOUSE_DIST = 196

export default function NodeCanvas({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Motion always runs; under prefers-reduced-motion it is slower
    // and calmer, never a frozen frame (see index.css note).
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const speedScale = reduced ? 0.45 : 1

    let w = 0
    let h = 0
    let raf = 0
    let running = true
    let nodes: Node[] = []
    let pulses: Pulse[] = []
    let lastPulseAt = 0

    // Cursor in canvas pixels; strength eases in while the pointer
    // is over the section and relaxes back to calm when it leaves.
    const mouse = { x: -9999, y: -9999, strength: 0, targetStrength: 0 }

    const seed = () => {
      const count = Math.max(34, Math.min(108, Math.round((w * h) / 15000)))
      nodes = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2
        const speed = (0.1 + Math.random() * 0.22) * speedScale
        const hub = Math.random() < 0.12
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: hub ? 2.6 : 1.3 + Math.random() * 1.1,
          hub,
          phase: Math.random() * Math.PI * 2,
        }
      })
      pulses = []
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width < 2 || rect.height < 2) return
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const sizeChanged = Math.abs(rect.width - w) > 24 || Math.abs(rect.height - h) > 24
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (sizeChanged || nodes.length === 0) seed()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    // Pause the loop while the section is off-screen.
    const io = new IntersectionObserver(
      ([entry]) => {
        const wasRunning = running
        running = entry.isIntersecting
        if (running && !wasRunning) raf = requestAnimationFrame(loop)
      },
      { rootMargin: '80px' },
    )
    io.observe(canvas)

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      const inside =
        mouse.x > -60 && mouse.x < rect.width + 60 && mouse.y > -60 && mouse.y < rect.height + 60
      mouse.targetStrength = inside ? 1 : 0
    }
    const onLeave = () => {
      mouse.targetStrength = 0
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)

    const spawnPulse = (time: number) => {
      const interval = reduced ? 1700 : 850
      if (time - lastPulseAt < interval || pulses.length >= 14 || nodes.length < 2) return
      lastPulseAt = time
      const from = nodes[Math.floor(Math.random() * nodes.length)]
      let nearest: Node | null = null
      let best = LINK_DIST
      for (const n of nodes) {
        if (n === from) continue
        const d = Math.hypot(n.x - from.x, n.y - from.y)
        if (d < best) {
          best = d
          nearest = n
        }
      }
      if (nearest) pulses.push({ from, to: nearest, t: 0, speed: 0.011 * speedScale + 0.004 })
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h)
      mouse.strength += (mouse.targetStrength - mouse.strength) * 0.06
      spawnPulse(time)

      // Drift, wrap at the edges, and lean gently toward the cursor.
      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < -12) n.x = w + 12
        if (n.x > w + 12) n.x = -12
        if (n.y < -12) n.y = h + 12
        if (n.y > h + 12) n.y = -12
        if (mouse.strength > 0.01) {
          const dx = mouse.x - n.x
          const dy = mouse.y - n.y
          const d = Math.hypot(dx, dy)
          if (d > 1 && d < MOUSE_DIST) {
            const pull = (1 - d / MOUSE_DIST) * 0.32 * mouse.strength
            n.x += (dx / d) * pull
            n.y += (dy / d) * pull
          }
        }
      }

      // Links between neighbours; brighter near the cursor.
      ctx.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 > LINK_DIST * LINK_DIST) continue
          const d = Math.sqrt(d2)
          let alpha = (1 - d / LINK_DIST) * 0.34
          if (mouse.strength > 0.01) {
            const midDist = Math.hypot((a.x + b.x) / 2 - mouse.x, (a.y + b.y) / 2 - mouse.y)
            if (midDist < MOUSE_DIST) {
              alpha += (1 - midDist / MOUSE_DIST) * 0.5 * mouse.strength
            }
          }
          ctx.strokeStyle = `rgba(${CYAN}, ${alpha.toFixed(3)})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }

      // Links from nearby nodes to the cursor itself.
      if (mouse.strength > 0.01) {
        for (const n of nodes) {
          const d = Math.hypot(n.x - mouse.x, n.y - mouse.y)
          if (d > MOUSE_DIST) continue
          const alpha = (1 - d / MOUSE_DIST) * 0.65 * mouse.strength
          ctx.strokeStyle = `rgba(${CYAN}, ${alpha.toFixed(3)})`
          ctx.beginPath()
          ctx.moveTo(n.x, n.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.stroke()
        }
        const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, MOUSE_DIST)
        glow.addColorStop(0, `rgba(${CYAN}, ${(0.1 * mouse.strength).toFixed(3)})`)
        glow.addColorStop(1, `rgba(${CYAN}, 0)`)
        ctx.fillStyle = glow
        ctx.fillRect(mouse.x - MOUSE_DIST, mouse.y - MOUSE_DIST, MOUSE_DIST * 2, MOUSE_DIST * 2)
      }

      // Request pulses travelling along links.
      pulses = pulses.filter((p) => p.t <= 1)
      for (const p of pulses) {
        p.t += p.speed
        const x = p.from.x + (p.to.x - p.from.x) * p.t
        const y = p.from.y + (p.to.y - p.from.y) * p.t
        const fade = Math.sin(Math.min(1, p.t) * Math.PI)
        ctx.fillStyle = `rgba(${CYAN}, ${(0.85 * fade).toFixed(3)})`
        ctx.beginPath()
        ctx.arc(x, y, 2, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = `rgba(${CYAN}, ${(0.18 * fade).toFixed(3)})`
        ctx.beginPath()
        ctx.arc(x, y, 6, 0, Math.PI * 2)
        ctx.fill()
      }

      // Nodes, hubs slightly larger with a soft ring; gentle breathing.
      for (const n of nodes) {
        const breathe = 0.75 + Math.sin(time * 0.0011 * speedScale + n.phase) * 0.25
        let alpha = 0.55 * breathe
        if (mouse.strength > 0.01) {
          const d = Math.hypot(n.x - mouse.x, n.y - mouse.y)
          if (d < MOUSE_DIST) alpha += (1 - d / MOUSE_DIST) * 0.45 * mouse.strength
        }
        ctx.fillStyle = n.hub
          ? `rgba(233, 239, 243, ${Math.min(1, alpha + 0.25).toFixed(3)})`
          : `rgba(${CYAN}, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
        if (n.hub) {
          ctx.strokeStyle = `rgba(${CYAN}, ${(0.3 * breathe).toFixed(3)})`
          ctx.beginPath()
          ctx.arc(n.x, n.y, n.r + 5, 0, Math.PI * 2)
          ctx.stroke()
        }
      }
    }

    const loop = (time: number) => {
      if (!running) return
      draw(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
