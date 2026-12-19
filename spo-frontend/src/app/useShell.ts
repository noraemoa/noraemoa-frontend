import { useOutletContext } from 'react-router-dom'

export interface ShellContext {
  refreshPlaylists: () => void
  playlistVersion: number
}

export const useShell = () => useOutletContext<ShellContext>()
