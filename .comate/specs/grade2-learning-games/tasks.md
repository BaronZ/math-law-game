# 二年级知识乐园开发任务计划

- [x] 任务1：首页重构与四年级路由迁移
    - 1.1：创建项目选择首页（ProjectSelect），包含四年级/二年级两个入口卡片
    - 1.2：将现有四年级页面迁移到 pages/Grade4/ 目录，路由前缀改为 /grade4
    - 1.3：更新 App.tsx 路由配置，/grade4/* 嵌套四年级路由，/grade2/* 嵌套二年级路由
    - 1.4：更新 Layout.tsx，根据路径动态切换 Logo 与导航项

- [x] 任务2：二年级数据层与状态管理
    - 2.1：创建 src/data/grade2/chinese.ts，定义认字/听写/填空题库与关卡数据
    - 2.2：创建 src/data/grade2/math.ts，定义乘法/加减法/图形题库与关卡数据

- [x] 任务3：通用动画组件与工具
    - 3.1：创建 CSS 游动动画小鱼（Grade2Math.module.css）
    - 3.2：创建 CSS 上升/爆破动画泡泡（Grade2Math.module.css）
    - 3.3：创建 speechSynthesis 封装（Dictation.tsx 内联）

- [x] 任务4：二年级语文游戏
    - 4.1：创建 Grade2Chinese/Recognize.tsx 认字游戏，4选1答题+关卡进度
    - 4.2：创建 Grade2Chinese/Dictation.tsx 听写游戏，语音播放+输入验证+可重播3次
    - 4.3：创建 Grade2Chinese/FillBlank.tsx 填空游戏，候选字点击填入+整句高亮

- [x] 任务5：二年级数学游戏
    - 5.1：创建 Grade2Math/Fishing.tsx 乘法捕鱼，小鱼算式+4个答案泡泡+吃泡泡动画
    - 5.2：创建 Grade2Math/Bubbles.tsx 加减法泡泡爆破，上升泡泡+点击爆破
    - 5.3：创建 Grade2Math/Shapes.tsx 图形配对，名称与图形卡片配对

- [x] 任务6：二年级首页与导航
    - 6.1：创建 Grade2Home/Grade2Home.tsx 二年级欢迎页，语文/数学入口+总进度
    - 6.2：创建 Grade2Profile 页面，展示二年级各科积分与成就

- [x] 任务7：路由集成与构建验证
    - 7.1：最终确认 App.tsx 所有路由正确
    - 7.2：运行 npm run build，修复所有编译错误
    - 7.3：git add -A && git commit && git push 部署
