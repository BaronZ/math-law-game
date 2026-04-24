# 小学四年级运算律学习网站设计文档

## 需求背景
为小学四年级学生设计一个交互式运算律学习网站，涵盖加法交换律、结合律，乘法交换律、结合律、分配律。网站需色彩明快、交互友好，支持GitHub Pages静态部署，无后端依赖。

## 技术方案
- **框架**: React 19 + TypeScript
- **构建工具**: Vite（保留现有配置并适配React）
- **路由**: React Router DOM v7（HashRouter，兼容GitHub Pages）
- **样式**: CSS Modules + 全局CSS变量，保持单文件无额外UI库依赖
- **状态管理**: React Context + useReducer（本地状态，localStorage持久化）
- **部署**: GitHub Pages（静态构建，配置base路径）

## 核心功能模块

### 1. 知识学习模块（Learn）
- 五大运算律的图文讲解
- 每个定律配2-3个生活化示例
- 交互动画：点击卡片展开公式和口诀
- 进度记忆：记录学生浏览过哪些定律

### 2. 练习场模块（Practice）
- 分定律专项练习（可选定律类型）
- 混合随机练习
- 题目生成策略：
  - 加法交换律：a+b = b+a，数值范围10-100
  - 加法结合律：凑整优先，如 27+35+65
  - 乘法交换律：a×b = b×a，表内乘法扩展
  - 乘法结合律：凑整优先，如 4×13×25
  - 乘法分配律：a×(b+c) = a×b+a×c，如 12×101
- 即时反馈：答对庆祝动画，答错提示运算律口诀
- 连对奖励：连续答对3题获得积分加成

### 3. 挑战赛模块（Challenge）
- 限时60秒速算
- 每题限时8秒，超时自动判错
- 根据答对题数和用时计算星级（1-3星）
- 本地排行榜（最高5条记录）

### 4. 个人中心（Profile）
- 累计积分、答题总数、正确率统计
- 错题本：记录最近20道错题，支持重做
- 成就徽章：初出茅庐、连对达人、速算高手、运算律大师

## 数据持久化
- 使用localStorage存储：
  - `math_law_user`: 用户名、总积分、答题统计
  - `math_law_wrong`: 错题记录（最多20条）
  - `math_law_achievements`: 已获得徽章
  - `math_law_progress`: 学习进度
  - `math_law_leaderboard`: 挑战赛排行榜

## 项目结构与文件规划

### 需修改文件
| 文件 | 修改类型 | 说明 |
|---|---|---|
| `package.json` | 重写 | 移除Vue依赖，添加React、ReactDOM、React Router |
| `vite.config.ts` | 修改 | 替换Vue插件为@vitejs/plugin-react，配置base路径 |
| `tsconfig.app.json` | 修改 | 更新JSX配置为react-jsx |
| `index.html` | 修改 | 更新title为"运算律大冒险" |
| `README.md` | 重写 | 项目说明与部署指南 |

### 需删除文件
- `src/main.ts`
- `src/App.vue`
- `src/router.ts`
- `src/store.ts`
- `src/components/HelloWorld.vue`
- `src/views/*.vue`
- `src/style.css`

