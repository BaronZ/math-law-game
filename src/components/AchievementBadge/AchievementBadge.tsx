import { achievements } from '../../data/achievements'
import styles from './AchievementBadge.module.css'

interface Props {
  unlockedIds: string[]
}

export default function AchievementBadge({ unlockedIds }: Props) {
  return (
    <div className={styles.grid}>
      {achievements.map((a) => {
        const unlocked = unlockedIds.includes(a.id)
        return (
          <div
            key={a.id}
            className={`${styles.badge} ${unlocked ? styles.unlocked : styles.locked}`}
          >
            <div className={styles.icon}>{unlocked ? a.icon : '🔒'}</div>
            <div className={styles.name}>{a.name}</div>
            <div className={styles.desc}>{a.description}</div>
          </div>
        )
      })}
    </div>
  )
}
