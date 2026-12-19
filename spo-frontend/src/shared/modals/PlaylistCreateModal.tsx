import { useEffect, useState } from 'react'
import ReactModal from 'react-modal'
import { getErrorMessage } from '../api/errorMessage'
import ui from '../styles/ui.module.css'

interface Props {
  isOpen: boolean
  onClose: () => void
  onCreated: (newId: number) => void
  addApi: (title: string) => Promise<{ id: number }>
  title: string
  placeholder: string
  submitLabel: string
}

export default function PlaylistCreateModal({
  isOpen,
  onClose,
  onCreated,
  addApi,
  title,
  placeholder,
  submitLabel,
}: Props) {
  const [isSubmitting, setSubmitting] = useState(false)
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (isOpen) return
    setValue('')
    setError('')
  }, [isOpen])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const text = value.trim()
    if (isSubmitting || !text) return

    try {
      setSubmitting(true)
      setError('')
      const res = await addApi(text)
      onCreated(res.id)
    } catch (err) {
      console.error(err)
      setError(
        getErrorMessage(err, '만들지 못했어요. 잠시 후 다시 시도해주세요.')
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={isSubmitting ? undefined : onClose}
      className={ui.modal}
      overlayClassName={ui.overlay}
      ariaHideApp={false}
      contentLabel={title}
    >
      <form onSubmit={handleSubmit}>
        <div className={ui.modalHeader}>
          <h2 className={ui.modalTitle}>{title}</h2>
        </div>
        <input
          className={ui.input}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          aria-label={title}
          maxLength={500}
          autoFocus
          required
        />
        {error && <p className={ui.errorText}>{error}</p>}
        <div className={ui.modalActions}>
          <button
            type="button"
            className={ui.btnGhost}
            onClick={onClose}
            disabled={isSubmitting}
          >
            취소
          </button>
          <button
            type="submit"
            className={ui.btnPrimary}
            disabled={isSubmitting}
          >
            {isSubmitting ? '만드는 중' : submitLabel}
          </button>
        </div>
      </form>
    </ReactModal>
  )
}
