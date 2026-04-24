export interface NumberLineQuestion {
  numbers: (number | null)[]
  options: number[]
}

export interface CompareQuestion {
  left: number | string
  right: number | string
  answer: 'left' | 'right' | 'equal'
  leftLabel: string
  rightLabel: string
}

export interface FeedQuestion {
  text: string
  answer: number
  animal: string
  food: string
}

export const numberLineLevels: NumberLineQuestion[][] = [
  [
    { numbers: [1, null, 3, null, 5], options: [2, 4] },
    { numbers: [null, 2, 3, null, 5], options: [1, 4] },
    { numbers: [1, 2, null, 4, null], options: [3, 5] },
  ],
  [
    { numbers: [1, 2, null, 4, null, 6, null, 8, null, 10], options: [3, 5, 7, 9] },
    { numbers: [null, 2, 3, null, 5, null, 7, null, 9, null], options: [1, 4, 6, 8, 10] },
    { numbers: [1, null, 3, 4, null, 6, 7, null, 9, null], options: [2, 5, 8, 10] },
  ],
  [
    { numbers: [5, null, 3, null, 1], options: [4, 2] },
    { numbers: [null, 4, null, 2, null], options: [5, 3, 1] },
    { numbers: [10, null, 8, null, 6, null, 4, null, 2, null], options: [9, 7, 5, 3, 1] },
  ],
  [
    { numbers: [2, null, 4, null, 6, null, 8, null, 10], options: [3, 5, 7, 9] },
    { numbers: [null, 3, null, 5, null, 7, null, 9], options: [2, 4, 6, 8] },
    { numbers: [5, null, 7, null, 9, null], options: [6, 8, 10] },
  ],
  [
    { numbers: [null, 3, null, 5, null, 7, null, 9], options: [2, 4, 6, 8] },
    { numbers: [1, null, 3, null, 5, null, 7, null, 9, null], options: [2, 4, 6, 8, 10] },
    { numbers: [null, 2, null, 4, null, 6, null, 8, null, 10], options: [1, 3, 5, 7, 9] },
  ],
]

export const compareLevels: CompareQuestion[][] = [
  [
    { left: 3, right: 5, answer: 'right', leftLabel: '3', rightLabel: '5' },
    { left: 1, right: 4, answer: 'right', leftLabel: '1', rightLabel: '4' },
    { left: 2, right: 2, answer: 'equal', leftLabel: '2', rightLabel: '2' },
    { left: 4, right: 2, answer: 'left', leftLabel: '4', rightLabel: '2' },
    { left: 5, right: 1, answer: 'left', leftLabel: '5', rightLabel: '1' },
  ],
  [
    { left: 6, right: 9, answer: 'right', leftLabel: '6', rightLabel: '9' },
    { left: 7, right: 5, answer: 'left', leftLabel: '7', rightLabel: '5' },
    { left: 8, right: 8, answer: 'equal', leftLabel: '8', rightLabel: '8' },
    { left: 10, right: 6, answer: 'left', leftLabel: '10', rightLabel: '6' },
    { left: 4, right: 7, answer: 'right', leftLabel: '4', rightLabel: '7' },
  ],
  [
    { left: 3, right: 7, answer: 'right', leftLabel: '3', rightLabel: '7' },
    { left: 10, right: 6, answer: 'left', leftLabel: '10', rightLabel: '6' },
    { left: 4, right: 4, answer: 'equal', leftLabel: '4', rightLabel: '4' },
    { left: 9, right: 2, answer: 'left', leftLabel: '9', rightLabel: '2' },
    { left: 1, right: 8, answer: 'right', leftLabel: '1', rightLabel: '8' },
  ],
  [
    { left: '2+1', right: 4, answer: 'right', leftLabel: '2+1', rightLabel: '4' },
    { left: '5-2', right: 3, answer: 'equal', leftLabel: '5-2', rightLabel: '3' },
    { left: '1+3', right: '2+2', answer: 'equal', leftLabel: '1+3', rightLabel: '2+2' },
    { left: '3+2', right: 4, answer: 'left', leftLabel: '3+2', rightLabel: '4' },
    { left: '4-1', right: 4, answer: 'right', leftLabel: '4-1', rightLabel: '4' },
  ],
  [
    { left: '3+1', right: 5, answer: 'right', leftLabel: '3+1', rightLabel: '5' },
    { left: '6-3', right: 2, answer: 'left', leftLabel: '6-3', rightLabel: '2' },
    { left: '2+2', right: '1+3', answer: 'equal', leftLabel: '2+2', rightLabel: '1+3' },
    { left: '5-1', right: 5, answer: 'right', leftLabel: '5-1', rightLabel: '5' },
    { left: '1+4', right: 3, answer: 'left', leftLabel: '1+4', rightLabel: '3' },
  ],
]

export const feedLevels: FeedQuestion[][] = [
  [
    { text: '1+1', answer: 2, animal: '🐰', food: '🥕' },
    { text: '2+1', answer: 3, animal: '🐰', food: '🥕' },
    { text: '1+3', answer: 4, animal: '🐰', food: '🥕' },
    { text: '2+2', answer: 4, animal: '🐰', food: '🥕' },
    { text: '1+4', answer: 5, animal: '🐰', food: '🥕' },
  ],
  [
    { text: '3-1', answer: 2, animal: '🐻', food: '🍯' },
    { text: '4-2', answer: 2, animal: '🐻', food: '🍯' },
    { text: '5-3', answer: 2, animal: '🐻', food: '🍯' },
    { text: '2-1', answer: 1, animal: '🐻', food: '🍯' },
    { text: '5-1', answer: 4, animal: '🐻', food: '🍯' },
  ],
  [
    { text: '3+4', answer: 7, animal: '🐱', food: '🐟' },
    { text: '5+2', answer: 7, animal: '🐱', food: '🐟' },
    { text: '6+3', answer: 9, animal: '🐱', food: '🐟' },
    { text: '4+4', answer: 8, animal: '🐱', food: '🐟' },
    { text: '7+2', answer: 9, animal: '🐱', food: '🐟' },
  ],
  [
    { text: '8-3', answer: 5, animal: '🐶', food: '🦴' },
    { text: '9-4', answer: 5, animal: '🐶', food: '🦴' },
    { text: '7-2', answer: 5, animal: '🐶', food: '🦴' },
    { text: '6-1', answer: 5, animal: '🐶', food: '🦴' },
    { text: '10-5', answer: 5, animal: '🐶', food: '🦴' },
  ],
  [
    { text: '2+3', answer: 5, animal: '🐼', food: '🎋' },
    { text: '6-2', answer: 4, animal: '🐼', food: '🎋' },
    { text: '4+5', answer: 9, animal: '🐼', food: '🎋' },
    { text: '9-3', answer: 6, animal: '🐼', food: '🎋' },
    { text: '1+8', answer: 9, animal: '🐼', food: '🎋' },
  ],
]
