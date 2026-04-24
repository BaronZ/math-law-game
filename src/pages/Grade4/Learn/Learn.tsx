import { laws } from '../../../data/laws'
import { useGame } from '../../../context/GameContext'
import LawCard from '../../../components/LawCard/LawCard'
import styles from './Learn.module.css'

export default function Learn() {
  const { state, dispatch } = useGame()
  const learnedCount = Object.values(state.learnProgress).filter(Boolean).length

  return (
    <div className={styles.learn}>
      <header className={styles.header}>
        <h2 className={styles.title}>知识学习</h2>
        <div className={styles.progress}>
          学习进度：{learnedCount}/{laws.length} 个定律
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{ width: `${(learnedCount / laws.length) * 100}%` }}
            />
          </div>
        </div>
      </header>

      <div className={styles.list}>
        {laws.map((law) => (
          <LawCard
            key={law.type}
            law={law}
            learned={!!state.learnProgress[law.type]}
            onMarkLearned={() => dispatch({ type: 'MARK_LEARNED', payload: law.type })}
          />
        ))}
      </div>
    </div>
  )
}
