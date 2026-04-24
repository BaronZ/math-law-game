const KEY = 'math_law_game_db'

export interface GameDB {
  score: number
  wrong: Record<string, number[]>
}

const defaultDB: GameDB = {
  score: 0,
  wrong: {}
}

export function loadDB(): GameDB {
  return JSON.parse(localStorage.getItem(KEY) || 'null') || defaultDB
}

export function saveDB(db: GameDB) {
  localStorage.setItem(KEY, JSON.stringify(db))
}