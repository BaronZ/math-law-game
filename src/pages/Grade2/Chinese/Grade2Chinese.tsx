import { useState } from 'react'
import { recognizeLevels, dictationLevels, fillBlankLevels } from '../../../data/grade2/chinese'
import RecognizeGame from './Recognize'
import DictationGame from './Dictation'
import FillBlankGame from './FillBlank'
import styles from './Grade2Chinese.module.css'

type Mode = 'menu' | 'recognize' | 'dictation' | 'fillblank'

export default function Grade2Chinese() {
  const [mode, setMode] = useState<Mode>('menu')
  const [unlocked, setUnlocked] = useState({ recognize: 1, dictation: 1, fillblank: 1 })

  const games = [
    {
      key: 'recognize' as Mode,
      label: '认字小达人',
      icon: '👀',
      desc: '看汉字，选拼音',
      color: '#4A90D9',
      total: recognizeLevels.length,
    },
    {
      key: 'dictation' as Mode,
      label: '听写小能手',
      icon: '🎧',
      desc: '听读音，写汉字',
      color: '#66BB6A',
      total: dictationLevels.length,
    },
    {
      key: 'fillblank' as Mode,
      label: '填空小天才',
      icon: '✏️',
      desc: '成语古诗填一填',
      color: '#FF8C42',
      total: fillBlankLevels.length,
    },
  ]

  if (mode === 'recognize') {
    return (
      <RecognizeGame
        levels={recognizeLevels}
        unlockedLevel={unlocked.recognize}
        onUnlock={(lv) => setUnlocked((u) => ({ ...u, recognize: Math.max(u.recognize, lv) }))}
        onBack={() => setMode('menu')}
      />
    )
  }

  if (mode === 'dictation') {
    return (
      <DictationGame
        levels={dictationLevels}
        unlockedLevel={unlocked.dictation}
        onUnlock={(lv) => setUnlocked((u) => ({ ...u, dictation: Math.max(u.dictation, lv) }))}
        onBack={() => setMode('menu')}
      />
    )
  }

  if (mode === 'fillblank') {
    return (
      <FillBlankGame
        levels={fillBlankLevels}
        unlockedLevel={unlocked.fillblank}
        onUnlock={(lv) => setUnlocked((u) => ({ ...u, fillblank: Math.max(u.fillblank, lv) }))}
        onBack={() => setMode('menu')}
      />
    )
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>📖 语文乐园</h2>
      <div className={styles.list}>
        {games.map((g) => (
          <button
            key={g.key}
            className={styles.gameCard}
            style={{ borderLeft: `5px solid ${g.color}` }}
            onClick={() => setMode(g.key)}
          >
            <div className={styles.gameIcon} style={{ background: g.color + '18' }}>{g.icon}</div>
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
