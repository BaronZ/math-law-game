export interface PinyinQuestion {
  pinyin: string
  initial: string
  final: string
  initialOptions: string[]
  finalOptions: string[]
}

export interface RecognizeQuestion {
  char: string
  emoji: string
  options: string[]
}

export interface StrokeQuestion {
  char: string
  strokes: string[]
}

export const pinyinLevels: PinyinQuestion[][] = [
  [
    { pinyin: 'ba', initial: 'b', final: 'a', initialOptions: ['b', 'p', 'm'], finalOptions: ['a', 'o', 'e'] },
    { pinyin: 'ma', initial: 'm', final: 'a', initialOptions: ['m', 'f', 'd'], finalOptions: ['a', 'i', 'u'] },
    { pinyin: 'fa', initial: 'f', final: 'a', initialOptions: ['f', 'h', 'l'], finalOptions: ['a', 'o', 'e'] },
    { pinyin: 'he', initial: 'h', final: 'e', initialOptions: ['h', 'g', 'k'], finalOptions: ['e', 'a', 'i'] },
    { pinyin: 'mi', initial: 'm', final: 'i', initialOptions: ['m', 'n', 'l'], finalOptions: ['i', 'u', 'ü'] },
  ],
  [
    { pinyin: 'lu', initial: 'l', final: 'u', initialOptions: ['l', 'n', 'r'], finalOptions: ['u', 'o', 'a'] },
    { pinyin: 'nu', initial: 'n', final: 'u', initialOptions: ['n', 'l', 'm'], finalOptions: ['u', 'ü', 'i'] },
    { pinyin: 'gu', initial: 'g', final: 'u', initialOptions: ['g', 'k', 'h'], finalOptions: ['u', 'a', 'e'] },
    { pinyin: 'ku', initial: 'k', final: 'u', initialOptions: ['k', 'g', 'h'], finalOptions: ['u', 'o', 'e'] },
    { pinyin: 'hu', initial: 'h', final: 'u', initialOptions: ['h', 'f', 'k'], finalOptions: ['u', 'a', 'i'] },
  ],
  [
    { pinyin: 'ji', initial: 'j', final: 'i', initialOptions: ['j', 'q', 'x'], finalOptions: ['i', 'u', 'a'] },
    { pinyin: 'qi', initial: 'q', final: 'i', initialOptions: ['q', 'j', 'x'], finalOptions: ['i', 'u', 'ü'] },
    { pinyin: 'xi', initial: 'x', final: 'i', initialOptions: ['x', 'j', 'q'], finalOptions: ['i', 'a', 'u'] },
    { pinyin: 'ju', initial: 'j', final: 'u', initialOptions: ['j', 'q', 'x'], finalOptions: ['u', 'ü', 'i'] },
    { pinyin: 'qu', initial: 'q', final: 'u', initialOptions: ['q', 'j', 'x'], finalOptions: ['u', 'ü', 'i'] },
  ],
  [
    { pinyin: 'zhi', initial: 'zh', final: 'i', initialOptions: ['zh', 'ch', 'sh'], finalOptions: ['i', 'u', 'a'] },
    { pinyin: 'chi', initial: 'ch', final: 'i', initialOptions: ['ch', 'zh', 'sh'], finalOptions: ['i', 'u', 'e'] },
    { pinyin: 'shi', initial: 'sh', final: 'i', initialOptions: ['sh', 'zh', 'ch'], finalOptions: ['i', 'u', 'a'] },
    { pinyin: 'ri', initial: 'r', final: 'i', initialOptions: ['r', 'l', 'n'], finalOptions: ['i', 'u', 'e'] },
    { pinyin: 'zi', initial: 'z', final: 'i', initialOptions: ['z', 'c', 's'], finalOptions: ['i', 'u', 'a'] },
  ],
  [
    { pinyin: 'ci', initial: 'c', final: 'i', initialOptions: ['c', 'z', 's'], finalOptions: ['i', 'u', 'e'] },
    { pinyin: 'si', initial: 's', final: 'i', initialOptions: ['s', 'z', 'c'], finalOptions: ['i', 'u', 'a'] },
    { pinyin: 'yi', initial: 'y', final: 'i', initialOptions: ['y', 'w', 'r'], finalOptions: ['i', 'u', 'a'] },
    { pinyin: 'wu', initial: 'w', final: 'u', initialOptions: ['w', 'y', 'r'], finalOptions: ['u', 'i', 'a'] },
    { pinyin: 'yu', initial: 'y', final: 'u', initialOptions: ['y', 'w', 'r'], finalOptions: ['u', 'i', 'ü'] },
  ],
]

