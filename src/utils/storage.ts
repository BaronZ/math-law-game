export interface UserStats {
  name: string
  totalScore: number
  totalQuestions: number
  correctCount: number
}

export interface WrongRecord {
  id: string
  type: string
  text: string
  answer: number
  lawName: string
  wrongAnswer?: number
  time: number
}

export interface LeaderboardEntry {
  name: string
  score: number
  correct: number
  stars: number
  date: string
}

export interface GameDB {
  user: UserStats
  wrongQuestions: WrongRecord[]
  achievements: string[]
  learnProgress: Record<string, boolean>
  leaderboard: LeaderboardEntry[]
}

const KEY = 'math_law_game_v2'

const defaultDB: GameDB = {
  user: { name: '小数学家', totalScore: 0, totalQuestions: 0, correctCount: 0 },
  wrongQuestions: [],
  achievements: [],
  learnProgress: {},
  leaderboard: [],
}

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function loadDB(): GameDB {
  if (typeof localStorage === 'undefined') return { ...defaultDB }
  const raw = localStorage.getItem(KEY)
  const data = safeParse<GameDB>(raw, { ...defaultDB })
  return {
    ...defaultDB,
    ...data,
    user: { ...defaultDB.user, ...data.user },
    wrongQuestions: data.wrongQuestions || [],
    achievements: data.achievements || [],
    learnProgress: data.learnProgress || {},
    leaderboard: data.leaderboard || [],
  }
}

export function saveDB(db: Partial<GameDB>) {
  if (typeof localStorage === 'undefined') return
  const current = loadDB()
  const next: GameDB = {
    ...current,
    ...db,
    user: { ...current.user, ...db.user },
    wrongQuestions: db.wrongQuestions ?? current.wrongQuestions,
    achievements: db.achievements ?? current.achievements,
    learnProgress: db.learnProgress ?? current.learnProgress,
    leaderboard: db.leaderboard ?? current.leaderboard,
  }
  localStorage.setItem(KEY, JSON.stringify(next))
}
