# 运算律学习网站开发任务计划

- [x] 任务1：项目初始化与依赖迁移
    - 1.1：重写 package.json，移除Vue依赖，添加 react、react-dom、react-router-dom 及 @vitejs/plugin-react
    - 1.2：修改 vite.config.ts，使用 @vitejs/plugin-react 并配置 base: '/math-law-game/'
    - 1.3：修改 tsconfig.app.json，设置 jsx 为 "react-jsx"
    - 1.4：修改 index.html，更新 title 和 script src 为 /src/main.tsx
    - 1.5：删除所有 Vue 相关文件（src/main.ts、App.vue、router.ts、store.ts、components/HelloWorld.vue、views/*.vue、style.css）
    - 1.6：创建 src/main.tsx 作为 React 应用入口

- [x] 任务2：数据层与工具函数
    - 2.1：创建 src/data/laws.ts，定义五大运算律的知识数据（名称、公式、口诀、示例）
    - 2.2：创建 src/data/achievements.ts，定义成就徽章列表与解锁条件
    - 2.3：创建 src/utils/question.ts，实现五大运算律的题目生成引擎
    - 2.4：创建 src/utils/storage.ts，封装 localStorage 读写与降级处理

- [x] 任务3：全局状态管理与布局
    - 3.1：创建 src/context/GameContext.tsx，使用 useReducer 管理用户、积分、错题、成就、学习进度、排行榜状态
    - 3.2：创建 src/components/Layout/Layout.tsx 和 Layout.module.css，实现顶部导航与页面框架
    - 3.3：创建 src/index.css，定义全局样式、CSS变量、基础动画

- [x] 任务4：通用组件开发
    - 4.1：创建 LawCard 组件（运算律知识卡片，支持展开/收起）
    - 4.2：创建 QuestionPanel 组件（答题面板，含题目展示、输入框、提交反馈）
    - 4.3：创建 AchievementBadge 组件（成就徽章展示）
    - 4.4：创建 Confetti 组件（答对时的CSS庆祝动画）

- [x] 任务5：页面开发 - 首页与学习页
    - 5.1：创建 Home 页面，展示网站标题、功能入口卡片、累计积分概览
    - 5.2：创建 Learn 页面，展示五大运算律卡片列表，支持交互展开与进度标记

- [x] 任务6：页面开发 - 练习场与挑战赛
    - 6.1：创建 Practice 页面，支持定律类型选择、题目生成、答题反馈、连对奖励逻辑
    - 6.2：创建 Challenge 页面，实现60秒倒计时、逐题限时、星级评定、排行榜存储

- [x] 任务7：页面开发 - 个人中心与错题本
    - 7.1：创建 Profile 页面，展示积分统计、正确率、成就徽章墙
    - 7.2：创建 WrongBook 页面，展示最近20道错题，支持重做与删除

- [x] 任务8：路由集成与构建验证
    - 8.1：创建 App.tsx，使用 HashRouter 配置所有页面路由与全局布局
    - 8.2：重写 README.md，添加项目介绍与 GitHub Pages 部署说明
    - 8.3：运行 npm install 与 npm run build，验证构建无报错
