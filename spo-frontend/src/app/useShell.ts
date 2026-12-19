import { useOutletContext } from 'react-router-dom'

export interface ShellContext {
  refreshPlaylists: () => void
  playlistVersion: number
  // 크리스마스 테마에서 눈이 쌓일 요소를 등록한다.
  setSnowTarget: (target: HTMLElement | null) => void
  resetSnowball: () => void
}

export const useShell = () => useOutletContext<ShellContext>()
