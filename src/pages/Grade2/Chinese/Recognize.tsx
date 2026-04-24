import { useState } from 'react'
import { type RecognizeQuestion } from '../../../data/grade2/chinese'
import styles from './Recognize.module.css'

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
  const [selected, setSelected] = useState<string | null>(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle')

  const questions = levels[currentLevel] || []
  const q = questions[currentQ]

  const startLevel = (lv: number) => {
    setCurrentLevel(lv)
    setCurrentQ(0)
    setCorrectCount(0)
    setFeedback('idle')
    setSelected(null)
    setPhase('playing')
  }

  const handleSelect = (opt: string) => {
    if (feedback !== 'idle') return
    setSelected(opt)
    const isCorrect = opt === q.pinyin
    setFeedback(isCorrect ? 'correct' : 'wrong')
    if (isCorrect) setCorrectCount((c) => c + 1)
  }

  const nextQ = () => {
    if (currentQ + 1 < questions.length) {
      setCurrentQ((i) => i + 1)
      setSelected(null)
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
        <h2 className={styles.title}>👀 认字小达人</h2>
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

      <div className={styles.questionCard}>
        <div className={styles.charBox}>{q.char}</div>
        <div className={styles.hint}>提示：{q.group}</div>

        <div className={styles.options}>
          {q.options.map((opt) => (
            <button
              key={opt}
              className={`${styles.optBtn} ${
                feedback !== 'idle' && opt === q.pinyin
                  ? styles.optCorrect
                  : feedback === 'wrong' && opt === selected
                    ? styles.optWrong
                    : ''
              }`}
              disabled={feedback !== 'idle'}
              onClick={() => handleSelect(opt)}
            >
              {opt}
            </button>
          ))}
        </div>

        {feedback === 'correct' && (
          <div className={styles.feedbackCorrect}>✅ 太棒了！</div>
        )}
        {feedback === 'wrong' && (
          <div className={styles.feedbackWrong}>❌ 正确读音是 {q.pinyin}</div>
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
