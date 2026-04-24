# 运算律大冒险

一个专为小学二年级和四年级学生设计的数学与语文学习网站，基于 React + TypeScript + Vite 构建，可部署在 GitHub Pages 上，无需后端服务。

## 访问地址

**在线访问**: [https://baronz.github.io/math-law-game](https://baronz.github.io/math-law-game)

**GitHub 仓库**: [https://github.com/BaronZ/math-law-game](https://github.com/BaronZ/math-law-game)

## 功能特色

### 二年级学习专区
- **语文模块**：汉字拼音乐园、看图猜成语、诗词填空等互动游戏
- **数学模块**：找规律填数、速算练习、图形识别等趣味数学
- **气泡游戏**：慢速气泡点击游戏，适合低年级学生操作

### 四年级运算律
- **知识学习**：五大运算律（加法交换律/结合律、乘法交换律/结合律、分配律）的图文讲解与口诀记忆
- **练习场**：支持分类型专项练习与混合随机练习，连对奖励机制
- **挑战赛**：60秒限时速算，星级评定与本地排行榜
- **错题本**：自动记录错题，支持重做与移除
- **成就徽章**：解锁条件驱动的徽章系统，激励持续学习

## 技术栈

- React 19 + TypeScript
- React Router DOM（HashRouter，兼容 GitHub Pages）
- Vite 构建工具
- CSS Modules + CSS 变量
- localStorage 数据持久化

## 本地开发

```bash
npm install
npm run dev
```

## 构建与部署

```bash
npm run build
```

构建产物输出至 `dist` 目录，可直接部署到 GitHub Pages。

## 项目配置

已在 `vite.config.ts` 中配置 `base: '/math-law-game/'`，如需部署到其他路径请修改该值。