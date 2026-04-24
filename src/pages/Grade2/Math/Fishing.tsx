import { useState } from 'react'
import { type MathQuestion } from '../../../data/grade2/math'
import styles from './Grade2Math.module.css'

interface Props {
  levels: MathQuestion[][]
  unlockedLevel: number
  onUnlock: (level: number) => void
  onBack: () => void
}

function randOptions(answer: number): number[] {
  const opts = new Set([answer])
  while (opts.size < 4) {
    const offset = Math.floor(Math.random() * 20) - 10
    if (offset !== 0) opts.add(Math.max(0, answer + offset))
  }
  return Array.from(opts).sort(() => Math.random() - 0.5)
}

export default function FishingGame({ levels, unlockedLevel, onUnlock, onBack }: Props) {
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
    const first = levels[lv][0]
    setOpts(randOptions(first.answer))
  }

  const handlePick = (val: number) => {
    if (feedback !== 'idle') return
    const isCorrect = val === q.answer
    setFeedback(isCorrect ? 'correct' : 'wrong')
    if (isCorrect) setCorrectCount((c) => c + 1)
  }

  const nextQ = () => {
    if (currentQ + 1 < questions.length) {
      const next = questions[currentQ + 1]
      setCurrentQ((i) => i + 1)
      setOpts(randOptions(next.answer))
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
        <h2 className={styles.title}>🐟 乘法捕鱼达人</h2>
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

  return (
    <div className={styles.container}>
      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${((currentQ + (feedback !== 'idle' ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      <div className={styles.seaContainer}>
        <div className={styles.fish}>{q.text} = ?</div>
        <div className={styles.hint} style={{ color: '#fff', fontSize: '0.9rem', marginBottom: 8 }}>
          {feedback === 'idle' ? '点击正确的泡泡' : feedback === 'correct' ? '✅ 太棒了！' : `❌ 正确答案是 ${q.answer}`}
        </div>
        <div className={styles.bubblesRow}>
          {opts.map((opt, idx) => (
            <button
              key={opt}
              className={`${styles.bubble} ${
                feedback !== 'idle' && opt === q.answer
                  ? styles.bubblePop
                  : feedback === 'wrong' && opt !== q.answer
                    ? ''
                    : ''
              }`}
              disabled={feedback !== 'idle'}
              onClick={() => handlePick(opt)}
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              {opt}
            </button>
          ))}
        </div>
        {feedback !== 'idle' && (
          <button className={styles.primaryBtn} onClick={nextQ} style={{ marginTop: 20 }}>
            {currentQ + 1 < questions.length ? '下一题' : '查看结果'}
          </button>
        )}
      </div>
    </div>
  )
}
