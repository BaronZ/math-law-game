import { useState } from 'react'
import { type FeedQuestion } from '../../../data/grade1/math'
import styles from './Grade1Math.module.css'

interface Props {
  levels: FeedQuestion[][]
  unlockedLevel: number
  onUnlock: (level: number) => void
  onBack: () => void
}

function randOptions(answer: number): number[] {
  const opts = new Set([answer])
  while (opts.size < 3) {
    const offset = Math.floor(Math.random() * 6) - 3
    if (offset !== 0) opts.add(Math.max(0, answer + offset))
  }
  return Array.from(opts).sort(() => Math.random() - 0.5)
}

export default function FeedGame({ levels, unlockedLevel, onUnlock, onBack }: Props) {
  const [phase, setPhase] = useState<'levels' | 'playing' | 'result'>('levels')
  const [currentLevel, setCurrentLevel] = useState(0)
  const [currentQ, setCurrentQ] = useState(0)
  const [opts, setOpts] = useState<number[]>([])
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle')
  const [correctCount, setCorrectCount] = useState(0)

  const questions = levels[currentLevel] || []
  const q = questions[currentQ]

  const startLevel = (lv: number) => {
    setCurrentLevel(lv)
    setCurrentQ(0)
    setCorrectCount(0)
    setFeedback('idle')
    setPhase('playing')
    setOpts(randOptions(levels[lv][0].answer))
  }

  const handlePick = (val: number) => {
    if (feedback !== 'idle') return
    const isCorrect = val === q.answer
    setFeedback(isCorrect ? 'correct' : 'wrong')
    if (isCorrect) {
      setCorrectCount((c) => c + 1)
      setTimeout(() => nextQ(), 800)
    } else {
      setTimeout(() => setFeedback('idle'), 700)
    }
  }

  const nextQ = () => {
    if (currentQ + 1 < questions.length) {
      const next = questions[currentQ + 1]
      setCurrentQ((i) => i + 1)
      setOpts(randOptions(next.answer))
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
        <h2 className={styles.title}>🐰 加减法喂小动物</h2>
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
        <div className={styles.animalBox}>{q.animal}</div>
        <div className={styles.equation}>{q.text} = ?</div>
        <div style={{ fontSize: '1rem', color: '#888', marginBottom: 8 }}>选出正确的食物喂给小动物</div>
        <div className={styles.plateRow}>
          {opts.map((opt) => (
            <button
              key={opt}
              className={`${styles.plate} ${feedback === 'correct' && opt === q.answer ? styles.correct : feedback === 'wrong' && opt !== q.answer ? styles.wrong : ''}`}
              disabled={feedback !== 'idle'}
              onClick={() => handlePick(opt)}
            >
              {q.food} {opt}
            </button>
          ))}
        </div>
        {feedback === 'correct' && <div className={styles.feedbackCorrect}>✅ 太棒了！小动物吃饱啦！</div>}
        {feedback === 'wrong' && <div className={styles.feedbackWrong}>❌ 不对哦，再试一次</div>}
      </div>
    </div>
  )
}
