import { useState } from 'react'
import PinyinGame from './Pinyin'
import RecognizeGame from './Recognize'
import StrokesGame from './Strokes'
import { pinyinLevels, recognizeLevels, strokeLevels } from '../../../data/grade1/chinese'
import styles from './Grade1Chinese.module.css'

type Mode = 'menu' | 'pinyin' | 'recognize' | 'strokes'

export default function Grade1Chinese() {
  const [mode, setMode] = useState<Mode>('menu')
  const [unlocked, setUnlocked] = useState({ pinyin: 1, recognize: 1, strokes: 1 })

  const games = [
    { key: 'pinyin' as Mode, label: '🚂 拼音小火车', desc: '拼一拼，火车开走', color: '#4A90D9', total: pinyinLevels.length },
    { key: 'recognize' as Mode, label: '🎯 识字大冒险', desc: '看图识字', color: '#66BB6A', total: recognizeLevels.length },
    { key: 'strokes' as Mode, label: '✏️ 笔画小侦探', desc: '按顺序写笔画', color: '#FF6B9D', total: strokeLevels.length },
  ]

  if (mode === 'pinyin') {
    return <PinyinGame levels={pinyinLevels} unlockedLevel={unlocked.pinyin} onUnlock={(lv) => setUnlocked((u) => ({ ...u, pinyin: Math.max(u.pinyin, lv) }))} onBack={() => setMode('menu')} />
  }
  if (mode === 'recognize') {
    return <RecognizeGame levels={recognizeLevels} unlockedLevel={unlocked.recognize} onUnlock={(lv) => setUnlocked((u) => ({ ...u, recognize: Math.max(u.recognize, lv) }))} onBack={() => setMode('menu')} />
  }
  if (mode === 'strokes') {
    return <StrokesGame levels={strokeLevels} unlockedLevel={unlocked.strokes} onUnlock={(lv) => setUnlocked((u) => ({ ...u, strokes: Math.max(u.strokes, lv) }))} onBack={() => setMode('menu')} />
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>📖 语文乐园</h2>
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
