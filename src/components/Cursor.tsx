import { useEffect, useRef, useState } from 'react'

// Only devices with a real hovering pointer (mouse or trackpad) get the custom cursor.
const FINE_POINTER = '(hover: hover) and (pointer: fine)'
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

// What makes the ring grow, and where the normal text cursor comes back instead.
const CLICKABLE = 'a[href], button, [role="button"], summary, label[for]'
const TEXT_FIELD =
  'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable="true"]'

// The dot sits exactly on the pointer; the ring covers this share of the gap each frame, so it trails slightly.
const RING_FOLLOW = 0.2

// Trail: a small fixed pool on one canvas, drawn only while particles are alive.
const TRAIL_MAX = 14 // most particles alive at once
const TRAIL_LIFE = 260 // ms before a particle is gone
const TRAIL_SPACING = 12 // px the pointer must travel before a new particle drops
const TRAIL_SIZE = 1.6 // starting radius in px
const TRAIL_OPACITY = 0.35 // starting opacity

function shouldEnable() {
  return window.matchMedia(FINE_POINTER).matches && !window.matchMedia(REDUCED_MOTION).matches
}

// A tiny gold dot with a thin glowing gold ring that trails it, plus a faint fading trail.
// The ring grows and fades a little over anything clickable.
// Off on touch devices and with reduced motion, so the normal cursor shows.
export function Cursor() {
  const [enabled, setEnabled] = useState(shouldEnable)

  // Re-check if the visitor plugs in a mouse or changes their motion setting.
  useEffect(() => {
    const queries = [window.matchMedia(FINE_POINTER), window.matchMedia(REDUCED_MOTION)]
    const update = () => setEnabled(shouldEnable())
    queries.forEach((q) => q.addEventListener('change', update))
    return () => queries.forEach((q) => q.removeEventListener('change', update))
  }, [])

  if (!enabled) return null
  return <GoldCursor />
}

type Particle = { x: number; y: number; born: number }

function GoldCursor() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const dot = dotRef.current
    const ring = ringRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!wrap || !dot || !ring || !canvas || !ctx) return
    const root = document.documentElement
    root.classList.add('custom-cursor')

    const gold = getComputedStyle(root).getPropertyValue('--color-cursor').trim() || '#dca543'
    const target = { x: 0, y: 0 }
    const ringPos = { x: 0, y: 0 }
    const lastDrop = { x: 0, y: 0 }
    const particles: Particle[] = []
    let frame = 0
    let started = false
    let inText = false
    let lastOver: Element | null = null
    // The canvas area painted last frame. Only this gets cleared, never the whole screen.
    const dirty = { x: 0, y: 0, w: 0, h: 0 }
    const PAD = TRAIL_SIZE + 2

    // Centring on the pointer is a static -translate-1/2 class, so each frame only sets the position.
    const place = (el: HTMLElement, x: number, y: number) => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }
    const setAttr = (name: string, on: boolean) => {
      if (wrap.hasAttribute(name) !== on) wrap.toggleAttribute(name, on)
    }

    // Match the canvas to the screen, sharp on high-density displays.
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(window.innerWidth * dpr)
      canvas.height = Math.round(window.innerHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const tick = (now: number) => {
      ringPos.x += (target.x - ringPos.x) * RING_FOLLOW
      ringPos.y += (target.y - ringPos.y) * RING_FOLLOW
      place(ring, ringPos.x, ringPos.y)

      while (particles.length && now - particles[0].born > TRAIL_LIFE) particles.shift()
      if (dirty.w) ctx.clearRect(dirty.x, dirty.y, dirty.w, dirty.h)
      dirty.w = 0
      if (particles.length) {
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
        for (const p of particles) {
          minX = Math.min(minX, p.x)
          minY = Math.min(minY, p.y)
          maxX = Math.max(maxX, p.x)
          maxY = Math.max(maxY, p.y)
        }
        dirty.x = Math.floor(minX - PAD)
        dirty.y = Math.floor(minY - PAD)
        dirty.w = Math.ceil(maxX - minX + PAD * 2)
        dirty.h = Math.ceil(maxY - minY + PAD * 2)
      }
      ctx.fillStyle = gold
      for (const p of particles) {
        const t = (now - p.born) / TRAIL_LIFE
        ctx.globalAlpha = TRAIL_OPACITY * (1 - t) * (1 - t)
        ctx.beginPath()
        ctx.arc(p.x, p.y, TRAIL_SIZE * (1 - t) + 0.3, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      // Keep going only while the ring is catching up or particles are still visible.
      const moving = Math.abs(target.x - ringPos.x) + Math.abs(target.y - ringPos.y) > 0.1
      frame = moving || particles.length ? requestAnimationFrame(tick) : 0
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        setAttr('data-hidden', true)
        return
      }
      target.x = e.clientX
      target.y = e.clientY
      if (!started) {
        // First move: start in place instead of sliding in from the corner.
        started = true
        ringPos.x = lastDrop.x = target.x
        ringPos.y = lastDrop.y = target.y
      }
      place(dot, target.x, target.y)

      // Only look up what's under the pointer when that element changes, not on every move.
      const over = e.target instanceof Element ? e.target : null
      if (over !== lastOver) {
        lastOver = over
        inText = Boolean(over?.closest(TEXT_FIELD))
        setAttr('data-grow', Boolean(over?.closest(CLICKABLE)))
      }
      setAttr('data-hidden', inText)

      if (!inText && Math.hypot(target.x - lastDrop.x, target.y - lastDrop.y) >= TRAIL_SPACING) {
        particles.push({ x: target.x, y: target.y, born: performance.now() })
        if (particles.length > TRAIL_MAX) particles.shift()
        lastDrop.x = target.x
        lastDrop.y = target.y
      }
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const onDown = () => setAttr('data-pressed', true)
    const onUp = () => setAttr('data-pressed', false)
    const onLeave = () => setAttr('data-hidden', true)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('resize', resize)
    root.addEventListener('mouseleave', onLeave)

    return () => {
      root.classList.remove('custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('resize', resize)
      root.removeEventListener('mouseleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={wrapRef} aria-hidden="true" data-hidden className="group pointer-events-none fixed inset-0 z-[60] transition-opacity duration-150 data-hidden:opacity-0">
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
      <div
        ref={ringRef}
        className="absolute top-0 left-0 size-7 -translate-1/2 rounded-full border-[1.5px] border-cursor/55 shadow-[0_0_10px_color-mix(in_oklab,var(--color-cursor)_35%,transparent)] transition-[width,height,border-color,box-shadow,scale] duration-200 ease-peel group-data-grow:size-11 group-data-grow:border-cursor/30 group-data-grow:shadow-[0_0_14px_color-mix(in_oklab,var(--color-cursor)_20%,transparent)] group-data-pressed:scale-90"
      />
      <div ref={dotRef} className="absolute top-0 left-0 size-1.5 -translate-1/2 rounded-full bg-cursor" />
    </div>
  )
}
