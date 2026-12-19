import { useCallback, useEffect, useRef, type RefObject } from 'react'

const COLUMN = 4
const MAX_SNOW = 22
const STILL_SNOW = 16
const START_RADIUS = 12
const MAX_RADIUS = 56
const STEP_MS = 1000 / 60
const FULL_CIRCLE = Math.PI * 2
// 아주 긴 페이지에서 캔버스가 브라우저 한도를 넘지 않게 해상도를 낮추는 기준
const MAX_CANVAS_PIXELS = 16_000_000
const MAX_CANVAS_SIDE = 16_000

type Flake = { x: number; y: number; r: number; vy: number; phase: number }

const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v))

interface SnowControls {
  setTarget: (target: HTMLElement | null) => void
  resetBall: () => void
}

// 캔버스의 부모 전체에 눈을 내린다.
// pileTarget 이 있으면 그 윗면에 눈이 쌓이고, 눈덩이를 끌어서 굴릴 수 있다.
export function useSnow(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  pileTarget: HTMLElement | null
) {
  const controlsRef = useRef<SnowControls | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const root = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    if (!canvas || !root || !ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let target: HTMLElement | null = null
    let width = 0
    let height = 0
    let ratio = 1
    let left = 0
    let right = 0
    let top = 0
    let snow: number[] = []
    let flakes: Flake[] = []
    let ball: { x: number; r: number; angle: number } | null = null
    let dragging = false
    let frame = 0
    let ticks = 0
    let lastTime = 0
    let pending = 0

    const clampBallX = (x: number, r: number) =>
      clamp(x, left + r * 0.5, Math.max(left + r * 0.5, right - r * 0.5))

    const ballY = (r: number) => top - r + 1

    const measure = () => {
      if (!target) return
      const rootRect = root.getBoundingClientRect()
      const targetRect = target.getBoundingClientRect()
      left = targetRect.left - rootRect.left + 26
      right = targetRect.right - rootRect.left - 26
      top = targetRect.top - rootRect.top
      const columns = Math.max(1, Math.ceil((right - left) / COLUMN))
      if (snow.length !== columns)
        snow = new Array(columns).fill(reducedMotion.matches ? STILL_SNOW : 0)
      ball ??= { x: left + 40, r: START_RADIUS, angle: 0 }
      ball.x = clampBallX(ball.x, ball.r)
    }

    const draw = () => {
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.clearRect(0, 0, width, height)

      if (!reducedMotion.matches) {
        ctx.fillStyle = 'rgba(244, 247, 251, 0.85)'
        for (const f of flakes) {
          ctx.beginPath()
          ctx.arc(f.x, f.y, f.r, 0, FULL_CIRCLE)
          ctx.fill()
        }
      }

      if (!ball) return

      ctx.beginPath()
      ctx.moveTo(left - 4, top + 1)
      snow.forEach((h, i) => ctx.lineTo(left + i * COLUMN + 2, top + 1 - h))
      ctx.lineTo(right + 4, top + 1)
      ctx.closePath()
      ctx.fillStyle = '#EEF4FA'
      ctx.fill()

      const { x, r, angle } = ball
      const y = ballY(r)
      ctx.beginPath()
      ctx.arc(x, y, r, 0, FULL_CIRCLE)
      ctx.fillStyle = '#F7FAFD'
      ctx.fill()
      ctx.lineWidth = 1.5
      ctx.strokeStyle = '#B9CBDD'
      ctx.stroke()
      ctx.fillStyle = '#C9D8E6'
      for (let k = 0; k < 5; k++) {
        const a = angle + (k * FULL_CIRCLE) / 5
        ctx.beginPath()
        ctx.arc(
          x + Math.cos(a) * r * 0.55,
          y + Math.sin(a) * r * 0.55,
          Math.max(1.2, r * 0.08),
          0,
          FULL_CIRCLE
        )
        ctx.fill()
      }

      if (dragging) {
        ctx.font = '700 12px "Pretendard Variable", sans-serif'
        ctx.textAlign = 'center'
        ctx.fillStyle = '#F4F7FB'
        ctx.fillText(`${Math.round(r * 0.8)}cm`, x, y - r - 8)
      }
    }

    const step = () => {
      ticks++
      if (ticks % 30 === 0) measure()

      for (const f of flakes) {
        f.y += f.vy
        f.x += Math.sin((ticks + f.phase) * 0.02) * 0.4
        if (f.x < 0) f.x += width
        if (f.x > width) f.x -= width

        let landed = false
        if (f.x >= left && f.x < right) {
          const c = Math.min(snow.length - 1, Math.floor((f.x - left) / COLUMN))
          if (f.y >= top - snow[c] && f.y < top + 6) {
            landed = true
            snow[c] = Math.min(MAX_SNOW, snow[c] + 0.7)
            for (const n of [c - 1, c + 1])
              if (n >= 0 && n < snow.length)
                snow[n] = Math.min(MAX_SNOW, snow[n] + 0.25)
          }
        }
        if (landed || f.y > height) {
          f.y = -5
          f.x = Math.random() * width
        }
      }

      if (ticks % 8 === 0)
        for (let i = 1; i < snow.length - 1; i++)
          snow[i] += ((snow[i - 1] + snow[i + 1]) / 2 - snow[i]) * 0.2
    }

    // 주사율이 높은 화면에서도 같은 속도로 내리도록 60fps 간격으로 나눠 움직인다.
    const loop = (time: number) => {
      pending = Math.min(pending + time - (lastTime || time), STEP_MS * 3)
      lastTime = time
      while (pending >= STEP_MS) {
        step()
        pending -= STEP_MS
      }
      draw()
      frame = requestAnimationFrame(loop)
    }

    const drawIfStill = () => {
      if (!frame) draw()
    }

    const sync = () => {
      cancelAnimationFrame(frame)
      frame = 0
      if (!reducedMotion.matches) {
        lastTime = 0
        frame = requestAnimationFrame(loop)
        return
      }
      if (!snow.some((h) => h > 0)) snow.fill(STILL_SNOW)
      draw()
    }

    const resize = () => {
      width = root.clientWidth
      height = root.clientHeight
      ratio = Math.min(
        window.devicePixelRatio || 1,
        2,
        Math.sqrt(MAX_CANVAS_PIXELS / (width * height)),
        MAX_CANVAS_SIDE / height
      )
      canvas.width = width * ratio
      canvas.height = height * ratio

      // 디자인 화면(높이 1060)에서 150개. 더 긴 페이지도 같은 밀도로 내리게 한다.
      const count = clamp(Math.round((height / 1060) * 150), 150, 400)
      flakes = flakes.slice(0, count)
      while (flakes.length < count)
        flakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 1 + Math.random() * 2.2,
          vy: 0.6 + Math.random() * 1.2,
          phase: Math.random() * 600,
        })
      measure()
      draw()
    }

    const toLocal = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect()
      return { x: clientX - rect.left, y: clientY - rect.top }
    }

    const hitsBall = (clientX: number, clientY: number) => {
      if (!ball) return false
      const p = toLocal(clientX, clientY)
      return Math.hypot(p.x - ball.x, p.y - ballY(ball.r)) <= ball.r + 12
    }

    const handleDown = (e: PointerEvent) => {
      if (!hitsBall(e.clientX, e.clientY)) return
      dragging = true
      root.setPointerCapture(e.pointerId)
      e.preventDefault()
      drawIfStill()
    }

    const handleMove = (e: PointerEvent) => {
      if (!dragging || !ball) return
      const from = ball.x
      const to = clampBallX(toLocal(e.clientX, e.clientY).x, ball.r)
      const dx = to - from
      const steps = Math.ceil(Math.abs(dx) / 3)
      const reach = ball.r * 0.6
      let gain = 0
      for (let s = 1; s <= steps; s++) {
        const x = from + dx * (s / steps)
        const first = Math.max(0, Math.floor((x - reach - left) / COLUMN))
        const last = Math.min(
          snow.length - 1,
          Math.floor((x + reach - left) / COLUMN)
        )
        for (let c = first; c <= last; c++) {
          const take = Math.min(snow[c], 0.6)
          snow[c] -= take
          gain += take
        }
      }
      ball.r = Math.min(MAX_RADIUS, Math.sqrt(ball.r ** 2 + gain * 1.6))
      ball.angle += dx / ball.r
      ball.x = clampBallX(to, ball.r)
      drawIfStill()
    }

    const handleUp = () => {
      if (!dragging) return
      dragging = false
      drawIfStill()
    }

    // 터치로 눈덩이를 굴리는 동안 화면이 스크롤되지 않게 한다.
    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0]
      if (hitsBall(touch.clientX, touch.clientY)) e.preventDefault()
    }

    resize()
    sync()

    const observer = new ResizeObserver(resize)
    observer.observe(root)

    controlsRef.current = {
      setTarget: (next) => {
        if (target) observer.unobserve(target)
        target = next
        snow = []
        ball = null
        dragging = false
        left = right = top = 0
        if (target) observer.observe(target)
        measure()
        drawIfStill()
      },
      resetBall: () => {
        if (!target) return
        ball = { x: left + 40, r: START_RADIUS, angle: 0 }
        drawIfStill()
      },
    }

    reducedMotion.addEventListener('change', sync)
    root.addEventListener('pointerdown', handleDown)
    root.addEventListener('pointermove', handleMove)
    root.addEventListener('pointerup', handleUp)
    root.addEventListener('pointercancel', handleUp)
    root.addEventListener('touchstart', handleTouchStart, { passive: false })

    return () => {
      controlsRef.current = null
      cancelAnimationFrame(frame)
      observer.disconnect()
      reducedMotion.removeEventListener('change', sync)
      root.removeEventListener('pointerdown', handleDown)
      root.removeEventListener('pointermove', handleMove)
      root.removeEventListener('pointerup', handleUp)
      root.removeEventListener('pointercancel', handleUp)
      root.removeEventListener('touchstart', handleTouchStart)
    }
  }, [canvasRef])

  useEffect(() => {
    controlsRef.current?.setTarget(pileTarget)
  }, [pileTarget])

  return useCallback(() => controlsRef.current?.resetBall(), [])
}
