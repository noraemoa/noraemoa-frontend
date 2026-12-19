import { Link } from 'react-router-dom'
import ui from '../shared/styles/ui.module.css'

export default function NotFound() {
  return (
    <div className={ui.page}>
      <div className={ui.empty}>
        <h1 className={ui.emptyTitle}>페이지를 찾을 수 없어요</h1>
        <p className={ui.pageDesc}>주소가 바뀌었거나 사라진 페이지예요.</p>
        <br />
        <Link to="/" className={ui.btnPrimary}>
          홈으로 가기
        </Link>
      </div>
    </div>
  )
}
