import { useState } from 'react'
import { type StrokeQuestion } from '../../../data/grade1/chinese'
import styles from './Grade1Chinese.module.css'

interface Props {
  levels: StrokeQuestion[][]
  unlockedLevel: number
  onUnlock: (level: number) => void
  onBack: () => void
}

export default function StrokesGame({ levels, unlockedLevel, onUnlock, onBack }: Props) {
  const [phase, setPhase] = useState<'levels' | 'playing' | 'result'>('levels')
  const [currentLevel, setCurrentLevel] = useState(0)
  const [currentQ, setCurrentQ] = useState(0)
  const [strokeIndex, setStrokeIndex] = useState(0)
  const [wrongShake, setWrongShake] = useState(false)

  const questions = levels[currentLevel] || []
  const q = questions[currentQ]

  const startLevel = (lv: number) => {
    setCurrentLevel(lv)
    setCurrentQ(0)
    setStrokeIndex(0)
    setWrongShake(false)
    setPhase('playing')
  }

  const handleStroke = (stroke: string) => {
    if (stroke === q.strokes[strokeIndex]) {
      setStrokeIndex((i) => i + 1)
      if (strokeIndex + 1 >= q.strokes.length) {
        setTimeout(() => nextQ(), 500)
      }
    } else {
      setWrongShake(true)
      setTimeout(() => setWrongShake(false), 400)
    }
  }

  const nextQ = () => {
    if (currentQ + 1 < questions.length) {
      setCurrentQ((i) => i + 1)
      setStrokeIndex(0)
      setWrongShake(false)
    } else {
      if (currentLevel + 1 >= unlockedLevel) {
        onUnlock(currentLevel + 2)
      }
      setPhase('result')
    }
  }

  if (phase === 'levels') {
    return (
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={onBack}>← 返回</button>
        <h2 className={styles.title}>✏️ 笔画小侦探</h2>
        <div className={styles.levelGrid}>
          {levels.map((_, i) => (
            <button key={i} className={`${styles.levelBtn} ${i + 1 <= unlockedLevel ? styles.unlocked : styles.locked}`} disabled={i + 1 > unlockedLevel} onClick={() => startLevel(i)}>
              <div className={styles.levelNum}>{i + 1}</div>
              <div className={styles.levelLabel}>{i + 1 <= unlockedLevel ? '开始挑战' : '🔒'}</div>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (phase === 'result') {
    return (
      <div className={styles.container}>
        <div className={styles.resultCard}>
          <div className={styles.resultIcon}>🎉</div>
          <h3>闯关成功！</h3>
          <p>你写完了所有笔画！</p>
          <button className={styles.primaryBtn} onClick={() => setPhase('levels')}>返回关卡</button>
        </div>
      </div>
    )
  }

  const allStrokes = ['一', '丨', '丿', '㇏', '丶', '𠃍']
  const progress = strokeIndex / q.strokes.length

  return (
    <div className={styles.container}>
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${(currentQ / questions.length + progress / questions.length) * 100}%` }} />
      </div>
      <div className={styles.questionCard}>
        <div style={{ fontSize: '5rem', fontWeight: 800, marginBottom: 8 }}>{q.char}</div>
        <div style={{ fontSize: '1rem', color: '#888', marginBottom: 16 }}>按正确的笔画顺序点击</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 20 }}>
          {q.strokes.map((_s, i) => (
            <div key={i} style={{ width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', fontWeight: 800, background: i < strokeIndex ? '#e8f5e9' : '#f0f0f0', border: `3px solid ${i < strokeIndex ? 'var(--success)' : '#ddd'}`, color: i < strokeIndex ? 'var(--success)' : '#999' }}>
              {i < strokeIndex ? '✓' : i + 1}
            </div>
          ))}
        </div>
        <div className={styles.options}>
          {allStrokes.map((s) => (
            <button key={s} className={`${styles.optBtn} ${wrongShake ? styles.optWrong : ''}`} onClick={() => handleStroke(s)} disabled={strokeIndex >= q.strokes.length} style={{ fontSize: '2rem', minWidth: 64, padding: '14px 18px' }}>
              {s}
            </button>
          ))}
        </div>
        {wrongShake && <div className={styles.feedbackWrong}>❌ 笔画顺序不对哦</div>}
        {strokeIndex >= q.strokes.length && <div className={styles.feedbackCorrect}>✅ 写完了！</div>}
      </div>
    </div>
  )
}
