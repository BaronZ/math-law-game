import { useState } from 'react'
import { type PinyinQuestion } from '../../../data/grade1/chinese'
import styles from './Grade1Chinese.module.css'

interface Props {
  levels: PinyinQuestion[][]
  unlockedLevel: number
  onUnlock: (level: number) => void
  onBack: () => void
}

function speak(text: string) {
  if ('speechSynthesis' in window) {
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'zh-CN'
    utter.rate = 0.8
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utter)
  }
}

export default function PinyinGame({ levels, unlockedLevel, onUnlock, onBack }: Props) {
  const [phase, setPhase] = useState<'levels' | 'playing' | 'result'>('levels')
  const [currentLevel, setCurrentLevel] = useState(0)
  const [currentQ, setCurrentQ] = useState(0)
  const [selectedInit, setSelectedInit] = useState<string | null>(null)
  const [selectedFinal, setSelectedFinal] = useState<string | null>(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle')

  const questions = levels[currentLevel] || []
  const q = questions[currentQ]

  const startLevel = (lv: number) => {
    setCurrentLevel(lv)
    setCurrentQ(0)
    setCorrectCount(0)
    setFeedback('idle')
    setSelectedInit(null)
    setSelectedFinal(null)
    setPhase('playing')
    setTimeout(() => speak(q.pinyin), 300)
  }

  const handleInit = (init: string) => {
    if (feedback !== 'idle') return
    setSelectedInit(init)
    if (selectedFinal) {
      checkAnswer(init, selectedFinal)
    }
  }

  const handleFinal = (fin: string) => {
    if (feedback !== 'idle') return
    setSelectedFinal(fin)
    if (selectedInit) {
      checkAnswer(selectedInit, fin)
    }
  }

  const checkAnswer = (init: string, fin: string) => {
    const isCorrect = init === q.initial && fin === q.final
    setFeedback(isCorrect ? 'correct' : 'wrong')
    if (isCorrect) setCorrectCount((c) => c + 1)
    if (isCorrect) setTimeout(() => nextQ(), 800)
  }

  const nextQ = () => {
    if (currentQ + 1 < questions.length) {
      setCurrentQ((i) => i + 1)
      setSelectedInit(null)
      setSelectedFinal(null)
      setFeedback('idle')
      setTimeout(() => speak(questions[currentQ + 1].pinyin), 300)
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
        <h2 className={styles.title}>🚂 拼音小火车</h2>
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
        <div className={styles.trainBox}>🚂 {q.pinyin}</div>
        <button className={styles.primaryBtn} onClick={() => speak(q.pinyin)} style={{ marginBottom: 16 }}>🔊 再读一遍</button>
        <div style={{ fontSize: '1rem', color: '#888', marginBottom: 8 }}>先选声母，再选韵母</div>
        <div className={styles.pinyinRow}>
          {q.initialOptions.map((opt) => (
            <button key={opt} className={`${styles.pinyinBtn} ${selectedInit === opt ? (feedback === 'wrong' && opt !== q.initial ? styles.wrong : styles.selected) : ''} ${feedback === 'correct' && opt === q.initial ? styles.correct : ''}`} disabled={feedback !== 'idle'} onClick={() => handleInit(opt)}>
              {opt}
            </button>
          ))}
        </div>
        <div className={styles.pinyinRow}>
          {q.finalOptions.map((opt) => (
            <button key={opt} className={`${styles.pinyinBtn} ${selectedFinal === opt ? (feedback === 'wrong' && opt !== q.final ? styles.wrong : styles.selected) : ''} ${feedback === 'correct' && opt === q.final ? styles.correct : ''}`} disabled={feedback !== 'idle'} onClick={() => handleFinal(opt)}>
              {opt}
            </button>
          ))}
        </div>
        {feedback === 'correct' && <div className={styles.feedbackCorrect}>✅ 太棒了！火车开走啦！</div>}
        {feedback === 'wrong' && <div className={styles.feedbackWrong}>❌ 正确答案是 {q.initial} + {q.final}</div>}
        {feedback === 'wrong' && <button className={styles.primaryBtn} onClick={nextQ}>下一题</button>}
      </div>
    </div>
  )
}
