export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  condition: (stats: { totalScore: number; correctCount: number; totalQuestions: number; streak: number; challengeStars: number }) => boolean
}

export const achievements: Achievement[] = [
  {
    id: 'first-step',
    name: '初出茅庐',
    description: '累计答对10道题',
    icon: '🌱',
    condition: (s) => s.correctCount >= 10,
  },
  {
    id: 'streak-master',
    name: '连对达人',
    description: '单次练习连续答对5题',
    icon: '🔥',
    condition: (s) => s.streak >= 5,
  },
  {
    id: 'speed-star',
    name: '速算高手',
    description: '挑战赛获得3星评价',
    icon: '⚡',
    condition: (s) => s.challengeStars >= 3,
  },
  {
    id: 'math-master',
    name: '运算律大师',
    description: '累计获得500积分',
    icon: '🏆',
    condition: (s) => s.totalScore >= 500,
  },
  {
    id: 'hundred-correct',
    name: '百题斩',
    description: '累计答对100道题',
    icon: '💯',
    condition: (s) => s.correctCount >= 100,
  },
]
