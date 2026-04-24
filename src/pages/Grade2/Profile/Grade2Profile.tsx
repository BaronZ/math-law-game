import { useState } from 'react'
import styles from './Grade2Profile.module.css'

export default function Grade2Profile() {
  const [scores] = useState({
    chinese: { recognize: 0, dictation: 0, fillblank: 0 },
    math: { fishing: 0, bubbles: 0, shapes: 0 },
  })

  const totalStars =
    scores.chinese.recognize +
    scores.chinese.dictation +
    scores.chinese.fillblank +
    scores.math.fishing +
    scores.math.bubbles +
    scores.math.shapes

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>🏆 我的成就</h2>

      <div className={styles.card}>
        <div className={styles.totalRow}>
          <div className={styles.totalNum}>{totalStars}</div>
          <div className={styles.totalLabel}>累计星星</div>
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.sectionTitle}>语文乐园</h3>
        <div className={styles.gameList}>
          <div className={styles.gameRow}>
            <span>👀 认字小达人</span>
            <span>{'⭐'.repeat(scores.chinese.recognize)}</span>
          </div>
          <div className={styles.gameRow}>
            <span>🎧 听写小能手</span>
            <span>{'⭐'.repeat(scores.chinese.dictation)}</span>
          </div>
          <div className={styles.gameRow}>
            <span>✏️ 填空小天才</span>
            <span>{'⭐'.repeat(scores.chinese.fillblank)}</span>
          </div>
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.sectionTitle}>数学乐园</h3>
        <div className={styles.gameList}>
          <div className={styles.gameRow}>
            <span>🐟 乘法捕鱼达人</span>
            <span>{'⭐'.repeat(scores.math.fishing)}</span>
          </div>
          <div className={styles.gameRow}>
            <span>🫧 加减法泡泡爆破</span>
            <span>{'⭐'.repeat(scores.math.bubbles)}</span>
          </div>
          <div className={styles.gameRow}>
            <span>🔷 图形配对大师</span>
            <span>{'⭐'.repeat(scores.math.shapes)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
