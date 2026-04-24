import { Outlet, NavLink } from 'react-router-dom'
import styles from './Layout.module.css'

const navItems = [
  { to: '/', label: '首页' },
  { to: '/learn', label: '知识学习' },
  { to: '/practice', label: '练习场' },
  { to: '/challenge', label: '挑战赛' },
  { to: '/profile', label: '个人中心' },
]

export default function Layout() {
  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <span className={styles.logo}>运算律大冒险</span>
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
        </div>
      </nav>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        运算律大冒险 - 小学四年级数学学习助手
      </footer>
    </div>
  )
}
