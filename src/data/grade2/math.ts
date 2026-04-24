export interface MathQuestion {
  text: string
  answer: number
  hint?: string
}

export interface ShapeQuestion {
  name: string
  emoji: string
  options: string[]
}

// 乘法捕鱼达人题库
export const fishingLevels: MathQuestion[][] = [
  [
    { text: '2 × 5', answer: 10, hint: '二五一十' },
    { text: '5 × 3', answer: 15, hint: '三五十五' },
    { text: '2 × 8', answer: 16, hint: '二八十六' },
    { text: '5 × 6', answer: 30, hint: '五六三十' },
    { text: '2 × 9', answer: 18, hint: '二九十八' },
  ],
  [
    { text: '3 × 4', answer: 12, hint: '三四十二' },
    { text: '4 × 5', answer: 20, hint: '四五二十' },
    { text: '3 × 7', answer: 21, hint: '三七二十一' },
    { text: '4 × 6', answer: 24, hint: '四六二十四' },
    { text: '3 × 9', answer: 27, hint: '三九二十七' },
  ],
  [
    { text: '6 × 6', answer: 36, hint: '六六三十六' },
    { text: '6 × 7', answer: 42, hint: '六七四十二' },
    { text: '7 × 7', answer: 49, hint: '七七四十九' },
    { text: '7 × 8', answer: 56, hint: '七八五十六' },
    { text: '8 × 8', answer: 64, hint: '八八六十四' },
  ],
  [
    { text: '9 × 4', answer: 36, hint: '四九三十六' },
    { text: '9 × 7', answer: 63, hint: '七九六十三' },
    { text: '9 × 8', answer: 72, hint: '八九七十二' },
    { text: '9 × 9', answer: 81, hint: '九九八十一' },
    { text: '8 × 7', answer: 56, hint: '七八五十六' },
  ],
]

// 泡泡爆破加减法题库
export const bubblesLevels: MathQuestion[][] = [
  [
    { text: '8 + 7', answer: 15 },
    { text: '12 + 5', answer: 17 },
    { text: '6 + 9', answer: 15 },
    { text: '14 + 3', answer: 17 },
    { text: '7 + 8', answer: 15 },
  ],
  [
    { text: '15 - 8', answer: 7 },
    { text: '13 - 5', answer: 8 },
    { text: '11 - 6', answer: 5 },
    { text: '14 - 9', answer: 5 },
    { text: '12 - 7', answer: 5 },
  ],
  [
    { text: '23 + 18', answer: 41 },
    { text: '45 + 27', answer: 72 },
    { text: '36 + 29', answer: 65 },
    { text: '54 - 28', answer: 26 },
    { text: '72 - 35', answer: 37 },
  ],
  [
    { text: '15 + 27 + 8', answer: 50 },
    { text: '36 - 12 + 19', answer: 43 },
    { text: '48 + 23 - 15', answer: 56 },
    { text: '60 - 25 - 18', answer: 17 },
    { text: '19 + 34 + 27', answer: 80 },
  ],
]

// 图形配对题库
export const shapeLevels: ShapeQuestion[][] = [
  [
    { name: '圆形', emoji: '🔵', options: ['🔵', '🔺', '🟥'] },
    { name: '三角形', emoji: '🔺', options: ['🟩', '🔺', '🔵'] },
    { name: '正方形', emoji: '🟥', options: ['🟥', '🔵', '🔺'] },
  ],
  [
    { name: '长方形', emoji: '🟩', options: ['🟩', '🔵', '🟥', '🔺'] },
    { name: '圆形', emoji: '🔵', options: ['🔵', '🟩', '🔺', '🟥'] },
    { name: '平行四边形', emoji: '🟦', options: ['🟦', '🟩', '🔵', '🔺'] },
    { name: '三角形', emoji: '🔺', options: ['🔺', '🟦', '🔵', '🟩'] },
  ],
  [
    { name: '圆柱', emoji: '🛢️', options: ['🛢️', '📦', '⚽', '📐'] },
    { name: '球', emoji: '⚽', options: ['⚽', '🛢️', '📦', '📐'] },
    { name: '长方体', emoji: '📦', options: ['📦', '⚽', '🛢️', '📐'] },
    { name: '正方体', emoji: '🎲', options: ['🎲', '📦', '⚽', '🛢️'] },
  ],
]
