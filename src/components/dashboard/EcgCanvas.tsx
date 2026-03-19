// ✨ Real ECG Canvas Animation — adapted from puls/src/main.ts
// Original concept: canvas-based real-time ECG waveform
import { useEffect, useRef, useCallback } from 'react'

interface EcgCanvasProps {
  width?: number
  height?: number
  color?: string
  bpm?: number        // beats per minute — controls beat frequency
  className?: string
  active?: boolean    // if false, show flat line (resting/offline)
  status?: 'normal' | 'elevated' | 'critical' | 'resting'
}

// ✨ ECG color by status
const STATUS_COLORS = {
  normal: '#34d399',    // emerald
  elevated: '#fbbf24',  // amber
  critical: '#f87171',  // red (animated)
  resting: '#64748b',   // slate
}

export function EcgCanvas({
  width = 220,
  height = 50,
  color,
  bpm = 75,
  className = '',
  active = true,
  status = 'normal',
}: EcgCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stateRef = useRef({
    heartData: new Array(Math.max(80, Math.floor(width * 0.45))).fill(0) as number[],
    heartDataIndex: 0,
    beatDataIndex: -1,
    BANG: false,
  })
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const bangTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const strokeColor = color ?? STATUS_COLORS[status]

  // ✨ Beat pattern — the signature QRS complex shape
  const getBeatValue = useCallback((idx: number): number => {
    switch (idx) {
      case 0: return Math.random() * 0.08 + 0.08    // P wave (small bump)
      case 1: return Math.random() * 0.06 + 0.02
      case 2: return Math.random() * 0.25 + 0.65    // Q-R spike up
      case 3: return Math.random() * 0.08 - 0.04
      case 4: return Math.random() * 0.35 - 0.85    // S dip (big down)
      case 5: return Math.random() * 0.08 - 0.04
      case 6: return Math.random() * 0.08 - 0.04
      case 7: return Math.random() * 0.12 + 0.12    // T wave
      case 8: return Math.random() * 0.06 + 0.02
      default: return 0
    }
  }, [])

  const updateData = useCallback(() => {
    const s = stateRef.current
    const len = s.heartData.length

    s.heartDataIndex = (s.heartDataIndex + 1) % len

    if (s.beatDataIndex >= 0 || s.BANG) {
      s.heartData[s.heartDataIndex] = getBeatValue(s.beatDataIndex)
      s.beatDataIndex++
      if (s.beatDataIndex > 8) s.beatDataIndex = -1
      s.BANG = false
    } else {
      // Flat baseline with tiny noise
      s.heartData[s.heartDataIndex] = active
        ? Math.random() * 0.03 - 0.015
        : 0 // truly flat if inactive
    }
  }, [getBeatValue, active])

  const paint = useCallback((ctx: CanvasRenderingContext2D) => {
    const s = stateRef.current
    const len = s.heartData.length
    const step = (width - 4) / len
    const baseY = height / 2
    const yFactor = height * 0.40

    ctx.clearRect(0, 0, width, height)

    // ✨ Glow effect for critical status
    if (status === 'critical') {
      ctx.shadowColor = strokeColor
      ctx.shadowBlur = 6
    } else {
      ctx.shadowBlur = 0
    }

    // ✨ Draw ECG line
    ctx.strokeStyle = strokeColor
    ctx.lineWidth = status === 'critical' ? 1.8 : 1.5
    ctx.beginPath()
    ctx.moveTo(0, baseY)

    let heartIndex = (s.heartDataIndex + 1) % len
    let lastX = 0
    let lastY = baseY

    for (let i = 0; i < len; i++) {
      const x = i * step
      const y = baseY - s.heartData[heartIndex] * yFactor
      ctx.lineTo(x, y)
      lastX = x
      lastY = y
      heartIndex = (heartIndex + 1) % len
    }
    ctx.stroke()

    // ✨ Glowing dot at the current position
    ctx.beginPath()
    ctx.fillStyle = strokeColor
    if (status === 'critical') {
      ctx.shadowColor = strokeColor
      ctx.shadowBlur = 10
    }
    ctx.arc(lastX, lastY, status === 'critical' ? 2.5 : 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.shadowBlur = 0
  }, [width, height, strokeColor, status])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const s = stateRef.current
    s.heartData = new Array(Math.max(80, Math.floor(width * 0.45))).fill(0)
    s.heartDataIndex = 0
    s.beatDataIndex = -1
    s.BANG = false

    // ✨ Start draw loop at ~33 fps
    intervalRef.current = setInterval(() => {
      updateData()
      paint(ctx)
    }, 30)

    // ✨ Trigger beats based on BPM
    const beatInterval = Math.round(60000 / Math.max(40, Math.min(180, bpm)))
    bangTimerRef.current = setInterval(() => {
      stateRef.current.BANG = true
      stateRef.current.beatDataIndex = 0
    }, beatInterval)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (bangTimerRef.current) clearInterval(bangTimerRef.current)
    }
  }, [width, height, bpm, updateData, paint])

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className={className}
      style={{ display: 'block', width: '100%', height: `${height}px` }}
    />
  )
}
