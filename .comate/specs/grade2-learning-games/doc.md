# 二年级知识乐园功能设计文档

## 需求背景
在现有"四年级运算律大冒险"基础上，新增面向小学二年级学生的语文+数学互动学习模块。首页改为项目选择页，学生可在"四年级运算律"与"二年级知识乐园"之间切换。二年级内容要求从易到难、动画丰富、极易上手。

## 技术方案
- **框架**: React 19 + TypeScript + Vite（保持现有技术栈）
- **路由**: React Router DOM 嵌套路由，`/grade4/*` 与 `/grade2/*` 分别承载两个年级的内容
- **语音**: Web Speech API（`speechSynthesis`）实现语文听写朗读，无需后端
- **动画**: CSS keyframes + transition 实现纯前端动画（鱼游动、泡泡上升、图形翻转）
- **状态**: 扩展现有 GameContext 与 storage.ts，增加 `grade2` 独立数据命名空间
- **风格**: 二年级采用更卡通、更大按钮、更明亮配色的视觉风格

## 核心功能模块

### 一、首页重构（项目选择页）
- 页面路径保持 `/`，作为两个学习项目的入口
- 两个大卡片纵向排列：
  - **四年级运算律大冒险**：蓝色主题，描述"简便计算·五大运算律"
  - **二年级知识乐园**：橙色主题，描述"语文认字·数学动画·快乐学习"
- 点击卡片进入对应年级的子首页
- 页面带有 fadeIn 入场动画

### 二、二年级语文游戏模块
基于人教版二年级上/下册语文知识点，包含三个游戏：

#### 2.1 认字小达人（路径：`/grade2/chinese/recognize`）
- **玩法**：屏幕中央展示一个汉字（如"葡"），下方出现 4 个选项（拼音或组词），选择正确答案
- **题库**：人教版二年级上册生字表约 60 个常用字，每个字配拼音和组词
- **难度递进**：
  - 第 1-3 关：简单独体字（人、口、手、山）
  - 第 4-6 关：常见合体字（明、早、花、草）
  - 第 7-10 关：较复杂字（葡萄、狐狸、尾巴）
- **交互**：选对显示绿色勾+读音播放，选错显示红色叉+正确拼音高亮
- **进度**：每关 5 题，全对解锁下一关

#### 2.2 听写小能手（路径：`/grade2/chinese/dictation`）
- **玩法**：点击"播放"按钮，浏览器语音合成朗读一个词语（如"葡萄"），学生在输入框写出听到的汉字
- **技术**：使用 `window.speechSynthesis.speak()`，中文语音
- **题库**：二年级常用词语（葡萄、狐狸、松柏、农事、词语、熊猫等）
- **难度递进**：
  - 第 1-3 关：两字词语（葡萄、松柏、熊猫）
  - 第 4-6 关：三字/四字词语（迎上去、摇摇头、一年一度）
  - 第 7-10 关：短句填空（我在___上写字）
- **交互**：支持重复播放 3 次，输入后提交比对
- **友好设计**：输入框带拼音提示开关（可选显示首字母拼音）

#### 2.3 填空小天才（路径：`/grade2/chinese/fillblank`）
- **玩法**：展示一句带空缺的词语/古诗/课文句子，下方给出 3-4 个候选字，点击填入空缺
- **题库**：
  - 成语填空（一___无余、五___缤纷）
  - 古诗名句（白日依山___、___千里目）
  - 课文原句（青蛙住在___里、小蝌蚪___妈妈）
- **难度递进**：单字空缺 → 双字空缺 → 整句排序
- **交互**：填空正确后整句高亮显示，配星星奖励动画

### 三、二年级数学游戏模块
以动画互动、趣味为主，包含三个游戏：

#### 3.1 乘法捕鱼达人（路径：`/grade2/math/fishing`）
- **玩法**：海底背景，一条小鱼身上显示乘法算式（如 3×4=），水面上漂着 4 个泡泡，每个泡泡写一个答案。点击正确泡泡，小鱼张嘴"吃掉"泡泡，播放水花动画
- **题库**：表内乘法（1-9 乘法口诀）
- **难度递进**：
  - 第 1-2 关：2、5 的乘法（最简单）
  - 第 3-5 关：3、4 的乘法
  - 第 6-8 关：6、7、8 的乘法
  - 第 9-10 关：混合乘法 + 带 0/1 的乘法
