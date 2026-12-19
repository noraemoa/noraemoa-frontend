import { useState, type Ref } from 'react'
import { useNavigate } from 'react-router-dom'
import { LuArrowRight } from 'react-icons/lu'
import { getErrorMessage } from '../../../../shared/api/errorMessage'
import { useAuthStore } from '../../../../shared/auth/authStore'
import { useThemeStore } from '../../../../shared/theme/themeStore'
import ui from '../../../../shared/styles/ui.module.css'
import { addRequest } from '../../api/RequestApi'
import styles from './RequestPrompt.module.css'

const EXAMPLES = {
  lemon: [
    '비 오는 밤에 듣기 좋은 잔잔한 노래',
    '퇴근길에 기분 전환되는 신나는 곡',
    '집중할 때 틀어둘 가사 없는 음악',
  ],
  christmas: [
    '크리스마스 이브에 듣는 캐럴',
    '눈 오는 밤 창가에서 듣기 좋은 노래',
    '연말 파티 분위기 띄우는 곡',
  ],
}

export default function RequestPrompt({
  onCreated,
  formRef,
}: {
  onCreated: () => void
  formRef?: Ref<HTMLFormElement>
}) {
  const [prompt, setPrompt] = useState('')
  const [isSubmitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const theme = useThemeStore((s) => s.theme)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const text = prompt.trim()
    if (isSubmitting || !text) return
    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    try {
      setSubmitting(true)
      setError('')
      const res = await addRequest(text)
      onCreated()
      navigate(`/detail/request/${res.id}`)
    } catch (err) {
      console.error(err)
      setError(
        getErrorMessage(
          err,
          '플리를 만들지 못했어요. 잠시 후 다시 시도해주세요.'
        )
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <form ref={formRef} className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="지금 기분이나 상황을 적어보세요"
          aria-label="지금 기분이나 상황"
          maxLength={500}
          disabled={isSubmitting}
        />
        <button
          type="submit"
          className={ui.btnPrimary}
          disabled={isSubmitting || !prompt.trim()}
        >
          {isSubmitting ? '고르는 중' : '추천받기'}
          <LuArrowRight size={18} aria-hidden="true" />
        </button>
      </form>

      {error && <p className={`${ui.errorText} ${styles.error}`}>{error}</p>}

      <div className={styles.examples}>
        {EXAMPLES[theme].map((example) => (
          <button
            key={example}
            type="button"
            className={ui.chip}
            onClick={() => setPrompt(example)}
            disabled={isSubmitting}
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  )
}
