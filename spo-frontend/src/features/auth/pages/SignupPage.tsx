import { useState } from 'react'
import { login, signup } from '../api/authApi'
import { NavLink, useNavigate } from 'react-router-dom'
import { getErrorMessage } from '../../../shared/api/errorMessage'
import AuthLayout from '../components/AuthLayout'
import ui from '../../../shared/styles/ui.module.css'
import styles from '../components/AuthLayout.module.css'

export default function SignupPage() {
  const [isSubmitted, setSubmit] = useState(false)
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitted) return

    try {
      setSubmit(true)
      setErrorMessage('')
      await signup(email, username, password)
      await login(email, password)
      setEmail('')
      setUsername('')
      setPassword('')
      navigate(`/me/taste-profile/1`)
    } catch (err) {
      console.error(err)
      setErrorMessage(
        getErrorMessage(
          err,
          '회원가입에 실패했습니다. 입력한 정보를 다시 확인해 주세요.'
        )
      )
    } finally {
      setSubmit(false)
    }
  }

  return (
    <AuthLayout
      title="노래를 모아볼까요?"
      description="가입하면 간단한 질문 8개로 음악 취향을 알아봐요."
      footer={
        <>
          이미 계정이 있으신가요?
          <NavLink to="/login">로그인</NavLink>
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
          <label htmlFor="username">닉네임</label>
          <input
            id="username"
            className={ui.input}
            type="text"
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="다른 사람에게 보이는 이름"
            autoComplete="nickname"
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
            autoComplete="new-password"
            required
          />
        </div>

        {errorMessage && <p className={ui.errorText}>{errorMessage}</p>}

        <button
          type="submit"
          className={`${ui.btnPrimary} ${styles.submit}`}
          disabled={isSubmitted}
        >
          {isSubmitted ? '가입 중' : '가입하고 시작하기'}
        </button>
      </form>
    </AuthLayout>
  )
}
