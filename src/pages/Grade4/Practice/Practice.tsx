import { useState, useCallback } from 'react'
import { type LawType, genQuestion } from '../../../utils/question'
import { useGame } from '../../../context/GameContext'
import QuestionPanel from '../../../components/QuestionPanel/QuestionPanel'
import { laws } from '../../../data/laws'
import styles from './Practice.module.css'

export default function Practice() {
  const { state, dispatch, checkAchievements } = useGame()
  const [selectedTypes, setSelectedTypes] = useState<LawType[]>([])
  const [question, setQuestion] = useState(() => genQuestion())
  const [streak, setStreak] = useState(0)
  const [sessionCorrect, setSessionCorrect] = useState(0)
  const [started, setStarted] = useState(false)

  const toggleType = (type: LawType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    )
  }

  const start = () => {
    setStarted(true)
    setQuestion(genQuestion(selectedTypes.length > 0 ? selectedTypes : undefined))
    setStreak(0)
    setSessionCorrect(0)
  }

  const handleSubmit = useCallback(
    (correct: boolean, answer: number) => {
      if (correct) {
        const bonus = streak >= 2 ? 15 : 10
        dispatch({ type: 'ADD_SCORE', payload: bonus })
        setStreak((s) => s + 1)
        setSessionCorrect((c) => c + 1)
      } else {
        dispatch({
          type: 'RECORD_ANSWER',
          payload: {
            correct: false,
            question: {
              id: question.id,
              type: question.type,
              text: question.text,
              answer: question.answer,
              lawName: question.lawName,
              wrongAnswer: answer,
              time: Date.now(),
            },
          },
        })
        setStreak(0)
      }
    },
    [dispatch, streak, question]
  )

  const handleNext = useCallback(() => {
    setQuestion(genQuestion(selectedTypes.length > 0 ? selectedTypes : undefined))
    checkAchievements(streak, 0)
  }, [selectedTypes, streak, checkAchievements])

  if (!started) {
    return (
      <div className={styles.practice}>
        <h2 className={styles.title}>练习场</h2>
        <p className={styles.desc}>选择你想练习的运算律（不选则混合出题）：</p>
        <div className={styles.typeList}>
          {laws.map((law) => (
            <button
              key={law.type}
              className={`${styles.typeBtn} ${selectedTypes.includes(law.type) ? styles.typeActive : ''}`}
              style={
                selectedTypes.includes(law.type)
                  ? { background: law.color + '20', borderColor: law.color, color: law.color }
                  : undefined
              }
              onClick={() => toggleType(law.type)}
            >
              {law.name}
            </button>
          ))}
        </div>
        <button className={styles.startBtn} onClick={start}>
          开始练习
        </button>
      </div>
    )
  }

  return (
    <div className={styles.practice}>
      <div className={styles.stats}>
        <span>本局答对：{sessionCorrect}</span>
        <span>当前积分：{state.user.totalScore}</span>
      </div>
      <QuestionPanel
        question={question}
        onSubmit={handleSubmit}
        onNext={handleNext}
        streak={streak}
      />
      <button className={styles.resetBtn} onClick={() => setStarted(false)}>
        重新选择类型
      </button>
    </div>
  )
}
