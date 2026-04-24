import { useState } from 'react'
import { type RecognizeQuestion } from '../../../data/grade1/chinese'
import styles from './Grade1Chinese.module.css'

interface Props {
  levels: RecognizeQuestion[][]
  unlockedLevel: number
  onUnlock: (level: number) => void
  onBack: () => void
}

export default function RecognizeGame({ levels, unlockedLevel, onUnlock, onBack }: Props) {
  const [phase, setPhase] = useState<'levels' | 'playing' | 'result'>('levels')
  const [currentLevel, setCurrentLevel] = useState(0)
  const [currentQ, setCurrentQ] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle')

  const questions = levels[currentLevel] || []
  const q = questions[currentQ]

  const startLevel = (lv: number) => {
    setCurrentLevel(lv)
    setCurrentQ(0)
    setCorrectCount(0)
    setFeedback('idle')
    setPhase('playing')
  }

  const handlePick = (emoji: string) => {
    if (feedback !== 'idle') return
    const isCorrect = emoji === q.emoji
    setFeedback(isCorrect ? 'correct' : 'wrong')
    if (isCorrect) {
      setCorrectCount((c) => c + 1)
      setTimeout(() => nextQ(), 700)
    } else {
      setTimeout(() => {
        setFeedback('idle')
      }, 800)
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
        <h2 className={styles.title}>🎯 识字大冒险</h2>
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

  return (
    <div className={styles.container}>
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${((currentQ) / questions.length) * 100}%` }} />
      </div>
      <div className={styles.questionCard}>
        <div style={{ fontSize: '5rem', fontWeight: 800, marginBottom: 16 }}>{q.char}</div>
        <div style={{ fontSize: '1.1rem', color: '#888', marginBottom: 20 }}>这个字代表什么意思？</div>
        <div className={styles.options}>
          {q.options.map((opt) => (
            <button key={opt} className={`${styles.optBtn} ${
              feedback === 'correct' && opt === q.emoji ? styles.optCorrect :
              feedback === 'wrong' && opt !== q.emoji ? '' :
              feedback === 'wrong' && opt === opt ? '' : ''
            }`} disabled={feedback !== 'idle'} onClick={() => handlePick(opt)} style={{ fontSize: '2.5rem', padding: '20px 24px' }}>
              {opt}
            </button>
          ))}
        </div>
        {feedback === 'correct' && <div className={styles.feedbackCorrect}>✅ 太棒了！</div>}
        {feedback === 'wrong' && <div className={styles.feedbackWrong}>❌ 不对哦，再想想</div>}
      </div>
    </div>
  )
}
