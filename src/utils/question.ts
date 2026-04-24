export type LawType = 'add-commute' | 'add-assoc' | 'mul-commute' | 'mul-assoc' | 'distribute'

export interface Question {
  id: string
  type: LawType
  text: string
  answer: number
  hint: string
  lawName: string
}

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

function clampSafe(a: number, b: number): boolean {
  return a * b <= 10000
}

export function genAddCommuteQuestion(): Question {
  const a = rand(10, 99)
  const b = rand(10, 99)
  return {
    id: uid(),
    type: 'add-commute',
    text: `${a} + ${b}`,
    answer: a + b,
    hint: '交换两个加数的位置，和不变哦。',
    lawName: '加法交换律',
  }
}

export function genAddAssocQuestion(): Question {
  const pairs = [
    [rand(11, 49), rand(51, 89)],
    [rand(12, 48), rand(52, 88)],
    [rand(13, 47), rand(53, 87)],
  ]
  const [b, c] = pairs[rand(0, pairs.length - 1)]
  const a = rand(10, 90)
  return {
    id: uid(),
    type: 'add-assoc',
    text: `${a} + ${b} + ${c}`,
    answer: a + b + c,
    hint: `观察${b}和${c}，它们能凑成整十数哦。`,
    lawName: '加法结合律',
  }
}

export function genMulCommuteQuestion(): Question {
  const pool = [
    [4, 25],
    [8, 125],
    [2, 50],
    [5, 20],
    [25, 8],
    [125, 4],
  ]
  const [a, b] = pool[rand(0, pool.length - 1)]
  return {
    id: uid(),
    type: 'mul-commute',
    text: `${a} × ${b}`,
    answer: a * b,
    hint: '记住这些乘法好朋友：4×25=100，8×125=1000。',
    lawName: '乘法交换律',
  }
}

export function genMulAssocQuestion(): Question {
  const friendPairs = [
    [4, 25],
    [8, 125],
    [2, 50],
    [5, 20],
  ]
  const [a, c] = friendPairs[rand(0, friendPairs.length - 1)]
  let b = rand(2, 20)
  let maxTry = 20
  while (!clampSafe(a * c, b) && maxTry-- > 0) {
    b = rand(2, 20)
  }
  return {
    id: uid(),
    type: 'mul-assoc',
    text: `${a} × ${b} × ${c}`,
    answer: a * b * c,
    hint: `先把${a}和${c}相乘，凑个整再算。`,
    lawName: '乘法结合律',
  }
}

export function genDistributeQuestion(): Question {
  const a = rand(2, 25)
  const whole = rand(2, 9) * 10 + rand(0, 9)
  const b = rand(1, whole - 1)
  const c = whole - b
  return {
    id: uid(),
    type: 'distribute',
    text: `${a} × ${b + c}`,
    answer: a * (b + c),
    hint: `把${b + c}拆成${b}+${c}，分别相乘再相加。`,
    lawName: '乘法分配律',
  }
}

const generators: Record<LawType, () => Question> = {
  'add-commute': genAddCommuteQuestion,
  'add-assoc': genAddAssocQuestion,
  'mul-commute': genMulCommuteQuestion,
  'mul-assoc': genMulAssocQuestion,
  'distribute': genDistributeQuestion,
}

export function genQuestion(types?: LawType[]): Question {
  const pool = types && types.length > 0 ? types : (Object.keys(generators) as LawType[])
  const type = pool[rand(0, pool.length - 1)]
  return generators[type]()
}

export function genQuestions(count: number, types?: LawType[]): Question[] {
  const list: Question[] = []
  for (let i = 0; i < count; i++) {
    list.push(genQuestion(types))
  }
  return list
}
