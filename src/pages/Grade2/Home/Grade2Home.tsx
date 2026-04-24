import { useNavigate } from 'react-router-dom'
import styles from './Grade2Home.module.css'

const entries = [
  { to: '/grade2/chinese', label: '语文乐园', icon: '📖', desc: '认字·听写·填空', color: '#66BB6A' },
  { to: '/grade2/math', label: '数学乐园', icon: '🔢', desc: '捕鱼·泡泡·图形', color: '#FF8C42' },
  { to: '/grade2/profile', label: '我的成就', icon: '🏆', desc: '查看积分与星星', color: '#AB47BC' },
]

export default function Grade2Home() {
  const navigate = useNavigate()

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.mascot}>🐼</div>
        <h1 className={styles.title}>二年级知识乐园</h1>
        <p className={styles.subtitle}>小朋友，准备好开始快乐学习了吗？</p>
      </section>

      <section className={styles.entries}>
        {entries.map((item) => (
          <button
            key={item.to}
            className={styles.entryCard}
            style={{ borderTop: `5px solid ${item.color}` }}
            onClick={() => navigate(item.to)}
          >
            <div className={styles.entryIcon} style={{ background: item.color + '18' }}>
              {item.icon}
            </div>
            <div className={styles.entryContent}>
              <div className={styles.entryLabel}>{item.label}</div>
              <div className={styles.entryDesc}>{item.desc}</div>
            </div>
            <span className={styles.entryArrow} style={{ color: item.color }}>→</span>
          </button>
        ))}
      </section>
    </div>
  )
}
