export type LawType = 'add-commute' | 'add-assoc' | 'mul-commute' | 'mul-assoc' | 'distribute'

export interface LawExample {
  text: string
  explain: string
}

export interface LawData {
  type: LawType
  name: string
  formula: string
  rhyme: string
  description: string
  examples: LawExample[]
  color: string
}

export const laws: LawData[] = [
  {
    type: 'add-commute',
    name: '加法交换律',
    formula: 'a + b = b + a',
    rhyme: '两个加数换位置，得数永远不会变。',
    description: '在加法里，交换两个加数的位置，和不变。',
    examples: [
      { text: '25 + 36 = 36 + 25', explain: '25加36和36加25，结果都是61。' },
      { text: '17 + 58 = 58 + 17', explain: '交换位置，和还是75。' },
    ],
    color: '#FF8C42',
  },
  {
    type: 'add-assoc',
    name: '加法结合律',
    formula: '(a + b) + c = a + (b + c)',
    rhyme: '连加运算别着急，能凑整的先凑齐。',
    description: '三个数相加，先把前两个数相加，或者先把后两个数相加，和不变。',
    examples: [
      { text: '27 + 35 + 65 = 27 + (35 + 65)', explain: '35和65凑成100，再加27得127，更快！' },
      { text: '44 + 56 + 38 = (44 + 56) + 38', explain: '44和56凑成100，再加38得138。' },
    ],
    color: '#4A90D9',
  },
  {
    type: 'mul-commute',
    name: '乘法交换律',
    formula: 'a × b = b × a',
    rhyme: '乘数位置换一换，积的大小不会变。',
    description: '在乘法里，交换两个乘数的位置，积不变。',
    examples: [
      { text: '4 × 25 = 25 × 4', explain: '4乘25和25乘4，结果都是100。' },
      { text: '8 × 125 = 125 × 8', explain: '交换位置，积还是1000。' },
    ],
    color: '#66BB6A',
  },
  {
    type: 'mul-assoc',
    name: '乘法结合律',
    formula: '(a × b) × c = a × (b × c)',
    rhyme: '连乘找朋友，凑整算得快。',
    description: '三个数相乘，先把前两个数相乘，或者先把后两个数相乘，积不变。',
    examples: [
      { text: '4 × 13 × 25 = (4 × 25) × 13', explain: '4和25凑成100，再乘13得1300。' },
      { text: '8 × 17 × 125 = (8 × 125) × 17', explain: '8和125凑成1000，再乘17得17000。' },
    ],
    color: '#AB47BC',
  },
  {
    type: 'distribute',
    name: '乘法分配律',
    formula: 'a × (b + c) = a × b + a × c',
    rhyme: '外面乘数进括号，分别相乘再相加。',
    description: '两个数的和与一个数相乘，可以先把它们分别与这个数相乘，再相加。',
    examples: [
      { text: '12 × 101 = 12 × (100 + 1) = 12×100 + 12×1', explain: '把101拆成100+1，分别相乘再相加。' },
      { text: '25 × (4 + 8) = 25×4 + 25×8', explain: '25分别乘4和8，再加起来。' },
    ],
    color: '#EF5350',
  },
]

export function getLawByType(type: LawType): LawData | undefined {
  return laws.find((l) => l.type === type)
}
