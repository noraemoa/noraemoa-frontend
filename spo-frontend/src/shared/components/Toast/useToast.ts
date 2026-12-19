import { useCallback, useEffect, useRef, useState } from 'react'

const TOAST_MS = 2600

export function useToast() {
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const showToast = useCallback((message: string) => {
    window.clearTimeout(timer.current)
    setToastMessage(message)
    timer.current = window.setTimeout(() => setToastMessage(null), TOAST_MS)
  }, [])

  return { toastMessage, showToast }
}
