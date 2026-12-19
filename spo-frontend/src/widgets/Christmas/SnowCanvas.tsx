import { useImperativeHandle, useRef, type Ref } from 'react'
import styles from './Christmas.module.css'
import { useSnow } from './useSnow'

export interface SnowCanvasHandle {
  resetBall: () => void
}

interface SnowCanvasProps {
  // 눈이 쌓일 요소. 없으면 눈송이만 내린다.
  pileTarget?: HTMLElement | null
  ref?: Ref<SnowCanvasHandle>
}

// position 이 있는 부모 바로 아래에 두면 그 부모 전체를 덮는다.
export default function SnowCanvas({
  pileTarget = null,
  ref,
}: SnowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const resetBall = useSnow(canvasRef, pileTarget)
  useImperativeHandle(ref, () => ({ resetBall }), [resetBall])

  return <canvas ref={canvasRef} className={styles.snow} aria-hidden="true" />
}
