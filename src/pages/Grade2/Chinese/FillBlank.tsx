import { useState } from 'react'
import { type FillBlankQuestion } from '../../../data/grade2/chinese'
import styles from './Recognize.module.css'

interface Props {
  levels: FillBlankQuestion[][]
  unlockedLevel: number
  onUnlock: (level: number) => void
  onBack: () => void
}

export default function FillBlankGame({ levels, unlockedLevel, onUnlock, onBack }: Props) {
  const [phase, setPhase] = useState<'levels' | 'playing' | 'result'>('levels')
  const [currentLevel, setCurrentLevel] = useState(0)
  const [currentQ, setCurrentQ] = useState(0)
  const [filled, setFilled] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle')
  const [correctCount, setCorrectCount] = useState(0)

  const questions = levels[currentLevel] || []
  const q = questions[currentQ]

  const startLevel = (lv: number) => {
    setCurrentLevel(lv)
    setCurrentQ(0)
    setCorrectCount(0)
    setFeedback('idle')
    setFilled(null)
    setPhase('playing')
  }

  const handleFill = (opt: string) => {
    if (feedback !== 'idle') return
    setFilled(opt)
    const isCorrect = opt === q.answer
    setFeedback(isCorrect ? 'correct' : 'wrong')
    if (isCorrect) setCorrectCount((c) => c + 1)
  }

  const nextQ = () => {
    if (currentQ + 1 < questions.length) {
      setCurrentQ((i) => i + 1)
      setFilled(null)
      setFeedback('idle')
    } else {
      const passed = correctCount + (feedback === 'correct' ? 1 : 0) >= questions.length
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
        <h2 className={styles.title}>✏️ 填空小天才</h2>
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
    const passed = correctCount >= questions.length
    return (
      <div className={styles.container}>
        <div className={styles.resultCard}>
          <div className={styles.resultIcon}>{passed ? '🎉' : '😅'}</div>
          <h3>{passed ? '闯关成功！' : '再试一次吧'}</h3>
          <p>答对 {correctCount}/{questions.length} 题</p>
          <button className={styles.primaryBtn} onClick={() => setPhase('levels')}>
            返回关卡
          </button>
        </div>
      </div>
    )
  }

  const parts = q.text.split('___')

  return (
    <div className={styles.container}>
      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${((currentQ + (feedback !== 'idle' ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      <div className={styles.questionCard}>
        <div className={styles.hint} style={{ fontSize: '0.85rem', color: '#999', marginBottom: 8 }}>
          类别：{q.category}
        </div>
        <div
          className={styles.charBox}
          style={{ fontSize: '2.2rem', marginBottom: 20 }}
        >
          {parts[0]}
          <span
            style={{
              display: 'inline-block',
              minWidth: 48,
              borderBottom: `3px solid ${feedback === 'idle' ? '#ddd' : feedback === 'correct' ? 'var(--success)' : 'var(--error)'}`,
              color: filled || '#999',
              fontWeight: 800,
              margin: '0 4px',
            }}
          >
            {filled || '　'}
          </span>
          {parts[1] || ''}
        </div>

        <div className={styles.options}>
          {q.options.map((opt) => (
            <button
              key={opt}
              className={`${styles.optBtn} ${
                feedback !== 'idle' && opt === q.answer
                  ? styles.optCorrect
                  : feedback === 'wrong' && opt === filled
                    ? styles.optWrong
                    : ''
              }`}
              disabled={feedback !== 'idle'}
              onClick={() => handleFill(opt)}
            >
              {opt}
            </button>
          ))}
        </div>

        {feedback === 'correct' && (
          <div className={styles.feedbackCorrect}>✅ 太棒了！</div>
        )}
        {feedback === 'wrong' && (
          <div className={styles.feedbackWrong}>❌ 正确答案是「{q.answer}」</div>
        )}

        {feedback !== 'idle' && (
          <button className={styles.primaryBtn} onClick={nextQ}>
            {currentQ + 1 < questions.length ? '下一题' : '查看结果'}
          </button>
        )}
      </div>
    </div>
  )
}
