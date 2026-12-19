import {
  LuCalendarHeart,
  LuHouse,
  LuMessageCircle,
  LuUser,
} from 'react-icons/lu'

export const navItems = [
  { to: '/', label: '홈', icon: LuHouse, end: true },
  { to: '/community', label: '플리 요청', icon: LuMessageCircle, end: false },
  { to: '/today', label: '오늘의 한 곡', icon: LuCalendarHeart, end: false },
  { to: '/profile', label: '내 음악', icon: LuUser, end: false },
]
