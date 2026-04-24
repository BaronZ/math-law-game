import { useState } from 'react'
import { type CompareQuestion } from '../../../data/grade1/math'
import styles from './Grade1Math.module.css'

interface Props {
  levels: CompareQuestion[][]
  unlockedLevel: number
  onUnlock: (level: number) => void
  onBack: () => void
}

export default function CompareGame({ levels, unlockedLevel, onUnlock, onBack }: Props) {
  const [phase, setPhase] = useState<'levels' | 'playing' | 'result'>('levels')
  const [currentLevel, setCurrentLevel] = useState(0)
  const [currentQ, setCurrentQ] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [feedback, setFeedback] = useState<'idle' | 'left' | 'right' | 'equal' | 'wrong'>('idle')

  const questions = levels[currentLevel] || []
  const q = questions[currentQ]

  const startLevel = (lv: number) => {
    setCurrentLevel(lv)
    setCurrentQ(0)
    setCorrectCount(0)
    setFeedback('idle')
    setPhase('playing')
  }

  const handlePick = (side: 'left' | 'right') => {
    if (feedback !== 'idle') return
    const isCorrect = q.answer === side || q.answer === 'equal'
    setFeedback(isCorrect ? side : 'wrong')
    if (isCorrect) {
      setCorrectCount((c) => c + 1)
      setTimeout(() => nextQ(), 900)
    } else {
      setTimeout(() => setFeedback('idle'), 700)
    }
  }

  const nextQ = () => {
    if (currentQ + 1 < questions.length) {
      setCurrentQ((i) => i + 1)
      setFeedback('idle')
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
        <h2 className={styles.title}>🍎 比大小摘苹果</h2>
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

  const leftCorrect = feedback === 'left' || (feedback === 'equal' && q.answer === 'equal')
  const rightCorrect = feedback === 'right' || (feedback === 'equal' && q.answer === 'equal')
  const showSymbol = feedback !== 'idle' && feedback !== 'wrong'

  return (
    <div className={styles.container}>
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${((currentQ) / questions.length) * 100}%` }} />
      </div>
      <div className={styles.questionCard}>
        <div style={{ fontSize: '1.1rem', color: '#888', marginBottom: 12 }}>哪边的数字更大？点击大树！</div>
        <div className={styles.compareRow}>
          <button
            className={`${styles.treeBox} ${leftCorrect ? styles.optCorrect : feedback === 'wrong' ? styles.optWrong : ''}`}
            disabled={feedback !== 'idle'}
            onClick={() => handlePick('left')}
          >
            <div className={styles.treeEmoji}>🌳</div>
            <div className={styles.treeNum}>{q.leftLabel}</div>
          </button>
          {showSymbol && (
            <div className={styles.compareSymbol}>
              {q.answer === 'equal' ? '=' : q.answer === 'left' ? '>' : '<'}
            </div>
          )}
          <button
            className={`${styles.treeBox} ${rightCorrect ? styles.optCorrect : feedback === 'wrong' ? styles.optWrong : ''}`}
            disabled={feedback !== 'idle'}
            onClick={() => handlePick('right')}
          >
            <div className={styles.treeEmoji}>🌳</div>
            <div className={styles.treeNum}>{q.rightLabel}</div>
          </button>
        </div>
        {leftCorrect && <div className={styles.basket}>🧺 摘到大苹果啦！</div>}
        {rightCorrect && <div className={styles.basket}>🧺 摘到大苹果啦！</div>}
        {feedback === 'wrong' && <div className={styles.feedbackWrong}>❌ 选错了，再想想</div>}
      </div>
    </div>
  )
}
