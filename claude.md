# Claude 使用说明

本项目是一个五子棋游戏 (wuziqi-game)。

## 项目结构

```
wuziqi-game/
├── index.html          # 主入口文件
├── css/
│   └── style.css       # 样式文件
├── js/
│   ├── main.js         # 主逻辑入口
│   ├── game.js         # 游戏核心逻辑
│   ├── board.js        # 棋盘渲染与管理
│   └── ai.js           # AI 对手逻辑（如有）
└── assets/
    └── images/         # 图片资源
```

## 代码规范

### 1. 命名规范

- **文件命名**: 使用小写字母，单词间用连字符分隔（kebab-case）
  - 正确: `game-logic.js`, `board-renderer.js`
  - 错误: `gameLogic.js`, `Game_Logic.js`

- **变量/函数命名**: 使用驼峰命名（camelCase）
  - 正确: `currentPlayer`, `checkWinner()`
  - 错误: `current_player`, `CheckWinner()`

- **类名**: 使用大驼峰命名（PascalCase）
  - 正确: `class GameBoard`, `class Player`
  - 错误: `class gameBoard`, `class player`

- **常量**: 使用全大写，下划线分隔
  - 正确: `const BOARD_SIZE = 15`
  - 错误: `const boardSize = 15`, `const BoardSize = 15`

### 2. 代码风格

- **缩进**: 使用 2 个空格
- **分号**: 语句末尾必须加分号
- **引号**: 字符串使用单引号
- **注释**: 复杂逻辑需添加中文注释说明

### 3. 游戏开发规范

- **棋盘状态**: 使用二维数组表示，0=空，1=黑棋，2=白棋
- **胜负判断**: 四个方向检查（横、竖、左斜、右斜）
- **坐标系统**: 使用 `{row, col}` 对象表示位置

### 4. 函数设计

- 函数职责单一，避免过长（不超过 50 行）
- 关键函数需添加 JSDoc 注释
- 示例:
```javascript
/**
 * 在指定位置落子
 * @param {number} row - 行坐标 (0-14)
 * @param {number} col - 列坐标 (0-14)
 * @param {number} player - 玩家 (1=黑, 2=白)
 * @returns {boolean} 是否落子成功
 */
function placeStone(row, col, player) {
  // 实现代码
}
```

### 5. DOM 操作

- 使用 `data-*` 属性存储棋盘坐标
- 事件委托优化点击处理
- 避免频繁重绘，使用 requestAnimationFrame

### 6. AI 开发（如需要）

- 使用 Minimax 算法或简单启发式评估
- AI 计算放入 Web Worker 避免阻塞主线程
- 提供难度等级选择（简单/中等/困难）

## 开发流程

1. 先实现核心游戏逻辑（落子、胜负判断）
2. 添加棋盘渲染和交互
3. 完善 UI 和动画效果
4. 可选：添加 AI 对手

## 注意事项

- 处理边界情况（重复落子、越界等）
- 提供悔棋功能
- 支持重新开始游戏
- 确保移动端适配
