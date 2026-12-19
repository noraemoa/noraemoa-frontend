import { useState } from 'react'
import { login } from '../api/authApi'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { getErrorMessage } from '../../../shared/api/errorMessage'
import AuthLayout from '../components/AuthLayout'
import ui from '../../../shared/styles/ui.module.css'
import styles from '../components/AuthLayout.module.css'

export default function LoginPage() {
  const [isSubmitted, setSubmit] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const navigate = useNavigate()
  // 로그인이 필요한 페이지에서 넘어왔다면 그 페이지로 돌려보낸다.
  const from = (useLocation().state as { from?: string } | null)?.from ?? '/'

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitted) return

    try {
      setSubmit(true)
      setErrorMessage('')
      await login(email, password)
      setEmail('')
      setPassword('')
      navigate(from, { replace: true })
    } catch (err) {
      console.error(err)
      setErrorMessage(
        getErrorMessage(
          err,
          '로그인에 실패했습니다. 이메일과 비밀번호를 확인해주세요.'
        )
      )
    } finally {
      setSubmit(false)
    }
  }

  return (
    <AuthLayout
      title="다시 만나서 반가워요"
      description="모아둔 노래를 이어서 들어보세요."
      footer={
        <>
          아직 계정이 없으신가요?
          <NavLink to="/signup">회원가입</NavLink>
        </>
      }
    >
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="email">이메일</label>
          <input
            id="email"
            className={ui.input}
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@email.com"
            autoComplete="email"
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="password">비밀번호</label>
          <input
            id="password"
            className={ui.input}
            type="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="비밀번호"
            autoComplete="current-password"
            required
          />
        </div>

        {errorMessage && <p className={ui.errorText}>{errorMessage}</p>}

        <button
          type="submit"
          className={`${ui.btnPrimary} ${styles.submit}`}
          disabled={isSubmitted}
        >
          {isSubmitted ? '로그인 중' : '로그인'}
        </button>
      </form>
    </AuthLayout>
  )
}
