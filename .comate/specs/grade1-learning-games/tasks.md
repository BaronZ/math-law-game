# 一年级上册知识乐园开发任务计划

- [ ] 任务1：首页与路由改造
    - 1.1：修改 ProjectSelect.tsx，增加一年级入口卡片（粉色主题）
    - 1.2：修改 Layout.tsx，支持一年级导航与Logo切换
    - 1.3：修改 App.tsx，增加 /grade1/* 路由配置

- [ ] 任务2：一年级数据层
    - 2.1：创建 src/data/grade1/chinese.ts，定义拼音/识字/笔画题库
    - 2.2：创建 src/data/grade1/math.ts，定义数字线/比大小/加减法题库

- [ ] 任务3：一年级语文游戏
    - 3.1：创建 Grade1Chinese/Pinyin.tsx 拼音小火车，声母+韵母组合
    - 3.2：创建 Grade1Chinese/Recognize.tsx 识字大冒险，汉字配emoji
    - 3.3：创建 Grade1Chinese/Strokes.tsx 笔画小侦探，按顺序点笔画

- [ ] 任务4：一年级数学游戏
    - 4.1：创建 Grade1Math/NumberLine.tsx 数字宝宝排队，填空弹跳动画
    - 4.2：创建 Grade1Math/Compare.tsx 比大小摘苹果，点击大数字掉落
    - 4.3：创建 Grade1Math/Feed.tsx 加减法喂小动物，食物飞入动画

- [ ] 任务5：一年级首页、导航与成就
    - 5.1：创建 Grade1Home/Grade1Home.tsx 一年级欢迎页
    - 5.2：创建 Grade1Chinese/Grade1Chinese.tsx 语文乐园入口
    - 5.3：创建 Grade1Math/Grade1Math.tsx 数学乐园入口
    - 5.4：创建 Grade1Profile/Grade1Profile.tsx 我的星星成就页

- [ ] 任务6：构建验证与部署
    - 6.1：npm run build 验证编译通过
    - 6.2：git add -A && git commit && git push 部署
