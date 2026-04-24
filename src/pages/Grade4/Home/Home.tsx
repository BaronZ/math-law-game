import { useNavigate } from 'react-router-dom'
import { useGame } from '../../../context/GameContext'
import { laws } from '../../../data/laws'
import styles from './Home.module.css'

const entries = [
  { to: '/grade4/learn', label: '知识学习', icon: '📚', desc: '五大运算律，轻松掌握', color: '#4A90D9' },
  { to: '/grade4/practice', label: '练习场', icon: '✏️', desc: '分类型练习，巩固提升', color: '#66BB6A' },
  { to: '/grade4/challenge', label: '挑战赛', icon: '⏱️', desc: '限时速算，挑战极限', color: '#FF8C42' },
  { to: '/grade4/profile', label: '个人中心', icon: '🏅', desc: '查看成就与错题', color: '#AB47BC' },
]

export default function Home() {
  const { state } = useGame()
  const navigate = useNavigate()
  const learnedCount = Object.values(state.learnProgress).filter(Boolean).length

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <h1 className={styles.title}>运算律大冒险</h1>
        <p className={styles.subtitle}>小学四年级数学 · 让计算变得更简单</p>
        <div className={styles.scoreBoard}>
          <div className={styles.scoreItem}>
            <div className={styles.scoreNum}>{state.user.totalScore}</div>
            <div className={styles.scoreLabel}>累计积分</div>
          </div>
          <div className={styles.scoreItem}>
            <div className={styles.scoreNum}>{state.user.correctCount}</div>
            <div className={styles.scoreLabel}>答对题数</div>
          </div>
          <div className={styles.scoreItem}>
            <div className={styles.scoreNum}>
              {state.user.totalQuestions > 0
                ? Math.round((state.user.correctCount / state.user.totalQuestions) * 100)
                : 0}%
            </div>
            <div className={styles.scoreLabel}>正确率</div>
          </div>
          <div className={styles.scoreItem}>
            <div className={styles.scoreNum}>
              {learnedCount}/{laws.length}
            </div>
            <div className={styles.scoreLabel}>已学定律</div>
          </div>
        </div>
      </section>

      <section className={styles.entries}>
        {entries.map((item) => (
          <button
            key={item.to}
            className={styles.entryCard}
            style={{ borderTop: `4px solid ${item.color}` }}
            onClick={() => navigate(item.to)}
          >
            <div className={styles.entryIcon} style={{ background: item.color + '18' }}>
              {item.icon}
            </div>
            <div className={styles.entryLabel}>{item.label}</div>
            <div className={styles.entryDesc}>{item.desc}</div>
          </button>
        ))}
      </section>
    </div>
  )
}
