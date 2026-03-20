# 五子棋游戏

一个简易的 HTML 五子棋游戏，支持双人对战。

## 在线游玩

直接在浏览器中打开 `index.html` 即可开始游戏。

## 功能特性

- **15×15 标准棋盘**：经典五子棋规格
- **双人对战**：黑白双方轮流落子
- **胜负判定**：自动检测横、竖、斜四方向五连
- **悔棋功能**：可撤销上一步操作
- **重新开始**：一键重置游戏
- **响应式设计**：支持桌面端和移动端

## 项目结构

```
wuziqi-game/
├── index.html          # 主页面
├── css/
│   └── style.css       # 样式文件
├── js/
│   ├── game.js         # 游戏核心逻辑
│   ├── board.js        # 棋盘渲染
│   └── main.js         # 主入口
├── claude.md           # 开发规范
└── README.md           # 项目说明
```

## 技术栈

- HTML5
- CSS3 (Grid 布局、动画)
- 原生 JavaScript (ES6+)

## 游戏规则

1. 黑棋先行，双方轮流在棋盘交叉点落子
2. 先在横、竖或斜向形成连续五子者获胜
3. 支持悔棋功能，可撤销任意步数

## 本地运行

```bash
git clone https://github.com/holiday-ho/wuziqi-game.git
cd wuziqi-game
# 用浏览器打开 index.html
```

## 版本历史

- **v1.0** - 初始版本，实现基础对战功能

## License

MIT
