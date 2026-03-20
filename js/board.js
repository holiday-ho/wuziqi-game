/**
 * 棋盘渲染与管理
 */

// 依赖 game.js 中定义的全局变量

/**
 * 游戏棋盘类
 */
class GameBoard {
  /**
   * @param {HTMLElement} container - 棋盘容器元素
   * @param {Function} onCellClick - 格子点击回调函数(row, col)
   */
  constructor(container, onCellClick) {
    this.container = container;
    this.onCellClick = onCellClick;
    this.cells = [];
    this.lastMoveElement = null;
    this.init();
  }

  /**
   * 初始化棋盘
   */
  init() {
    this.container.innerHTML = '';
    this.cells = [];

    // 创建棋盘格子
    for (let row = 0; row < BOARD_SIZE; row++) {
      this.cells[row] = [];
      for (let col = 0; col < BOARD_SIZE; col++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.dataset.row = row;
        cell.dataset.col = col;
        cell.addEventListener('click', () => this.handleClick(row, col));
        this.container.appendChild(cell);
        this.cells[row][col] = cell;
      }
    }

    // 添加星位标记
    this.addStarPoints();
  }

  /**
   * 添加星位标记（天元和四角星）
   */
  addStarPoints() {
    const starPositions = [
      [3, 3], [3, 7], [3, 11],
      [7, 3], [7, 7], [7, 11],
      [11, 3], [11, 7], [11, 11]
    ];

    const cellSize = this.container.offsetWidth / BOARD_SIZE;

    for (const [row, col] of starPositions) {
      const star = document.createElement('div');
      star.className = 'star-point';
      star.style.left = `${col * cellSize + cellSize / 2 - 3}px`;
      star.style.top = `${row * cellSize + cellSize / 2 - 3}px`;
      this.container.appendChild(star);
    }
  }

  /**
   * 处理格子点击
   * @param {number} row - 行坐标
   * @param {number} col - 列坐标
   */
  handleClick(row, col) {
    if (this.onCellClick) {
      this.onCellClick(row, col);
    }
  }

  /**
   * 在指定位置放置棋子
   * @param {number} row - 行坐标
   * @param {number} col - 列坐标
   * @param {number} player - 玩家 (1=黑, 2=白)
   * @param {boolean} isLastMove - 是否为最新落子
   */
  placeStone(row, col, player, isLastMove = false) {
    const cell = this.cells[row][col];

    // 移除已有的棋子
    const existingStone = cell.querySelector('.stone');
    if (existingStone) {
      existingStone.remove();
    }

    // 创建新棋子
    const stone = document.createElement('div');
    stone.className = `stone ${player === BLACK ? 'black' : 'white'}`;

    if (isLastMove) {
      stone.classList.add('last-move');
      // 移除之前最新落子的标记
      if (this.lastMoveElement && this.lastMoveElement !== stone) {
        this.lastMoveElement.classList.remove('last-move');
      }
      this.lastMoveElement = stone;
    }

    cell.appendChild(stone);
  }

  /**
   * 移除指定位置的棋子
   * @param {number} row - 行坐标
   * @param {number} col - 列坐标
   */
  removeStone(row, col) {
    const cell = this.cells[row][col];
    const stone = cell.querySelector('.stone');
    if (stone) {
      stone.remove();
    }

    // 如果是最后落子，清除引用
    if (this.lastMoveElement && this.lastMoveElement.parentElement === cell) {
      this.lastMoveElement = null;
    }
  }

  /**
   * 高亮获胜棋子
   * @param {Array} stones - 获胜棋子位置数组 [{row, col}, ...]
   */
  highlightWin(stones) {
    for (const { row, col } of stones) {
      const cell = this.cells[row][col];
      const stone = cell.querySelector('.stone');
      if (stone) {
        stone.classList.add('win');
      }
    }
  }

  /**
   * 移除获胜高亮
   */
  clearWinHighlight() {
    const winStones = this.container.querySelectorAll('.stone.win');
    winStones.forEach(stone => stone.classList.remove('win'));
  }

  /**
   * 清除最新落子标记
   */
  clearLastMoveMark() {
    if (this.lastMoveElement) {
      this.lastMoveElement.classList.remove('last-move');
      this.lastMoveElement = null;
    }
  }

  /**
   * 清空整个棋盘
   */
  clear() {
    const stones = this.container.querySelectorAll('.stone');
    stones.forEach(stone => stone.remove());
    this.lastMoveElement = null;
    this.clearWinHighlight();
  }

  /**
   * 更新最后一个落子标记
   * @param {number} row - 行坐标
   * @param {number} col - 列坐标
   */
  markLastMove(row, col) {
    this.clearLastMoveMark();

    const cell = this.cells[row][col];
    const stone = cell.querySelector('.stone');
    if (stone) {
      stone.classList.add('last-move');
      this.lastMoveElement = stone;
    }
  }
}

// 导出到全局作用域
window.GameBoard = GameBoard;
