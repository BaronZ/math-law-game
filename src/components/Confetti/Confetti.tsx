import styles from './Confetti.module.css'

export default function Confetti() {
  const pieces = Array.from({ length: 12 })
  const colors = ['#FF8C42', '#4A90D9', '#66BB6A', '#AB47BC', '#EF5350', '#FFD54F']

  return (
    <div className={styles.container} aria-hidden="true">
      {pieces.map((_, i) => (
        <span
          key={i}
          className={styles.piece}
          style={{
            left: `${Math.random() * 100}%`,
            backgroundColor: colors[i % colors.length],
            animationDelay: `${Math.random() * 0.5}s`,
            animationDuration: `${0.8 + Math.random() * 0.6}s`,
          }}
        />
      ))}
    </div>
  )
}
