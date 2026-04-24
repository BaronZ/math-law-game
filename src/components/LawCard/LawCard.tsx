import { useState } from 'react'
import { type LawData } from '../../data/laws'
import styles from './LawCard.module.css'

interface Props {
  law: LawData
  learned: boolean
  onMarkLearned: () => void
}

export default function LawCard({ law, learned, onMarkLearned }: Props) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      className={styles.card}
      style={{ borderLeft: `6px solid ${law.color}` }}
    >
      <div className={styles.header} onClick={() => setExpanded(!expanded)}>
        <div className={styles.titleRow}>
          <h3 className={styles.name}>{law.name}</h3>
          <span className={styles.formula}>{law.formula}</span>
        </div>
        <span className={styles.toggle}>{expanded ? '▲' : '▼'}</span>
      </div>

      {expanded && (
        <div className={styles.body}>
          <p className={styles.rhyme}>“{law.rhyme}”</p>
          <p className={styles.desc}>{law.description}</p>

          <div className={styles.examples}>
            <strong>举个例子：</strong>
            {law.examples.map((ex, idx) => (
              <div key={idx} className={styles.example}>
                <div className={styles.exText}>{ex.text}</div>
                <div className={styles.exExplain}>{ex.explain}</div>
              </div>
            ))}
          </div>

          {!learned && (
            <button
              className={styles.learnBtn}
              onClick={(e) => {
                e.stopPropagation()
                onMarkLearned()
              }}
            >
              标记为已学会
            </button>
          )}
          {learned && <span className={styles.learnedBadge}>已学会</span>}
        </div>
      )}
    </div>
  )
}
