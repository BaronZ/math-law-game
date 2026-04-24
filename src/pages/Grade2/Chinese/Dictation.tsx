import { useState, useRef } from 'react'
import { type DictationQuestion } from '../../../data/grade2/chinese'
import styles from './Recognize.module.css'

interface Props {
  levels: DictationQuestion[][]
  unlockedLevel: number
  onUnlock: (level: number) => void
  onBack: () => void
}

function speak(text: string) {
  if ('speechSynthesis' in window) {
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'zh-CN'
    utter.rate = 0.85
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utter)
  }
}

export default function DictationGame({ levels, unlockedLevel, onUnlock, onBack }: Props) {
  const [phase, setPhase] = useState<'levels' | 'playing' | 'result'>('levels')
  const [currentLevel, setCurrentLevel] = useState(0)
  const [currentQ, setCurrentQ] = useState(0)
  const [input, setInput] = useState('')
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle')
  const [correctCount, setCorrectCount] = useState(0)
  const [playCount, setPlayCount] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const questions = levels[currentLevel] || []
  const q = questions[currentQ]

  const startLevel = (lv: number) => {
    setCurrentLevel(lv)
    setCurrentQ(0)
    setCorrectCount(0)
    setFeedback('idle')
    setInput('')
    setPlayCount(0)
    setPhase('playing')
    setTimeout(() => speak(q.word), 300)
  }

  const playWord = () => {
    if (playCount < 3 && q) {
      speak(q.word)
      setPlayCount((c) => c + 1)
    }
  }

  const handleSubmit = () => {
    if (feedback !== 'idle') return
    const trimmed = input.trim()
    if (!trimmed) return
    const isCorrect = trimmed === q.word
    setFeedback(isCorrect ? 'correct' : 'wrong')
    if (isCorrect) setCorrectCount((c) => c + 1)
  }

  const nextQ = () => {
    if (currentQ + 1 < questions.length) {
      setCurrentQ((i) => i + 1)
      setInput('')
      setFeedback('idle')
      setPlayCount(0)
      setTimeout(() => speak(questions[currentQ + 1].word), 300)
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
        <h2 className={styles.title}>🎧 听写小能手</h2>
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
        <button
          className={styles.primaryBtn}
          onClick={playWord}
          disabled={playCount >= 3}
          style={{ marginBottom: 16 }}
        >
          🔊 播放读音 {playCount}/3
        </button>

        <div className={styles.hint}>听到什么就写什么</div>

        <input
          ref={inputRef}
          type="text"
          className={styles.nameInput}
          style={{ width: '80%', fontSize: '1.4rem', textAlign: 'center', padding: 14 }}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder="写汉字"
          disabled={feedback !== 'idle'}
        />

        {feedback === 'idle' && (
          <button className={styles.primaryBtn} onClick={handleSubmit} style={{ marginTop: 16 }}>
            提交
          </button>
        )}

        {feedback === 'correct' && (
          <div className={styles.feedbackCorrect}>✅ 太棒了！</div>
        )}
        {feedback === 'wrong' && (
          <div className={styles.feedbackWrong}>
            ❌ 正确答案是「{q.word}」
          </div>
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