- **动画**：
  - 小鱼左右缓慢游动（CSS translateX 循环）
  - 泡泡上下漂浮（CSS translateY 循环）
  - 答对时泡泡缩放消失，小鱼嘴巴张开（scale 变化）
  - 答错时泡泡抖动（shake 动画）

#### 3.2 加减法泡泡爆破（路径：`/grade2/math/bubbles`）
- **玩法**：屏幕底部不断有彩色泡泡上升，每个泡泡里有一个加减法算式。点击正确答案的泡泡，泡泡爆破（消失+粒子效果）。错误泡泡被点击时泡泡变红并下落
- **题库**：100 以内加减法，凑十法优先
- **难度递进**：
  - 第 1-2 关：20 以内不进位加法
  - 第 3-4 关：20 以内退位减法
  - 第 5-7 关：100 以内加减法
  - 第 8-10 关：连加连减混合
- **动画**：
  - 泡泡从底部以不同速度上升
  - 正确点击：泡泡缩放爆破，数字碎片四散
  - 错误点击：泡泡变红 shake 后加速下落
  - 连续答对 3 题触发"泡泡雨"奖励（屏幕落下多个金色泡泡）

#### 3.3 图形配对大师（路径：`/grade2/math/shapes`）
- **玩法**：左侧展示图形名称（三角形、长方形、正方形、圆形、平行四边形），右侧展示多个图形卡片。点击名称再点击对应图形完成配对。全部配对成功过关
- **题库**：二年级数学认识图形知识点
- **难度递进**：
  - 第 1 关：基础 3 种图形（圆、三角、正方形）
  - 第 2-3 关：增加长方形、平行四边形
  - 第 4-5 关：增加立体图形认知（长方体、圆柱、球）只看平面图
  - 第 6-10 关：限时模式，图形数量增加
- **动画**：
  - 配对成功：两个卡片翻转（rotateY 180deg）显示金色勾
  - 配对错误：卡片 shake 后翻转回原样
  - 全部配对： confetti 庆祝

### 四、二年级首页与导航
- **路径**：`/grade2`
- **内容**：二年级知识乐园欢迎页，展示语文/数学两个大入口，以及关卡总进度
- **导航**：二年级内部有独立导航（语文乐园、数学乐园、我的成就），共用 Layout 但切换年级后 Logo 与导航项变化

### 五、数据存储扩展
扩展 `storage.ts` 中 GameDB 结构，增加 `grade2` 命名空间：

```typescript
interface Grade2Progress {
  chinese: {
    recognizeLevel: number // 认字游戏解锁到第几关
    dictationLevel: number
    fillblankLevel: number
    totalScore: number
  }
  math: {
    fishingLevel: number
    bubblesLevel: number
    shapesLevel: number
    totalScore: number
  }
}
```

所有二年级数据使用独立 localStorage key `math_law_game_grade2`，避免与四年级数据混淆。

## 项目结构与文件规划

### 需修改文件
| 文件 | 修改类型 | 说明 |
|---|---|---|
| `src/App.tsx` | 重写 | 增加 `/grade4/*` 与 `/grade2/*` 嵌套路由 |
| `src/components/Layout/Layout.tsx` | 重写 | 根据当前路径前缀动态切换导航与 Logo |
| `src/pages/Home/Home.tsx` | 重写 | 改为项目选择页 |
| `src/utils/storage.ts` | 修改 | 增加 Grade2Progress 存储接口 |

