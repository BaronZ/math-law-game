import { useState } from 'react'
import { useGame } from '../../../context/GameContext'
import { type WrongRecord } from '../../../utils/storage'
import styles from './WrongBook.module.css'

export default function WrongBook() {
  const { state, dispatch } = useGame()
  const [redoId, setRedoId] = useState<string | null>(null)
  const [redoInput, setRedoInput] = useState('')
  const [redoResult, setRedoResult] = useState<'idle' | 'correct' | 'wrong'>('idle')

  const startRedo = (record: WrongRecord) => {
    setRedoId(record.id)
    setRedoInput('')
    setRedoResult('idle')
  }

  const submitRedo = (record: WrongRecord) => {
    const val = Number(redoInput.trim())
    if (Number.isNaN(val) || redoInput.trim() === '') return
    if (val === record.answer) {
      setRedoResult('correct')
      dispatch({ type: 'REMOVE_WRONG', payload: record.id })
    } else {
      setRedoResult('wrong')
    }
  }

  const clearAll = () => {
    if (confirm('确定要清空所有错题吗？')) {
      dispatch({ type: 'CLEAR_WRONG' })
    }
  }

  return (
    <div className={styles.wrongBook}>
      <div className={styles.header}>
        <h2 className={styles.title}>错题本</h2>
        {state.wrongQuestions.length > 0 && (
          <button className={styles.clearBtn} onClick={clearAll}>
            清空全部
          </button>
        )}
      </div>

      {state.wrongQuestions.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>🎉</div>
          <p>太棒了，还没有错题！</p>
        </div>
      ) : (
        <div className={styles.list}>
          {state.wrongQuestions.map((record) => (
            <div key={record.id} className={styles.item}>
              <div className={styles.itemHeader}>
                <span className={styles.lawTag}>{record.lawName}</span>
                <span className={styles.date}>
                  {new Date(record.time).toLocaleDateString()}
                </span>
              </div>
              <div className={styles.question}>
                {record.text} = {record.answer}
              </div>
              {record.wrongAnswer !== undefined && (
                <div className={styles.wrongAnswer}>
                  你的答案：{record.wrongAnswer}
                </div>
              )}

              {redoId === record.id ? (
                <div className={styles.redoBox}>
                  <input
                    type="number"
                    className={styles.redoInput}
                    value={redoInput}
                    onChange={(e) => setRedoInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && submitRedo(record)}
                    placeholder="重新作答"
                    autoFocus
                  />
                  <button
                    className={styles.redoBtn}
                    onClick={() => submitRedo(record)}
                  >
                    提交
                  </button>
                  {redoResult === 'correct' && (
                    <span className={styles.redoCorrect}>答对了！已移出错题本</span>
                  )}
                  {redoResult === 'wrong' && (
                    <span className={styles.redoWrong}>还是错了，再想想哦</span>
                  )}
                </div>
              ) : (
                <div className={styles.actions}>
                  <button
                    className={styles.actionBtn}
                    onClick={() => startRedo(record)}
                  >
                    重做
                  </button>
                  <button
                    className={styles.actionBtn}
                    onClick={() =>
                      dispatch({ type: 'REMOVE_WRONG', payload: record.id })
                    }
                  >
                    移除
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
