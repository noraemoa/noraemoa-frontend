import type { ReactNode } from 'react'
import Logo from '../../../widgets/Logo/Logo'
import styles from './AuthLayout.module.css'

interface AuthLayoutProps {
  title: string
  description: string
  children: ReactNode
  footer: ReactNode
}

export default function AuthLayout({
  title,
  description,
  children,
  footer,
}: AuthLayoutProps) {
  return (
    <main className={styles.page}>
      <div className={styles.box}>
        <Logo />
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
        {children}
        <p className={styles.footer}>{footer}</p>
      </div>
    </main>
  )
}