### 需新建文件
| 文件 | 说明 |
|---|---|
| `src/main.tsx` | React应用入口 |
| `src/App.tsx` | 根组件，含路由和全局布局 |
| `src/index.css` | 全局样式、CSS变量、动画 |
| `src/data/laws.ts` | 运算律知识数据（定律名称、公式、口诀、示例） |
| `src/data/achievements.ts` | 成就徽章定义 |
| `src/utils/question.ts` | 题目生成引擎（扩充五大定律） |
| `src/utils/storage.ts` | localStorage封装（替代原db.ts） |
| `src/context/GameContext.tsx` | 全局状态管理（替代原store.ts） |
| `src/components/Layout/Layout.tsx` | 页面布局（导航栏、背景） |
| `src/components/Layout/Layout.module.css` | 布局样式 |
| `src/components/LawCard/LawCard.tsx` | 运算律知识卡片 |
| `src/components/LawCard/LawCard.module.css` | 卡片样式 |
| `src/components/QuestionPanel/QuestionPanel.tsx` | 答题面板 |
| `src/components/QuestionPanel/QuestionPanel.module.css` | 面板样式 |
| `src/components/AchievementBadge/AchievementBadge.tsx` | 成就徽章展示 |
| `src/components/Confetti/Confetti.tsx` | 答对庆祝动画（CSS实现） |
| `src/pages/Home/Home.tsx` | 首页 |
| `src/pages/Home/Home.module.css` | 首页样式 |
| `src/pages/Learn/Learn.tsx` | 知识学习页 |
| `src/pages/Learn/Learn.module.css` | 学习页样式 |
| `src/pages/Practice/Practice.tsx` | 练习场 |
| `src/pages/Practice/Practice.module.css` | 练习场样式 |
| `src/pages/Challenge/Challenge.tsx` | 挑战赛 |
| `src/pages/Challenge/Challenge.module.css` | 挑战赛样式 |
| `src/pages/Profile/Profile.tsx` | 个人中心 |
| `src/pages/Profile/Profile.module.css` | 个人中心样式 |
| `src/pages/WrongBook/WrongBook.tsx` | 错题本 |
| `src/pages/WrongBook/WrongBook.module.css` | 错题本样式 |

## 详细实现要点

### 题目生成引擎
```typescript
// src/utils/question.ts
export type LawType = 'add-commute' | 'add-assoc' | 'mul-commute' | 'mul-assoc' | 'distribute';

export interface Question {
  id: string;
  type: LawType;
  text: string;      // 题目文本，如 "25 + 37 + 75"
  answer: number;
  hint: string;      // 提示，如 "25和75可以凑整哦"
  lawName: string;   // 对应定律名称
}
```

各类型生成策略：
- **加法交换律**：选取两数a,b，题目 a+b，提示强调交换顺序结果不变
- **加法结合律**：三数a,b,c，其中一对可凑整（个位互补），题目 a+b+c
- **乘法交换律**：表内乘法扩展，如 8×25，提示交换后更简便
- **乘法结合律**：三数相乘，其中一对可凑整（如4×25, 8×125），题目 a×b×c
- **乘法分配律**：a×(b+c) 或 a×b+a×c 形式，其中b+c为整十/整百数

### 状态管理设计
```typescript
interface GameState {
  user: { name: string; totalScore: number; totalQuestions: number; correctCount: number };
  wrongQuestions: WrongQuestion[];
  achievements: string[];
  learnProgress: Record Record<LawType, boolean>;
  leaderboard: LeaderboardEntry[];
}
```

Actions: `SET_USER`, `ADD_SCORE`, `RECORD_WRONG`, `MARK_LEARNED`, `UNLOCK_ACHIEVEMENT`, `ADD_LEADERBOARD`, `CLEAR_WRONG`

### 视觉设计规范
- **主色调**: 橙色 `#FF8C42`（活力）、蓝色 `#4A90D9`（理性）
- **背景色**: 浅黄 `#FFF8E7`（护眼纸张感）
- **成功色**: 绿色 `#66BB6A`
- **错误色**: 红色 `#EF5350`
- **字体**: 系统默认无衬线字体，标题加粗
- **圆角**: 大圆角16-24px，按钮友好
- **动画**: 卡片hover上浮、答对缩放脉冲、页面切换淡入

### 边界条件处理
- localStorage不可用：降级为内存存储，不报错
- 题目数值溢出：限制结果在10000以内，超出则重新生成
- 输入校验：只允许输入数字，空提交提示"请填写答案"
- 挑战赛页面关闭/刷新：正常结束并保存已有成绩

## 部署配置
- `vite.config.ts` 配置 `base: '/math-law-game/'`（适配GitHub Pages项目页）
- 构建输出目录为 `dist`
- GitHub Actions工作流（可选，用户手动配置）：推送main分支时自动部署到gh-pages

## 预期效果
学生打开网站后，可在"知识学习"中通过卡片交互理解五大运算律；在"练习场"中按定律类型或混合模式刷题巩固；在"挑战赛"中体验限时答题的紧张与乐趣；个人中心记录成长轨迹，错题本帮助针对性复习。整体风格活泼明快，适合小学四年级学生自主使用。
