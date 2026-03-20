/**
 * 游戏主入口
 */

// 依赖 game.js 和 board.js 中定义的全局变量

// DOM 元素
const boardElement = document.getElementById('board');
const messageElement = document.getElementById('message');
const currentPlayerElement = document.getElementById('current-player');
const undoBtn = document.getElementById('undo-btn');
const restartBtn = document.getElementById('restart-btn');

// 游戏实例
const game = new Game();
const board = new GameBoard(boardElement, handleCellClick);

/**
 * 处理格子点击事件
 * @param {number} row - 行坐标
 * @param {number} col - 列坐标
 */
function handleCellClick(row, col) {
  const result = game.placeStone(row, col);

  if (result.success) {
    // 更新棋盘显示
    const currentPlayer = game.getCurrentPlayer() === BLACK ? WHITE : BLACK;
    const isLastMove = true;
    board.placeStone(row, col, currentPlayer, isLastMove);

    // 更新消息和玩家指示器
    updateMessage(result.message);
    updatePlayerIndicator();

    // 如果游戏结束，高亮获胜棋子
    if (result.winner) {
      board.highlightWin(result.winningStones);
      disableInteraction();
    }
  } else {
    // 显示错误消息
    updateMessage(result.message, true);
  }
}

/**
 * 更新消息显示
 * @param {string} message - 消息内容
 * @param {boolean} isError - 是否为错误消息
 */
function updateMessage(message, isError = false) {
  messageElement.textContent = message;
  messageElement.style.color = isError ? '#e74c3c' : '#f1c40f';

  // 错误消息 2 秒后恢复
  if (isError) {
    setTimeout(() => {
      if (messageElement.textContent === message) {
        messageElement.style.color = '#f1c40f';
      }
    }, 2000);
  }
}

/**
 * 更新当前玩家指示器
 */
function updatePlayerIndicator() {
  const currentPlayer = game.getCurrentPlayer();
  const stonePreview = currentPlayerElement.querySelector('.stone-preview');

  if (currentPlayer === BLACK) {
    stonePreview.className = 'stone-preview black';
    currentPlayerElement.childNodes[0].textContent = '当前玩家：黑棋 ';
  } else {
    stonePreview.className = 'stone-preview white';
    currentPlayerElement.childNodes[0].textContent = '当前玩家：白棋 ';
  }
}

/**
 * 处理悔棋
 */
function handleUndo() {
  const result = game.undo();

  if (result.success) {
    // 获取撤销的那一步
    const moveHistory = game.moveHistory;
    const lastMove = moveHistory.length > 0 ? moveHistory[moveHistory.length - 1] : null;

    // 清除棋盘并重新渲染所有棋子
    board.clear();

    // 重新放置所有历史棋子
    for (let i = 0; i < moveHistory.length; i++) {
      const move = moveHistory[i];
      const isLastMove = i === moveHistory.length - 1;
      board.placeStone(move.row, move.col, move.player, isLastMove);
    }

    // 更新显示
    updateMessage(result.message);
    updatePlayerIndicator();

    // 恢复交互（如果游戏已结束）
    enableInteraction();
  } else {
    updateMessage(result.message, true);
  }
}

/**
 * 处理重新开始
 */
function handleRestart() {
  game.start();
  board.clear();
  updateMessage('黑棋先行');
  updatePlayerIndicator();
  enableInteraction();
}

/**
 * 禁用交互
 */
function disableInteraction() {
  boardElement.style.pointerEvents = 'none';
  undoBtn.disabled = true;
}

/**
 * 启用交互
 */
function enableInteraction() {
  boardElement.style.pointerEvents = 'auto';
  undoBtn.disabled = false;
}

/**
 * 初始化游戏
 */
function init() {
  // 绑定按钮事件
  undoBtn.addEventListener('click', handleUndo);
  restartBtn.addEventListener('click', handleRestart);

  // 初始化显示
  updateMessage('黑棋先行');
  updatePlayerIndicator();
}

// 启动游戏
init();
