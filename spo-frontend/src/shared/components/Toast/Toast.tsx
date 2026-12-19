import { createPortal } from 'react-dom'
import styles from './Toast.module.css'

export default function Toast({ message }: { message: string | null }) {
  return createPortal(
    <div role="status" className={styles.region}>
      {message && (
        <div key={message} className={styles.toast}>
          {message}
        </div>
      )}
    </div>,
    document.body
  )
}
