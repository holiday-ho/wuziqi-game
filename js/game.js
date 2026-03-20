/**
 * 五子棋游戏核心逻辑
 */

// 游戏常量
const BOARD_SIZE = 15;
const EMPTY = 0;
const BLACK = 1;
const WHITE = 2;

// 四个方向：横、竖、左斜、右斜
const DIRECTIONS = [
  [0, 1],   // 横向
  [1, 0],   // 纵向
  [1, 1],   // 左斜
  [1, -1]   // 右斜
];

/**
 * 游戏类
 */
class Game {
  constructor() {
    this.board = [];
    this.currentPlayer = BLACK;
    this.gameOver = false;
    this.moveHistory = [];
    this.winner = null;
    this.winningStones = [];
    this.initBoard();
  }

  /**
   * 初始化棋盘
   */
  initBoard() {
    this.board = [];
    for (let row = 0; row < BOARD_SIZE; row++) {
      this.board[row] = [];
      for (let col = 0; col < BOARD_SIZE; col++) {
        this.board[row][col] = EMPTY;
      }
    }
  }

  /**
   * 开始新游戏
   */
  start() {
    this.initBoard();
    this.currentPlayer = BLACK;
    this.gameOver = false;
    this.moveHistory = [];
    this.winner = null;
    this.winningStones = [];
  }

  /**
   * 在指定位置落子
   * @param {number} row - 行坐标 (0-14)
   * @param {number} col - 列坐标 (0-14)
   * @returns {Object} 落子结果 {success, message, winner, winningStones}
   */
  placeStone(row, col) {
    // 检查游戏是否已结束
    if (this.gameOver) {
      return { success: false, message: '游戏已结束' };
    }

    // 检查坐标是否越界
    if (!this.isValidPosition(row, col)) {
      return { success: false, message: '坐标越界' };
    }

    // 检查位置是否已被占用
    if (this.board[row][col] !== EMPTY) {
      return { success: false, message: '该位置已有棋子' };
    }

    // 落子
    this.board[row][col] = this.currentPlayer;
    this.moveHistory.push({ row, col, player: this.currentPlayer });

    // 检查是否获胜
    const winResult = this.checkWinner(row, col);
    if (winResult.isWin) {
      this.gameOver = true;
      this.winner = this.currentPlayer;
      this.winningStones = winResult.stones;
      return {
        success: true,
        message: `${this.getPlayerName(this.currentPlayer)} 获胜！`,
        winner: this.currentPlayer,
        winningStones: winResult.stones
      };
    }

    // 检查是否平局（棋盘已满）
    if (this.moveHistory.length === BOARD_SIZE * BOARD_SIZE) {
      this.gameOver = true;
      return {
        success: true,
        message: '平局！',
        winner: null,
        winningStones: []
      };
    }

    // 切换玩家
    this.currentPlayer = this.currentPlayer === BLACK ? WHITE : BLACK;

    return {
      success: true,
      message: `${this.getPlayerName(this.currentPlayer)} 的回合`,
      winner: null,
      winningStones: []
    };
  }

  /**
   * 检查指定位置是否形成五连
   * @param {number} row - 行坐标
   * @param {number} col - 列坐标
   * @returns {Object} {isWin, stones: [{row, col}, ...]}
   */
  checkWinner(row, col) {
    const player = this.board[row][col];

    for (const [dRow, dCol] of DIRECTIONS) {
      const stones = [{ row, col }];

      // 正方向检查
      let r = row + dRow;
      let c = col + dCol;
      while (this.isValidPosition(r, c) && this.board[r][c] === player) {
        stones.push({ row: r, col: c });
        r += dRow;
        c += dCol;
      }

      // 反方向检查
      r = row - dRow;
      c = col - dCol;
      while (this.isValidPosition(r, c) && this.board[r][c] === player) {
        stones.push({ row: r, col: c });
        r -= dRow;
        c -= dCol;
      }

      // 形成五连或更多则获胜
      if (stones.length >= 5) {
        return { isWin: true, stones };
      }
    }

    return { isWin: false, stones: [] };
  }

  /**
   * 检查坐标是否有效
   * @param {number} row - 行坐标
   * @param {number} col - 列坐标
   * @returns {boolean}
   */
  isValidPosition(row, col) {
    return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
  }

  /**
   * 悔棋（撤销上一步）
   * @returns {Object} 悔棋结果 {success, message}
   */
  undo() {
    if (this.moveHistory.length === 0) {
      return { success: false, message: '没有可悔的棋' };
    }

    if (this.gameOver) {
      // 游戏结束时悔棋，恢复到上一状态
      this.gameOver = false;
      this.winner = null;
      this.winningStones = [];
    }

    // 撤销一步（如果刚结束，撤销最后一步；否则撤销上一步并切回玩家）
    const lastMove = this.moveHistory.pop();
    this.board[lastMove.row][lastMove.col] = EMPTY;
    this.currentPlayer = lastMove.player;

    return {
      success: true,
      message: `${this.getPlayerName(this.currentPlayer)} 的回合`
    };
  }

  /**
   * 获取当前玩家
   * @returns {number} 1=黑棋, 2=白棋
   */
  getCurrentPlayer() {
    return this.currentPlayer;
  }

  /**
   * 获取玩家名称
   * @param {number} player - 玩家编号
   * @returns {string}
   */
  getPlayerName(player) {
    return player === BLACK ? '黑棋' : '白棋';
  }

  /**
   * 获取棋盘状态
   * @returns {Array}
   */
  getBoard() {
    return this.board;
  }

  /**
   * 游戏是否结束
   * @returns {boolean}
   */
  isGameOver() {
    return this.gameOver;
  }

  /**
   * 获取获胜方
   * @returns {number|null}
   */
  getWinner() {
    return this.winner;
  }

  /**
   * 获取获胜棋子位置
   * @returns {Array}
   */
  getWinningStones() {
    return this.winningStones;
  }
}

// 导出到全局作用域（非模块方式）
window.Game = Game;
window.BOARD_SIZE = BOARD_SIZE;
window.EMPTY = EMPTY;
window.BLACK = BLACK;
window.WHITE = WHITE;
