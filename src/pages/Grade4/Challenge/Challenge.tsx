import { useState, useEffect, useCallback, useRef } from 'react'
import { genQuestion } from '../../../utils/question'
import { useGame } from '../../../context/GameContext'
import QuestionPanel from '../../../components/QuestionPanel/QuestionPanel'
import styles from './Challenge.module.css'

const TOTAL_TIME = 60

export default function Challenge() {
  const { state, dispatch, checkAchievements } = useGame()
  const [phase, setPhase] = useState<'start' | 'running' | 'result'>('start')
  const [question, setQuestion] = useState(() => genQuestion())
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME)
  const [correctCount, setCorrectCount] = useState(0)
  const [totalAnswered, setTotalAnswered] = useState(0)
  const [streak, setStreak] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  const start = () => {
    setPhase('running')
    setTimeLeft(TOTAL_TIME)
    setCorrectCount(0)
    setTotalAnswered(0)
    setStreak(0)
    setQuestion(genQuestion())
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearTimer()
          setPhase('result')
          return 0
        }
        return t - 1
      })
    }, 1000)
  }

  const endChallenge = useCallback(() => {
    clearTimer()
    setPhase('result')
  }, [])

  useEffect(() => {
    return () => clearTimer()
  }, [])

  const handleSubmit = useCallback(
    (correct: boolean, answer: number) => {
      if (correct) {
        setCorrectCount((c) => c + 1)
        setStreak((s) => s + 1)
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
      setTotalAnswered((t) => t + 1)
    },
    [dispatch, question]
  )

  const handleNext = useCallback(() => {
    setQuestion(genQuestion())
  }, [])

  const stars = correctCount >= 15 ? 3 : correctCount >= 8 ? 2 : correctCount >= 3 ? 1 : 0
  const score = correctCount * 10 + streak * 2

  const saveResult = useCallback(() => {
    dispatch({ type: 'ADD_SCORE', payload: score })
    dispatch({
      type: 'ADD_LEADERBOARD',
      payload: {
        name: state.user.name,
        score,
        correct: correctCount,
        stars,
        date: new Date().toLocaleDateString(),
      },
    })
    checkAchievements(0, stars)
  }, [dispatch, state.user.name, score, correctCount, stars, checkAchievements])

  useEffect(() => {
    if (phase === 'result') {
      saveResult()
    }
  }, [phase, saveResult])

  if (phase === 'start') {
    return (
      <div className={styles.challenge}>
        <h2 className={styles.title}>挑战赛</h2>
        <div className={styles.rules}>
          <p>限时 {TOTAL_TIME} 秒，尽可能多地答对题目！</p>
          <ul>
            <li>每题答对得 10 分</li>
            <li>答对 3 题以上获得 1 星</li>
            <li>答对 8 题以上获得 2 星</li>
            <li>答对 15 题以上获得 3 星</li>
          </ul>
        </div>
        <button className={styles.startBtn} onClick={start}>
          开始挑战
        </button>
      </div>
    )
  }

  if (phase === 'result') {
    return (
      <div className={styles.challenge}>
        <div className={styles.resultCard}>
          <h2 className={styles.resultTitle}>挑战结束！</h2>
          <div className={styles.stars}>
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className={i < stars ? styles.starOn : styles.starOff}>
                ★
              </span>
            ))}
          </div>
          <div className={styles.resultStats}>
            <div>答对 {correctCount} 题</div>
            <div>总答题 {totalAnswered} 题</div>
            <div>获得 {score} 积分</div>
          </div>
          <button className={styles.startBtn} onClick={start}>
            再来一次
          </button>
        </div>

        {state.leaderboard.length > 0 && (
          <div className={styles.leaderboard}>
            <h3>排行榜</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>排名</th>
                  <th>玩家</th>
                  <th>积分</th>
                  <th>答对</th>
                  <th>星级</th>
                  <th>日期</th>
                </tr>
              </thead>
              <tbody>
                {state.leaderboard.map((entry, idx) => (
                  <tr key={idx}>
                    <td>{idx + 1}</td>
                    <td>{entry.name}</td>
                    <td>{entry.score}</td>
                    <td>{entry.correct}</td>
                    <td>{'★'.repeat(entry.stars)}</td>
                    <td>{entry.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className={styles.challenge}>
      <div className={styles.infoBar}>
        <span>剩余 {timeLeft} 秒</span>
        <span>答对 {correctCount} 题</span>
        <button className={styles.endBtn} onClick={endChallenge}>
          结束挑战
        </button>
      </div>
      <QuestionPanel
        question={question}
        onSubmit={handleSubmit}
        onNext={handleNext}
        streak={streak}
        mode="challenge"
        timeLeft={8}
      />
    </div>
  )
}
