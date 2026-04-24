import { useState, useRef, useEffect } from 'react'
import { type Question } from '../../utils/question'
import Confetti from '../Confetti/Confetti'
import styles from './QuestionPanel.module.css'

interface Props {
  question: Question
  onSubmit: (correct: boolean, answer: number) => void
  onNext: () => void
  streak: number
  mode?: 'practice' | 'challenge'
  timeLeft?: number
}

export default function QuestionPanel({
  question,
  onSubmit,
  onNext,
  streak,
  mode = 'practice',
  timeLeft,
}: Props) {
  const [input, setInput] = useState('')
  const [result, setResult] = useState<'idle' | 'correct' | 'wrong'>('idle')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setInput('')
    setResult('idle')
    inputRef.current?.focus()
  }, [question.id])

  const handleSubmit = () => {
    if (result !== 'idle') return
    const val = Number(input.trim())
    if (Number.isNaN(val) || input.trim() === '') {
      alert('请填写答案哦')
      return
    }
    const correct = val === question.answer
    setResult(correct ? 'correct' : 'wrong')
    onSubmit(correct, val)
  }

  const handleNext = () => {
    setResult('idle')
    setInput('')
    onNext()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (result === 'idle') {
        handleSubmit()
      } else {
        handleNext()
      }
    }
  }

  return (
    <div className={styles.panel}>
      {mode === 'challenge' && timeLeft !== undefined && (
        <div className={styles.timer}>剩余时间：{timeLeft}秒</div>
      )}

      {streak >= 3 && (
        <div className={styles.streak}>连对 {streak} 题！</div>
      )}

      <div className={styles.lawTag}>{question.lawName}</div>

      <div className={styles.questionBox}>
        <div className={styles.questionText}>{question.text} = ?</div>
      </div>

      <div className={styles.inputRow}>
        <input
          ref={inputRef}
          type="number"
          className={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="输入答案"
          disabled={result !== 'idle'}
        />
        {result === 'idle' ? (
          <button className={styles.submitBtn} onClick={handleSubmit}>
            提交
          </button>
        ) : (
          <button className={styles.nextBtn} onClick={handleNext}>
            下一题
          </button>
        )}
      </div>

      {result === 'correct' && (
        <div className={`${styles.feedback} ${styles.correct}`}>
          <Confetti />
          太棒了！答对了！
          {streak >= 3 && ' 连对奖励积分！'}
        </div>
      )}

      {result === 'wrong' && (
        <div className={`${styles.feedback} ${styles.wrong}`}>
          再想想，提示：{question.hint}
          <div className={styles.answer}>正确答案是 {question.answer}</div>
        </div>
      )}

      {result === 'idle' && (
        <div className={styles.hint}>提示：{question.hint}</div>
      )}
    </div>
  )
}
