import { createContext, useContext, useReducer, useCallback, useMemo, type ReactNode } from 'react'
import { loadDB, saveDB, type UserStats, type WrongRecord, type LeaderboardEntry } from '../utils/storage'
import { achievements as achievementDefs } from '../data/achievements'

interface GameState {
  user: UserStats
  wrongQuestions: WrongRecord[]
  achievements: string[]
  learnProgress: Record<string, boolean>
  leaderboard: LeaderboardEntry[]
}

type Action =
  | { type: 'INIT'; payload: GameState }
  | { type: 'SET_NAME'; payload: string }
  | { type: 'ADD_SCORE'; payload: number }
  | { type: 'RECORD_ANSWER'; payload: { correct: boolean; question: WrongRecord } }
  | { type: 'MARK_LEARNED'; payload: string }
  | { type: 'UNLOCK_ACHIEVEMENT'; payload: string }
  | { type: 'ADD_LEADERBOARD'; payload: LeaderboardEntry }
  | { type: 'REMOVE_WRONG'; payload: string }
  | { type: 'CLEAR_WRONG' }

function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'INIT':
      return action.payload
    case 'SET_NAME': {
      const next = { ...state, user: { ...state.user, name: action.payload } }
      saveDB({ user: next.user })
      return next
    }
    case 'ADD_SCORE': {
      const next = { ...state, user: { ...state.user, totalScore: state.user.totalScore + action.payload } }
      saveDB({ user: next.user })
      return next
    }
    case 'RECORD_ANSWER': {
      const { correct, question } = action.payload
      const user = {
        ...state.user,
        totalQuestions: state.user.totalQuestions + 1,
        correctCount: state.user.correctCount + (correct ? 1 : 0),
      }
      const wrongQuestions = correct
        ? state.wrongQuestions
        : [question, ...state.wrongQuestions].slice(0, 20)
      const next = { ...state, user, wrongQuestions }
      saveDB({ user: next.user, wrongQuestions: next.wrongQuestions })
      return next
    }
    case 'MARK_LEARNED': {
      const learnProgress = { ...state.learnProgress, [action.payload]: true }
      const next = { ...state, learnProgress }
      saveDB({ learnProgress })
      return next
    }
    case 'UNLOCK_ACHIEVEMENT': {
      if (state.achievements.includes(action.payload)) return state
      const achievements = [...state.achievements, action.payload]
      const next = { ...state, achievements }
      saveDB({ achievements })
      return next
    }
    case 'ADD_LEADERBOARD': {
      const leaderboard = [...state.leaderboard, action.payload]
        .sort((a, b) => b.score - a.score)
        .slice(0, 5)
      const next = { ...state, leaderboard }
      saveDB({ leaderboard })
      return next
    }
    case 'REMOVE_WRONG': {
      const wrongQuestions = state.wrongQuestions.filter((w) => w.id !== action.payload)
      const next = { ...state, wrongQuestions }
      saveDB({ wrongQuestions })
      return next
    }
    case 'CLEAR_WRONG': {
      const next = { ...state, wrongQuestions: [] }
      saveDB({ wrongQuestions: [] })
      return next
    }
    default:
      return state
  }
}

interface GameContextValue {
  state: GameState
  dispatch: React.Dispatch<Action>
  checkAchievements: (streak: number, challengeStars: number) => void
}

const GameContext = createContext<GameContextValue | null>(null)

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, loadDB(), (init) => init)

  const checkAchievements = useCallback(
    (streak: number, challengeStars: number) => {
      const stats = {
        totalScore: state.user.totalScore,
        correctCount: state.user.correctCount,
        totalQuestions: state.user.totalQuestions,
        streak,
        challengeStars,
      }
      for (const a of achievementDefs) {
        if (!state.achievements.includes(a.id) && a.condition(stats)) {
          dispatch({ type: 'UNLOCK_ACHIEVEMENT', payload: a.id })
        }
      }
    },
    [state.user.totalScore, state.user.correctCount, state.user.totalQuestions, state.achievements]
  )

  const value = useMemo(() => ({ state, dispatch, checkAchievements }), [state, checkAchievements])

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used inside GameProvider')
  return ctx
}
