import { useNavigate } from 'react-router-dom'
import styles from './Grade1Home.module.css'

const entries = [
  { to: '/grade1/chinese', label: '语文乐园', icon: '📖', desc: '拼音·识字·笔画', color: '#66BB6A' },
  { to: '/grade1/math', label: '数学乐园', icon: '🔢', desc: '排队·比大小·喂动物', color: '#4A90D9' },
  { to: '/grade1/profile', label: '我的星星', icon: '⭐', desc: '查看小星星', color: '#FF6B9D' },
]

export default function Grade1Home() {
  const navigate = useNavigate()

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.mascot}>🐻</div>
        <h1 className={styles.title}>一年级知识乐园</h1>
        <p className={styles.subtitle}>小朋友，欢迎来到知识乐园！</p>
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
