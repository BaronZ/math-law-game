import styles from './Grade1Profile.module.css'

export default function Grade1Profile() {
  const stars = {
    chinese: { pinyin: 0, recognize: 0, strokes: 0 },
    math: { numberline: 0, compare: 0, feed: 0 },
  }

  const totalStars =
    stars.chinese.pinyin +
    stars.chinese.recognize +
    stars.chinese.strokes +
    stars.math.numberline +
    stars.math.compare +
    stars.math.feed

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>⭐ 我的星星</h2>

      <div className={styles.card}>
        <div className={styles.totalRow}>
          <div className={styles.totalNum}>{totalStars}</div>
          <div className={styles.totalLabel}>累计小星星</div>
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.sectionTitle}>语文乐园</h3>
        <div className={styles.gameList}>
          <div className={styles.gameRow}>
            <span>🚂 拼音小火车</span>
            <span>{'⭐'.repeat(stars.chinese.pinyin)}</span>
          </div>
          <div className={styles.gameRow}>
            <span>🎯 识字大冒险</span>
            <span>{'⭐'.repeat(stars.chinese.recognize)}</span>
          </div>
          <div className={styles.gameRow}>
            <span>✏️ 笔画小侦探</span>
            <span>{'⭐'.repeat(stars.chinese.strokes)}</span>
          </div>
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.sectionTitle}>数学乐园</h3>
        <div className={styles.gameList}>
          <div className={styles.gameRow}>
            <span>🌈 数字宝宝排队</span>
            <span>{'⭐'.repeat(stars.math.numberline)}</span>
          </div>
          <div className={styles.gameRow}>
            <span>🍎 比大小摘苹果</span>
            <span>{'⭐'.repeat(stars.math.compare)}</span>
          </div>
          <div className={styles.gameRow}>
            <span>🐰 加减法喂小动物</span>
            <span>{'⭐'.repeat(stars.math.feed)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
