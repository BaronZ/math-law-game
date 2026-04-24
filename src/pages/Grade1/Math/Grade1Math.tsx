import { useState } from 'react'
import NumberLineGame from './NumberLine'
import CompareGame from './Compare'
import FeedGame from './Feed'
import { numberLineLevels, compareLevels, feedLevels } from '../../../data/grade1/math'
import styles from './Grade1Math.module.css'

type Mode = 'menu' | 'numberline' | 'compare' | 'feed'

export default function Grade1Math() {
  const [mode, setMode] = useState<Mode>('menu')
  const [unlocked, setUnlocked] = useState({ numberline: 1, compare: 1, feed: 1 })

  const games = [
    { key: 'numberline' as Mode, label: '🌈 数字宝宝排队', desc: '数字跳上彩虹路', color: '#4A90D9', total: numberLineLevels.length },
    { key: 'compare' as Mode, label: '🍎 比大小摘苹果', desc: '摘大苹果', color: '#66BB6A', total: compareLevels.length },
    { key: 'feed' as Mode, label: '🐰 加减法喂小动物', desc: '算出答案喂动物', color: '#FF6B9D', total: feedLevels.length },
  ]

  if (mode === 'numberline') {
    return <NumberLineGame levels={numberLineLevels} unlockedLevel={unlocked.numberline} onUnlock={(lv) => setUnlocked((u) => ({ ...u, numberline: Math.max(u.numberline, lv) }))} onBack={() => setMode('menu')} />
  }
  if (mode === 'compare') {
    return <CompareGame levels={compareLevels} unlockedLevel={unlocked.compare} onUnlock={(lv) => setUnlocked((u) => ({ ...u, compare: Math.max(u.compare, lv) }))} onBack={() => setMode('menu')} />
  }
  if (mode === 'feed') {
    return <FeedGame levels={feedLevels} unlockedLevel={unlocked.feed} onUnlock={(lv) => setUnlocked((u) => ({ ...u, feed: Math.max(u.feed, lv) }))} onBack={() => setMode('menu')} />
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>🔢 数学乐园</h2>
      <div className={styles.list}>
        {games.map((g) => (
          <button key={g.key} className={styles.gameCard} style={{ borderLeft: `5px solid ${g.color}` }} onClick={() => setMode(g.key)}>
            <div className={styles.gameInfo}>
              <div className={styles.gameLabel}>{g.label}</div>
              <div className={styles.gameDesc}>{g.desc}</div>
              <div className={styles.gameProgress}>已解锁 {unlocked[g.key as keyof typeof unlocked]}/{g.total} 关</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
