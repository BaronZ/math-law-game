import { useState, useEffect } from 'react'
import { type ShapeQuestion } from '../../../data/grade2/math'
import styles from './Grade2Math.module.css'

interface Props {
  levels: ShapeQuestion[][]
  unlockedLevel: number
  onUnlock: (level: number) => void
  onBack: () => void
}

export default function ShapesGame({ levels, unlockedLevel, onUnlock, onBack }: Props) {
  const [phase, setPhase] = useState<'levels' | 'playing' | 'result'>('levels')
  const [currentLevel, setCurrentLevel] = useState(0)
  const [questions, setQuestions] = useState<ShapeQuestion[]>([])
  const [selectedName, setSelectedName] = useState<string | null>(null)
  const [matched, setMatched] = useState<string[]>([])
  const [wrongPair, setWrongPair] = useState<string[]>([])
  const [startTime, setStartTime] = useState(0)

  const shuffle = (arr: ShapeQuestion[]) => [...arr].sort(() => Math.random() - 0.5)

  const startLevel = (lv: number) => {
    setCurrentLevel(lv)
    setQuestions(shuffle(levels[lv]))
    setSelectedName(null)
    setMatched([])
    setWrongPair([])
    setStartTime(Date.now())
    setPhase('playing')
  }

  const handleNameClick = (name: string) => {
    if (matched.includes(name) || wrongPair.length > 0) return
    setSelectedName(name)
  }

  const handleShapeClick = (q: ShapeQuestion) => {
    if (!selectedName || matched.includes(q.name) || wrongPair.length > 0) return
    if (selectedName === q.name) {
      setMatched((m) => [...m, q.name])
      setSelectedName(null)
    } else {
      setWrongPair([selectedName, q.emoji])
      setTimeout(() => {
        setWrongPair([])
        setSelectedName(null)
      }, 600)
    }
  }

  useEffect(() => {
    if (phase === 'playing' && questions.length > 0 && matched.length === questions.length) {
      const passed = true
      if (passed && currentLevel + 1 >= unlockedLevel) {
        onUnlock(currentLevel + 2)
      }
      setPhase('result')
    }
  }, [matched, phase, questions.length, currentLevel, unlockedLevel, onUnlock])

  if (phase === 'levels') {
    return (
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={onBack}>← 返回</button>
        <h2 className={styles.title}>🔷 图形配对大师</h2>
        <div className={styles.levelGrid}>
          {levels.map((_, i) => (
            <button
              key={i}
              className={`${styles.levelBtn} ${i + 1 <= unlockedLevel ? styles.unlocked : styles.locked}`}
              disabled={i + 1 > unlockedLevel}
              onClick={() => startLevel(i)}
            >
              <div className={styles.levelNum}>{i + 1}</div>
              <div className={styles.levelLabel}>{i + 1 <= unlockedLevel ? '开始挑战' : '🔒'}</div>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (phase === 'result') {
    const time = Math.round((Date.now() - startTime) / 1000)
    return (
      <div className={styles.container}>
        <div className={styles.resultCard}>
          <div className={styles.resultIcon}>🎉</div>
          <h3>闯关成功！</h3>
          <p>用时 {time} 秒</p>
          <button className={styles.primaryBtn} onClick={() => setPhase('levels')}>
            返回关卡
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${(matched.length / questions.length) * 100}%` }}
        />
      </div>

      <div className={styles.questionCard}>
        <div className={styles.namesRow}>
          {questions.map((q) => (
            <button
              key={q.name}
              className={`${styles.shapeNameCard} ${
                matched.includes(q.name)
                  ? styles.matched
                  : wrongPair.includes(q.name)
                    ? styles.wrong
                    : selectedName === q.name
                      ? styles.selected
                      : ''
              }`}
              onClick={() => handleNameClick(q.name)}
              disabled={matched.includes(q.name)}
            >
              {q.name}
            </button>
          ))}
        </div>

        <div className={styles.shapeGrid}>
          {shuffle(questions).map((q) => (
            <button
              key={q.emoji}
              className={`${styles.shapeCard} ${
                matched.includes(q.name)
                  ? styles.matched
                  : wrongPair.includes(q.emoji)
                    ? styles.wrong
                    : ''
              }`}
              onClick={() => handleShapeClick(q)}
              disabled={matched.includes(q.name)}
            >
              {q.emoji}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
