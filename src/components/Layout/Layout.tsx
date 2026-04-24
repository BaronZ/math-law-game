import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom'
import styles from './Layout.module.css'

const grade4Nav = [
  { to: '/grade4', label: '首页' },
  { to: '/grade4/learn', label: '知识学习' },
  { to: '/grade4/practice', label: '练习场' },
  { to: '/grade4/challenge', label: '挑战赛' },
  { to: '/grade4/profile', label: '个人中心' },
]

const grade2Nav = [
  { to: '/grade2', label: '首页' },
  { to: '/grade2/chinese', label: '语文乐园' },
  { to: '/grade2/math', label: '数学乐园' },
  { to: '/grade2/profile', label: '我的成就' },
]

export default function Layout() {
  const location = useLocation()
  const navigate = useNavigate()
  const path = location.pathname

  const isGrade4 = path.startsWith('/grade4')
  const isGrade2 = path.startsWith('/grade2')
  const isProjectSelect = path === '/'

  const navItems = isGrade4 ? grade4Nav : isGrade2 ? grade2Nav : []
  const logo = isGrade4 ? '运算律大冒险' : isGrade2 ? '二年级知识乐园' : '快乐学习站'
  const footer = isGrade4
    ? '运算律大冒险 - 小学四年级数学学习助手'
    : isGrade2
      ? '二年级知识乐园 - 快乐学习每一天'
      : '快乐学习站 - 小学学习助手'

  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <span className={styles.logo} onClick={() => navigate(isProjectSelect ? '/' : isGrade4 ? '/grade4' : '/grade2')}>
            {logo}
          </span>
          {!isProjectSelect && (
            <ul className={styles.navList}>
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => (isActive ? styles.active : '')}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>{footer}</footer>
    </div>
  )
}
