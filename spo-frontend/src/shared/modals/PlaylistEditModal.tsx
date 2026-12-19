import React, { useEffect, useState } from 'react'
import ReactModal from 'react-modal'
import { LuX } from 'react-icons/lu'
import CoverArt from '../components/CoverArt/CoverArt'
import { getErrorMessage } from '../api/errorMessage'
import ui from '../styles/ui.module.css'
import styles from './PlaylistEditModal.module.css'

// 백엔드가 받는 형식과 용량
const ALLOWED_IMAGE_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
]
const MAX_IMAGE_SIZE = 10 * 1024 * 1024

interface Props {
  isOpen: boolean
  onClose: () => void
  fileInputRef: React.RefObject<HTMLInputElement | null>
  uploadThumbnail: (file: File) => Promise<void>
  updateTitle: (title: string) => Promise<void>
  preview: string | null
  title: string
  onSave: () => Promise<void>
}

export default function PlaylistEditModal({
  isOpen,
  onClose,
  fileInputRef,
  uploadThumbnail,
  updateTitle,
  preview,
  title,
  onSave,
}: Props) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(preview)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isUploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [newTitle, setNewTitle] = useState(title)

  useEffect(() => {
    setPreviewUrl(preview)
  }, [preview])

  useEffect(() => {
    setNewTitle(title)
  }, [title, isOpen])

  useEffect(() => {
    if (!isOpen) {
      if (previewUrl?.startsWith('blob:')) URL.revokeObjectURL(previewUrl)
      setSelectedFile(null)
      setError(null)
      setPreviewUrl(preview)
    }
  }, [isOpen, preview, previewUrl])

  //닫을때 초기화
  useEffect(() => {
    if (!isOpen) {
      setSelectedFile(null)
      setError(null)
      setPreviewUrl(preview)
    }
  }, [isOpen, preview])

  const handleClickThumbnail = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setError('PNG, JPG, WEBP, GIF 이미지만 업로드할 수 있어요.')
      e.target.value = ''
      return
    }
    if (file.size > MAX_IMAGE_SIZE) {
      setError('이미지는 10MB 이하만 업로드할 수 있어요.')
      e.target.value = ''
      return
    }
    setError(null)

    if (previewUrl?.startsWith('blob:')) URL.revokeObjectURL(previewUrl)
    const nextPreview = URL.createObjectURL(file)

    setSelectedFile(file)
    setPreviewUrl(nextPreview)

    e.target.value = ''
  }

  const handleSubmit = async () => {
    if (!newTitle.trim()) {
      setError('제목을 입력해주세요.')
      return
    }
    if (isUploading) return

    try {
      setUploading(true)
      setError(null)
      const titleChanged = newTitle.trim() !== title
      if (selectedFile) await uploadThumbnail(selectedFile)
      if (titleChanged) await updateTitle(newTitle.trim())
      if (!selectedFile && !titleChanged) {
        onClose()
        return
      }
      await onSave()
      onClose()
    } catch (err) {
      setError(
        getErrorMessage(err, '저장에 실패했어요. 잠시 후 다시 시도해주세요.')
      )
      console.log(err)
    } finally {
      setUploading(false)
    }
  }

  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={isUploading ? undefined : onClose}
      className={`${ui.modal} ${styles.modal}`}
      overlayClassName={ui.overlay}
      ariaHideApp={false}
      contentLabel="표지와 제목 수정"
      shouldCloseOnOverlayClick={!isUploading}
    >
      <div className={ui.modalHeader}>
        <h2 className={ui.modalTitle}>표지와 제목 수정</h2>
        <button
          type="button"
          className={ui.iconBtn}
          aria-label="닫기"
          onClick={onClose}
          disabled={isUploading}
        >
          <LuX size={20} />
        </button>
      </div>
      <div className={styles.body}>
        <button
          type="button"
          onClick={handleClickThumbnail}
          className={styles.thumbnailButton}
        >
          <CoverArt
            src={previewUrl}
            title={newTitle || title}
            className={styles.thumbnailPreview}
          />
          <span className={styles.thumbnailHint}>이미지 변경</span>
        </button>

        <input
          type="file"
          accept={ALLOWED_IMAGE_TYPES.join(',')}
          ref={fileInputRef}
          hidden
          onChange={handleFileChange}
        />
        <div className={styles.formArea}>
          <label className={styles.label} htmlFor="playlist-title">
            제목
          </label>
          <input
            id="playlist-title"
            className={ui.input}
            type="text"
            name="name"
            value={newTitle}
            maxLength={500}
            onChange={(e) => setNewTitle(e.target.value)}
            required
          />
          {error && <p className={ui.errorText}>{error}</p>}

          <div className={ui.modalActions}>
            <button
              type="button"
              className={ui.btnGhost}
              onClick={onClose}
              disabled={isUploading}
            >
              취소
            </button>
            <button
              type="button"
              className={ui.btnPrimary}
              onClick={handleSubmit}
              disabled={isUploading}
            >
              {isUploading ? '저장 중' : '저장'}
            </button>
          </div>
        </div>
      </div>
    </ReactModal>
  )
}
