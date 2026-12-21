'use client'

import { useState, useRef, useEffect } from 'react'
import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiPause,
  FiPlay,
  FiRotateCw,
} from 'react-icons/fi'
import { useTheme } from '@/context/ThemeContext'

const shapes = ['Knot', 'Wave', 'Bloom']
const tau = Math.PI * 2
const { cos, sin } = Math

// Sweep circular sections along a space curve using a local orthogonal frame.
function sculpture(mode: number) {
  function path(t: number) {
    const r =
      mode === 0
        ? 1.27 + 0.52 * cos(3 * t)
        : mode === 1
          ? 1.55
          : 1.27 + 0.44 * cos(5 * t)
    const a = mode === 0 ? 2 * t : t
    return [
      r * cos(a),
      r * sin(a),
      mode === 0
        ? 0.78 * sin(3 * t)
        : mode === 1
          ? 0.82 * sin(3 * t)
          : 0.5 * cos(5 * t),
    ]
  }
  return Array.from({ length: 280 }, (_, i) => {
    const t = (i * tau) / 280,
      center = path(t)
    const d = path(t + 0.001).map((n, j) => n - center[j])
    const [x, y, z] = d.map((n) => n / Math.hypot(...d))
    const l = Math.hypot(x, y)
    const radius =
      mode === 0 ? 0.49 : mode === 1 ? 0.42 + 0.18 * cos(4 * t) : 0.38
    const points = Array.from({ length: 40 }, (_, k) => {
      const a = (k * tau) / 40,
        u = radius * cos(a),
        v = radius * sin(a)
      return [
        center[0] + (-y * u - x * z * v) / l,
        center[1] + (x * u - y * z * v) / l,
        center[2] + l * v,
      ]
    })
    return { points, center, t, depth: 0 }
  })
}

export default function HeroPaint() {
  const ref = useRef<HTMLCanvasElement>(null)
  const angles = useRef({ x: 0.44, y: -0.32, down: false })
  const [mode, setMode] = useState(0)
  const [paused, pause] = useState(true)
  const { theme } = useTheme()
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => pause(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext('2d')
    if (!ctx) return
    const rings = sculpture(mode),
      a = angles.current
    let frame = 0,
      last = 0,
      visible = false,
      dirty = true
    const resize = new ResizeObserver(() => {
      canvas.width = canvas.height = Math.round(
        canvas.clientWidth * Math.min(devicePixelRatio, 2),
      )
      dirty = true
    })
    resize.observe(canvas)
    function draw(time: number) {
      if (!visible || !ctx) return
      frame = requestAnimationFrame(draw)
      if (!dirty && (time - last < 33 || (paused && !a.down))) return
      if (!paused && !a.down) a.y += Math.min(50, time - last) * 0.00019
      last = time
      dirty = false
      const w = canvas.width
      ctx.clearRect(0, 0, w, w)
      const c = cos(a.x),
        s = sin(a.x),
        h = cos(a.y),
        b = sin(a.y)
      for (const ring of rings) {
        const [x, y, z] = ring.center
        ring.depth = (z * h - x * b) * c + y * s
      }
      rings.sort((p, q) => p.depth - q.depth)
      for (const { points, t, depth } of rings) {
        ctx.beginPath()
        for (const [x, y, z] of points) {
          const v = z * h - x * b,
            scale = (w * 0.195 * 8) / (8 - v * c - y * s)
          ctx.lineTo(
            w / 2 + (x * h + z * b) * scale,
            w / 2 + (y * c - v * s) * scale,
          )
        }
        ctx.closePath()
        const hue = 204 + 48 * sin(t * 2 + 0.6) + 14 * depth
        ctx.fillStyle =
          theme === 'dark' ? 'rgba(7,11,24,.16)' : 'rgba(243,250,248,.19)'
        ctx.fill()
        ctx.lineWidth = w * 0.00165
        ctx.strokeStyle =
          'hsla(' +
          hue +
          ',94%,' +
          ((theme === 'dark' ? 66 : 37) + depth * 9) +
          '%,.86)'
        ctx.stroke()
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (visible) frame = requestAnimationFrame(draw)
    })
    observer.observe(canvas)
    let px = 0,
      py = 0
    canvas.onpointerdown = (e) => {
      a.down = true
      px = e.clientX
      py = e.clientY
      canvas.setPointerCapture(e.pointerId)
    }
    canvas.onpointermove = (e) => {
      if (!a.down) return
      a.y += (e.clientX - px) * 0.012
      a.x += (e.clientY - py) * 0.012
      px = e.clientX
      py = e.clientY
      dirty = true
    }
    canvas.onlostpointercapture = () => {
      a.down = false
    }
    canvas.onkeydown = (e) => {
      if (!e.key.startsWith('Arrow')) return
      e.preventDefault()
      a.x += e.key === 'ArrowUp' ? -0.2 : e.key === 'ArrowDown' ? 0.2 : 0
      a.y += e.key === 'ArrowLeft' ? -0.2 : e.key === 'ArrowRight' ? 0.2 : 0
      dirty = true
    }
    return () => {
      observer.disconnect()
      resize.disconnect()
      cancelAnimationFrame(frame)
      a.down = false
      canvas.onpointerdown =
        canvas.onpointermove =
        canvas.onlostpointercapture =
        canvas.onkeydown =
          null
    }
  }, [mode, paused, theme])
  return (
    <section className="studio" id="home">
      <div className="intro">
        <small>
          <i /> IIT Roorkee &nbsp;/&nbsp; India
        </small>
        <h1>
          Saksham
          <br />
          Ojha<span>.</span>
        </h1>
        <h2>Full-stack developer &amp; applied AI engineer</h2>
        <p>
          I build voice agents you can interrupt, document search you can
          verify, and tools for working with data.
        </p>
        <div className="actions">
          <a href="#projects">
            Explore projects <FiArrowDownRight />
          </a>
          <a href="/SakshamOjha_Resume.pdf" target="_blank" rel="noopener">
            Résumé <FiArrowUpRight />
          </a>
        </div>
      </div>
      <div className="art">
        <canvas
          ref={ref}
          tabIndex={0}
          aria-label="3D sculpture. Drag or use arrow keys to rotate."
        />
        <div className="controls">
          {shapes.map((s, i) => (
            <button
              key={s}
              aria-pressed={mode === i}
              onClick={() => setMode(i)}
            >
              {s}
            </button>
          ))}
          <button
            onClick={() => pause(!paused)}
            aria-label={paused ? 'Play rotation' : 'Pause rotation'}
          >
            {paused ? <FiPlay /> : <FiPause />}
          </button>
        </div>
        <small>
          <FiRotateCw /> Drag to rotate
        </small>
      </div>
    </section>
  )
}
