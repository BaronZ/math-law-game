import { useState, useEffect, useCallback } from 'react'
import { type MathQuestion } from '../../../data/grade2/math'
import styles from './Grade2Math.module.css'

interface Props {
  levels: MathQuestion[][]
  unlockedLevel: number
  onUnlock: (level: number) => void
  onBack: () => void
}

interface BubbleItem {
  id: number
  text: string
  answer: number
  left: number
  bottom: number
  speed: number
  color: string
}

const COLORS = ['#FF8C42', '#4A90D9', '#66BB6A', '#AB47BC', '#EF5350', '#FFD54F']

function randOptions(answer: number): number[] {
  const opts = new Set([answer])
  while (opts.size < 4) {
    const offset = Math.floor(Math.random() * 20) - 10
    if (offset !== 0) opts.add(Math.max(0, answer + offset))
  }
  return Array.from(opts).sort(() => Math.random() - 0.5)
}

export default function BubblesGame({ levels, unlockedLevel, onUnlock, onBack }: Props) {
  const [phase, setPhase] = useState<'levels' | 'playing' | 'result'>('levels')
  const [currentLevel, setCurrentLevel] = useState(0)
  const [bubbles, setBubbles] = useState<BubbleItem[]>([])
  const [correctCount, setCorrectCount] = useState(0)
  const [totalSpawned, setTotalSpawned] = useState(0)
  const [streak, setStreak] = useState(0)
  const [burstId, setBurstId] = useState<number | null>(null)
  const [fallId, setFallId] = useState<number | null>(null)
  const [lastSpawnTime, setLastSpawnTime] = useState(0)

  const questions = levels[currentLevel] || []

  const spawn = useCallback(() => {
    if (totalSpawned >= questions.length) return
    const q = questions[totalSpawned]
    const opts = randOptions(q.answer)
    const newBubbles: BubbleItem[] = opts.map((opt, i) => ({
      id: totalSpawned * 10 + i,
      text: `${q.text}=${opt}`,
      answer: q.answer,
      left: 8 + (i * 22) + Math.random() * 4,
      bottom: -20 - Math.random() * 20,
      speed: 0.25 + Math.random() * 0.2,
      color: COLORS[i % COLORS.length],
    }))
    setBubbles((prev) => [...prev, ...newBubbles])
    setTotalSpawned((t) => t + 1)
  }, [questions, totalSpawned])

  useEffect(() => {
    if (phase !== 'playing') return
    const interval = setInterval(() => {
      setBubbles((prev) =>
        prev
          .map((b) => ({ ...b, bottom: b.bottom + b.speed }))
          .filter((b) => b.bottom < 360)
      )
    }, 30)
    return () => clearInterval(interval)
  }, [phase])

  useEffect(() => {
    if (phase !== 'playing') return
    const now = Date.now()
    const canSpawn = now - lastSpawnTime > 2000
    if (canSpawn && (bubbles.length === 0 || bubbles.every((b) => b.bottom > 120))) {
      spawn()
      setLastSpawnTime(now)
    }
  }, [bubbles, phase, spawn, lastSpawnTime])

  const handleClick = (b: BubbleItem) => {
    const val = Number(b.text.split('=')[1])
    const isCorrect = val === b.answer
    if (isCorrect) {
      setBurstId(b.id)
      setCorrectCount((c) => c + 1)
      setStreak((s) => s + 1)
      setTimeout(() => {
        setBubbles((prev) => prev.filter((x) => x.id !== b.id))
        setBurstId(null)
      }, 300)
    } else {
      setFallId(b.id)
      setStreak(0)
      setTimeout(() => {
        setBubbles((prev) => prev.filter((x) => x.id !== b.id))
        setFallId(null)
      }, 500)
    }
  }

  useEffect(() => {
    if (phase === 'playing' && totalSpawned >= questions.length && bubbles.length === 0) {
      const passed = correctCount >= questions.length
      if (passed && currentLevel + 1 >= unlockedLevel) {
        onUnlock(currentLevel + 2)
      }
      setPhase('result')
    }
  }, [phase, totalSpawned, bubbles.length, correctCount, questions.length, currentLevel, unlockedLevel, onUnlock])

  const startLevel = (lv: number) => {
    setCurrentLevel(lv)
    setBubbles([])
    setCorrectCount(0)
    setTotalSpawned(0)
    setStreak(0)
    setBurstId(null)
    setFallId(null)
    setLastSpawnTime(0)
    setPhase('playing')
  }

  if (phase === 'levels') {
    return (
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={onBack}>← 返回</button>
        <h2 className={styles.title}>🫧 加减法泡泡爆破</h2>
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
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontWeight: 700, color: 'var(--text-secondary)' }}>
        <span>答对 {correctCount}</span>
        {streak >= 3 && <span style={{ color: 'var(--primary-orange)' }}>🔥 连对 {streak}！</span>}
      </div>
      <div className={styles.bubbleContainer}>
        {bubbles.map((b) => (
          <button
            key={b.id}
            className={`${styles.risingBubble} ${burstId === b.id ? styles.burst : ''} ${fallId === b.id ? styles.fall : ''}`}
            style={{ left: `${b.left}%`, bottom: `${b.bottom}px`, borderColor: b.color, color: b.color }}
            onClick={() => handleClick(b)}
          >
            {b.text}
          </button>
        ))}
      </div>
    </div>
  )
}
