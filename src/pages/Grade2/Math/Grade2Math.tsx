import { useState } from 'react'
import { fishingLevels, bubblesLevels, shapeLevels } from '../../../data/grade2/math'
import FishingGame from './Fishing'
import BubblesGame from './Bubbles'
import ShapesGame from './Shapes'
import styles from './Grade2Math.module.css'

type Mode = 'menu' | 'fishing' | 'bubbles' | 'shapes'

export default function Grade2Math() {
  const [mode, setMode] = useState<Mode>('menu')
  const [unlocked, setUnlocked] = useState({ fishing: 1, bubbles: 1, shapes: 1 })

  const games = [
    {
      key: 'fishing' as Mode,
      label: '🐟 乘法捕鱼达人',
      desc: '小鱼吃泡泡，算出答案',
      color: '#4A90D9',
      total: fishingLevels.length,
    },
    {
      key: 'bubbles' as Mode,
      label: '🫧 加减法泡泡爆破',
      desc: '点击正确答案，爆破泡泡',
      color: '#FF8C42',
      total: bubblesLevels.length,
    },
    {
      key: 'shapes' as Mode,
      label: '🔷 图形配对大师',
      desc: '名称和图形配配对',
      color: '#66BB6A',
      total: shapeLevels.length,
    },
  ]

  if (mode === 'fishing') {
    return (
      <FishingGame
        levels={fishingLevels}
        unlockedLevel={unlocked.fishing}
        onUnlock={(lv) => setUnlocked((u) => ({ ...u, fishing: Math.max(u.fishing, lv) }))}
        onBack={() => setMode('menu')}
      />
    )
  }

  if (mode === 'bubbles') {
    return (
      <BubblesGame
        levels={bubblesLevels}
        unlockedLevel={unlocked.bubbles}
        onUnlock={(lv) => setUnlocked((u) => ({ ...u, bubbles: Math.max(u.bubbles, lv) }))}
        onBack={() => setMode('menu')}
      />
    )
  }

  if (mode === 'shapes') {
    return (
      <ShapesGame
        levels={shapeLevels}
        unlockedLevel={unlocked.shapes}
        onUnlock={(lv) => setUnlocked((u) => ({ ...u, shapes: Math.max(u.shapes, lv) }))}
        onBack={() => setMode('menu')}
      />
    )
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>🔢 数学乐园</h2>
      <div className={styles.list}>
        {games.map((g) => (
          <button
            key={g.key}
            className={styles.gameCard}
            style={{ borderLeft: `5px solid ${g.color}` }}
            onClick={() => setMode(g.key)}
          >
            <div className={styles.gameInfo}>
              <div className={styles.gameLabel}>{g.label}</div>
              <div className={styles.gameDesc}>{g.desc}</div>
              <div className={styles.gameProgress}>
                已解锁 {unlocked[g.key as keyof typeof unlocked]}/{g.total} 关
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
