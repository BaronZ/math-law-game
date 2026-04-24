import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../../../context/GameContext'
import AchievementBadge from '../../../components/AchievementBadge/AchievementBadge'
import styles from './Profile.module.css'

export default function Profile() {
  const { state, dispatch } = useGame()
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [nameInput, setNameInput] = useState(state.user.name)

  const accuracy =
    state.user.totalQuestions > 0
      ? Math.round((state.user.correctCount / state.user.totalQuestions) * 100)
      : 0

  const saveName = () => {
    const trimmed = nameInput.trim()
    if (trimmed) {
      dispatch({ type: 'SET_NAME', payload: trimmed })
    }
    setEditing(false)
  }

  return (
    <div className={styles.profile}>
      <h2 className={styles.title}>个人中心</h2>

      <div className={styles.card}>
        <div className={styles.nameRow}>
          {editing ? (
            <>
              <input
                className={styles.nameInput}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && saveName()}
                autoFocus
              />
              <button className={styles.smallBtn} onClick={saveName}>
                保存
              </button>
            </>
          ) : (
            <>
              <span className={styles.name}>{state.user.name}</span>
              <button className={styles.smallBtn} onClick={() => setEditing(true)}>
                修改昵称
              </button>
            </>
          )}
        </div>

        <div className={styles.statsGrid}>
          <div className={styles.statBox}>
            <div className={styles.statNum}>{state.user.totalScore}</div>
            <div className={styles.statLabel}>累计积分</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statNum}>{state.user.totalQuestions}</div>
            <div className={styles.statLabel}>答题总数</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statNum}>{state.user.correctCount}</div>
            <div className={styles.statLabel}>答对题数</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statNum}>{accuracy}%</div>
            <div className={styles.statLabel}>正确率</div>
          </div>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>错题本</h3>
          <button
            className={styles.linkBtn}
            onClick={() => navigate('/grade4/wrong-book')}
          >
            查看全部 →
          </button>
        </div>
        <p className={styles.hint}>
          共 {state.wrongQuestions.length} 道错题
        </p>
      </div>

      <div className={styles.card}>
        <h3 className={styles.sectionTitle}>成就徽章</h3>
        <AchievementBadge unlockedIds={state.achievements} />
      </div>

      <div className={styles.card}>
        <h3 className={styles.sectionTitle}>网站数据</h3>
        <div className={styles.visitRow}>
          <img
            src="https://hits.sh/github.com/BaronZ/math-law-game.svg?style=flat-square&label=本站访问量&color=ff8c42"
            alt="本站访问量"
            className={styles.visitImg}
          />
        </div>
      </div>
    </div>
  )
}
