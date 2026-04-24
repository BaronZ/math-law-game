import { useState } from 'react'
import { type NumberLineQuestion } from '../../../data/grade1/math'
import styles from './Grade1Math.module.css'

interface Props {
  levels: NumberLineQuestion[][]
  unlockedLevel: number
  onUnlock: (level: number) => void
  onBack: () => void
}

export default function NumberLineGame({ levels, unlockedLevel, onUnlock, onBack }: Props) {
  const [phase, setPhase] = useState<'levels' | 'playing' | 'result'>('levels')
  const [currentLevel, setCurrentLevel] = useState(0)
  const [currentQ, setCurrentQ] = useState(0)
  const [filled, setFilled] = useState<(number | null)[]>([])
  const [correctCount, setCorrectCount] = useState(0)

  const questions = levels[currentLevel] || []
  const q = questions[currentQ]

  const startLevel = (lv: number) => {
    setCurrentLevel(lv)
    setCurrentQ(0)
    setCorrectCount(0)
    setPhase('playing')
    setFilled(levels[lv][0].numbers.map((n) => (n !== null ? n : null)))
  }

  const handleFill = (val: number) => {
    const emptyIdx = filled.findIndex((n) => n === null)
    if (emptyIdx === -1) return
    const next = [...filled]
    next[emptyIdx] = val
    setFilled(next)
    if (!next.includes(null)) {
      const isCorrect = next.every((n, i) => n === q.numbers[i])
      if (isCorrect) {
        setCorrectCount((c) => c + 1)
        setTimeout(() => nextQ(), 600)
      } else {
        setTimeout(() => setFilled(q.numbers.map((n) => (n !== null ? n : null))), 600)
      }
    }
  }

  const nextQ = () => {
    if (currentQ + 1 < questions.length) {
      const nextQData = questions[currentQ + 1]
      setCurrentQ((i) => i + 1)
      setFilled(nextQData.numbers.map((n) => (n !== null ? n : null)))
    } else {
      const passed = correctCount + 1 >= questions.length
      if (passed && currentLevel + 1 >= unlockedLevel) {
        onUnlock(currentLevel + 2)
      }
      setPhase('result')
    }
  }

  if (phase === 'levels') {
    return (
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={onBack}>← 返回</button>
        <h2 className={styles.title}>🌈 数字宝宝排队</h2>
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
    const passed = correctCount >= questions.length
    return (
      <div className={styles.container}>
        <div className={styles.resultCard}>
          <div className={styles.resultIcon}>{passed ? '🎉' : '😅'}</div>
          <h3>{passed ? '闯关成功！' : '再试一次吧'}</h3>
          <p>答对 {correctCount}/{questions.length} 题</p>
          <button className={styles.primaryBtn} onClick={() => setPhase('levels')}>返回关卡</button>
        </div>
      </div>
    )
  }

  const remainingOptions = q.options.filter((opt) => !filled.includes(opt))

  return (
    <div className={styles.container}>
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${((currentQ) / questions.length) * 100}%` }} />
      </div>
      <div className={styles.questionCard}>
        <div style={{ fontSize: '1.1rem', color: '#888', marginBottom: 12 }}>把数字宝宝送回正确的位置</div>
        <div className={styles.numberLineBox}>
          {filled.map((n, i) => (
            <div key={i} className={`${styles.numberSlot} ${n !== null ? styles.filled : styles.empty}`}>
              {n !== null ? n : '?'}
            </div>
          ))}
        </div>
        <div className={styles.options}>
          {remainingOptions.map((opt) => (
            <button key={opt} className={styles.bubbleOpt} onClick={() => handleFill(opt)}>
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
