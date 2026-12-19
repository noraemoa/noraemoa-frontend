import { useLayoutEffect } from 'react'

// 모달이 열려 있는 동안 뒤 화면이 스크롤되지 않게 한다.
// 스크롤바가 사라진 만큼 여백을 채워 화면이 옆으로 밀리지 않게 한다.
export function useScrollLock(locked: boolean) {
  useLayoutEffect(() => {
    if (!locked) return
    const { style } = document.body
    const prev = { overflow: style.overflow, paddingRight: style.paddingRight }
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    style.overflow = 'hidden'
    style.paddingRight = `${scrollbar}px`
    return () => {
      style.overflow = prev.overflow
      style.paddingRight = prev.paddingRight
    }
  }, [locked])
}