### 需新建文件（二年级模块）
| 文件 | 说明 |
|---|---|
| `src/context/Grade2Context.tsx` | 二年级独立状态管理 |
| `src/data/grade2/chinese.ts` | 语文题库（认字、听写、填空数据） |
| `src/data/grade2/math.ts` | 数学题库（乘法、加减法、图形数据） |
| `src/components/Grade2Nav/Grade2Nav.tsx` | 二年级内部子导航 |
| `src/pages/Grade2Home/Grade2Home.tsx` | 二年级欢迎首页 |
| `src/pages/Grade2Chinese/Recognize.tsx` | 认字游戏 |
| `src/pages/Grade2Chinese/Dictation.tsx` | 听写游戏 |
| `src/pages/Grade2Chinese/FillBlank.tsx` | 填空游戏 |
| `src/pages/Grade2Math/Fishing.tsx` | 乘法捕鱼游戏 |
| `src/pages/Grade2Math/Bubbles.tsx` | 加减法泡泡游戏 |
| `src/pages/Grade2Math/Shapes.tsx` | 图形配对游戏 |
| `src/components/Fish/Fish.tsx` | 小鱼动画组件 |
| `src/components/Bubble/Bubble.tsx` | 泡泡动画组件 |
| `src/components/ShapeCard/ShapeCard.tsx` | 图形卡片翻转组件 |
| `src/components/LevelBadge/LevelBadge.tsx` | 关卡徽章展示 |

### 四年级文件迁移
将现有 `src/pages/*` 四年级页面整体迁移到 `src/pages/Grade4/*`，路由前缀改为 `/grade4`。

## 详细实现要点

### 路由设计
```
/                    → 项目选择首页（ProjectSelect）
/grade4              → 四年级首页（原 Home 迁移）
/grade4/learn        → 知识学习
/grade4/practice     → 练习场
/grade4/challenge    → 挑战赛
/grade4/profile      → 个人中心
/grade4/wrong-book   → 错题本
/grade2              → 二年级首页
/grade2/chinese/recognize  → 认字游戏
/grade2/chinese/dictation  → 听写游戏
/grade2/chinese/fillblank  → 填空游戏
/grade2/math/fishing       → 乘法捕鱼
/grade2/math/bubbles       → 加减法泡泡
/grade2/math/shapes        → 图形配对
```

### Web Speech API 使用
```typescript
function speak(text: string) {
  const utter = new SpeechSynthesisUtterance(text)
  utter.lang = 'zh-CN'
  utter.rate = 0.9
  window.speechSynthesis.speak(utter)
}
```

### 动画实现（纯 CSS）
- 小鱼游动：`@keyframes swim { 0%,100%{transform:translateX(0)} 50%{transform:translateX(20px)} }`
- 泡泡上升：`@keyframes rise { from{transform:translateY(100%)} to{transform:translateY(-20%)} }`
- 卡片翻转：`transform: rotateY(180deg); transition: transform 0.4s;`
- 爆破粒子：多个小圆点向四周扩散的 CSS animation

### 关卡数据格式
```typescript
interface Level {
  id: number
  name: string
  questions: Question[]
  unlockScore: number
}
```

## 边界条件与异常处理
- **语音不可用**：浏览器不支持 speechSynthesis 时，听写游戏显示文字提示"请家长帮忙读题"并允许手动查看答案
- **localStorage 满**：二年级数据使用独立 key，降级为内存存储
- **关卡回溯**：已解锁关卡可重复挑战，但积分只加首次通关奖励
- **移动端适配**：泡泡和卡片尺寸针对触摸优化，按钮最小 44px

## 视觉设计规范（二年级）
- **主色调**: 天空蓝 `#4FC3F7`、阳光黄 `#FFD54F`、草地绿 `#81C784`
- **背景**: 浅蓝渐变 `#E1F5FE` → `#FFF3E0`
- **字体**: 更大字号，标题 2rem 起，按钮 1.2rem
- **圆角**: 更大圆角 20-28px，更友好
- **图标**: 使用 emoji 代替 SVG（🐟、🫧、⭐、📖），减少依赖

## 预期效果
学生打开网站后，首页选择"二年级知识乐园"，进入后选择语文或数学。语文游戏中通过认字、听写、填空逐步巩固生字词；数学游戏中通过捕鱼、泡泡、配对等动画游戏掌握乘法和加减法。所有游戏采用关卡制，从易到难，答对有星星奖励和动画庆祝，极大提升低年级学生的学习兴趣。
