export interface RecognizeQuestion {
  char: string
  pinyin: string
  group: string
  options: string[]
}

export interface DictationQuestion {
  word: string
  pinyin: string
  hint?: string
}

export interface FillBlankQuestion {
  text: string
  answer: string
  options: string[]
  category: '成语' | '古诗' | '课文'
}

export const recognizeLevels: RecognizeQuestion[][] = [
  [
    { char: '人', pinyin: 'rén', group: '人们', options: ['rén', 'rèn', 'réng', 'rěn'] },
    { char: '口', pinyin: 'kǒu', group: '口水', options: ['kǒu', 'kòu', 'kōu', 'gǒu'] },
    { char: '手', pinyin: 'shǒu', group: '小手', options: ['shǒu', 'shòu', 'sǒu', 'shōu'] },
    { char: '山', pinyin: 'shān', group: '大山', options: ['shān', 'shàn', 'sān', 'shāng'] },
    { char: '火', pinyin: 'huǒ', group: '大火', options: ['huǒ', 'huō', 'hǒu', 'huò'] },
  ],
  [
    { char: '水', pinyin: 'shuǐ', group: '河水', options: ['shuǐ', 'shuī', 'suǐ', 'shuì'] },
    { char: '木', pinyin: 'mù', group: '木头', options: ['mù', 'mò', 'mǔ', 'mō'] },
    { char: '日', pinyin: 'rì', group: '日月', options: ['rì', 'yuè', 'mù', 'kǒu'] },
    { char: '月', pinyin: 'yuè', group: '月亮', options: ['yuè', 'rì', 'mù', 'yùe'] },
    { char: '田', pinyin: 'tián', group: '田地', options: ['tián', 'tiǎn', 'diàn', 'tiān'] },
  ],
  [
    { char: '明', pinyin: 'míng', group: '明天', options: ['míng', 'mǐng', 'mìng', 'mīng'] },
    { char: '早', pinyin: 'zǎo', group: '早上', options: ['zǎo', 'zhǎo', 'zào', 'zāo'] },
    { char: '花', pinyin: 'huā', group: '花朵', options: ['huā', 'huá', 'huà', 'huǎ'] },
    { char: '草', pinyin: 'cǎo', group: '草地', options: ['cǎo', 'zǎo', 'chǎo', 'cào'] },
    { char: '树', pinyin: 'shù', group: '大树', options: ['shù', 'sù', 'shǔ', 'shū'] },
  ],
  [
    { char: '林', pinyin: 'lín', group: '树林', options: ['lín', 'líng', 'lǐn', 'lìn'] },
    { char: '森', pinyin: 'sēn', group: '森林', options: ['sēn', 'shēn', 'sēng', 'sěn'] },
    { char: '从', pinyin: 'cóng', group: '从来', options: ['cóng', 'cōng', 'zòng', 'cǒng'] },
    { char: '众', pinyin: 'zhòng', group: '众人', options: ['zhòng', 'zòng', 'chóng', 'zhǒng'] },
    { char: '休', pinyin: 'xiū', group: '休息', options: ['xiū', 'xiǔ', 'xiù', 'xīu'] },
  ],
  [
    { char: '萄', pinyin: 'táo', group: '葡萄', options: ['táo', 'tǎo', 'tiáo', 'yáo'] },
    { char: '狐', pinyin: 'hú', group: '狐狸', options: ['hú', 'hǔ', 'hū', 'gū'] },
    { char: '狸', pinyin: 'li', group: '狐狸', options: ['li', 'lí', 'lǐ', 'lì'] },
    { char: '尾', pinyin: 'wěi', group: '尾巴', options: ['wěi', 'wéi', 'wèi', 'wēi'] },
    { char: '巴', pinyin: 'ba', group: '尾巴', options: ['ba', 'bā', 'bá', 'bà'] },
  ],
]

export const dictationLevels: DictationQuestion[][] = [
  [
    { word: '葡萄', pinyin: 'pú táo' },
    { word: '松柏', pinyin: 'sōng bǎi' },
    { word: '熊猫', pinyin: 'xióng māo' },
    { word: '农事', pinyin: 'nóng shì' },
    { word: '词语', pinyin: 'cí yǔ' },
  ],
  [
    { word: '迎上去', pinyin: 'yíng shàng qù' },
    { word: '摇摇头', pinyin: 'yáo yáo tóu' },
    { word: '一年一度', pinyin: 'yì nián yí dù' },
    { word: '四面八方', pinyin: 'sì miàn bā fāng' },
    { word: '百花齐放', pinyin: 'bǎi huā qí fàng' },
  ],
  [
    { word: '金光闪闪', pinyin: 'jīn guāng shǎn shǎn' },
    { word: '名胜古迹', pinyin: 'míng shèng gǔ jì' },
    { word: '风景如画', pinyin: 'fēng jǐng rú huà' },
    { word: '五光十色', pinyin: 'wǔ guāng shí sè' },
    { word: '热情好客', pinyin: 'rè qíng hào kè' },
  ],
]

export const fillBlankLevels: FillBlankQuestion[][] = [
  [
    { text: '一___无余', answer: '览', options: ['览', '揽', '蓝', '栏'], category: '成语' },
    { text: '五___缤纷', answer: '彩', options: ['彩', '采', '菜', '踩'], category: '成语' },
    { text: '白日依山___', answer: '尽', options: ['尽', '近', '进', '劲'], category: '古诗' },
    { text: '___千里目', answer: '欲穷', options: ['欲穷', '与穷', '雨穷', '遇穷'], category: '古诗' },
    { text: '青蛙住在___里', answer: '池塘', options: ['池塘', '水池', '小河', '大海'], category: '课文' },
  ],
  [
    { text: '___危楼高百尺', answer: '夜宿', options: ['夜宿', '耶宿', '夜缩', '也宿'], category: '古诗' },
    { text: '手可摘___辰', answer: '星', options: ['星', '新', '心', '辛'], category: '古诗' },
    { text: '小蝌蚪找___', answer: '妈妈', options: ['妈妈', '爸爸', '姐姐', '爷爷'], category: '课文' },
    { text: '植物妈妈有___', answer: '办法', options: ['办法', '方法', '主意', '计策'], category: '课文' },
    { text: '只要___观察', answer: '仔细', options: ['仔细', '认真', '用心', '专心'], category: '课文' },
  ],
  [
    { text: '飞流直下三千___', answer: '尺', options: ['尺', '米', '丈', '寸'], category: '古诗' },
    { text: '疑是银河落九___', answer: '天', options: ['天', '川', '山', '河'], category: '古诗' },
    { text: '早起勤___', answer: '耕作', options: ['耕作', '工作', '劳动', '种地'], category: '课文' },
    { text: '归来戴___', answer: '月光', options: ['月光', '星星', '太阳', '灯笼'], category: '课文' },
    { text: '树高百___', answer: '尺', options: ['尺', '丈', '米', '寸'], category: '成语' },
  ],
]