export const recognizeLevels: RecognizeQuestion[][] = [
  [
    { char: '天', emoji: '☁️', options: ['☁️', '🌍', '👤'] },
    { char: '地', emoji: '🌍', options: ['☁️', '🌍', '👤'] },
    { char: '人', emoji: '👤', options: ['☁️', '🌍', '👤'] },
    { char: '你', emoji: '🧒', options: ['🧒', '👤', '👩'] },
    { char: '我', emoji: '🙋', options: ['🙋', '🧒', '👤'] },
  ],
  [
    { char: '口', emoji: '👄', options: ['👄', '👂', '👁️'] },
    { char: '耳', emoji: '👂', options: ['👄', '👂', '👁️'] },
    { char: '目', emoji: '👁️', options: ['👄', '👂', '👁️'] },
    { char: '手', emoji: '🖐️', options: ['🖐️', '👂', '👁️'] },
    { char: '足', emoji: '🦶', options: ['🦶', '🖐️', '👄'] },
  ],
  [
    { char: '日', emoji: '🌞', options: ['🌞', '🌙', '🔥'] },
    { char: '月', emoji: '🌙', options: ['🌞', '🌙', '🔥'] },
    { char: '水', emoji: '💧', options: ['💧', '🔥', '🌞'] },
    { char: '火', emoji: '🔥', options: ['🔥', '💧', '🌞'] },
    { char: '山', emoji: '⛰️', options: ['⛰️', '💧', '🔥'] },
  ],
  [
    { char: '花', emoji: '🌸', options: ['🌸', '🐦', '🐛'] },
    { char: '鸟', emoji: '🐦', options: ['🌸', '🐦', '🐛'] },
    { char: '虫', emoji: '🐛', options: ['🌸', '🐦', '🐛'] },
    { char: '云', emoji: '☁️', options: ['☁️', '🌧️', '🌸'] },
    { char: '雨', emoji: '🌧️', options: ['🌧️', '☁️', '💧'] },
  ],
  [
    { char: '一', emoji: '1️⃣', options: ['1️⃣', '2️⃣', '3️⃣'] },
    { char: '二', emoji: '2️⃣', options: ['2️⃣', '1️⃣', '3️⃣'] },
    { char: '三', emoji: '3️⃣', options: ['3️⃣', '2️⃣', '1️⃣'] },
    { char: '爸', emoji: '👨', options: ['👨', '👩', '🧒'] },
    { char: '妈', emoji: '👩', options: ['👩', '👨', '🧒'] },
  ],
]

export const strokeLevels: StrokeQuestion[][] = [
  [
    { char: '一', strokes: ['一'] },
    { char: '二', strokes: ['一', '一'] },
    { char: '三', strokes: ['一', '一', '一'] },
    { char: '十', strokes: ['一', '丨'] },
  ],
  [
    { char: '口', strokes: ['丨', '𠃍', '一'] },
    { char: '日', strokes: ['丨', '𠃍', '一', '一'] },
    { char: '田', strokes: ['丨', '𠃍', '一', '丨', '一'] },
    { char: '目', strokes: ['丨', '𠃍', '一', '一', '一'] },
  ],
  [
    { char: '上', strokes: ['丨', '一', '一'] },
    { char: '下', strokes: ['一', '丨', '丶'] },
    { char: '大', strokes: ['一', '丿', '㇏'] },
    { char: '土', strokes: ['一', '丨', '一'] },
  ],
  [
    { char: '人', strokes: ['丿', '㇏'] },
    { char: '天', strokes: ['一', '一', '丿', '㇏'] },
    { char: '火', strokes: ['丶', '丿', '丿', '㇏'] },
    { char: '木', strokes: ['一', '丨', '丿', '㇏'] },
  ],
]
