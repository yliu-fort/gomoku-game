/*
 * 五子棋游戏逻辑脚本
 *
 * 本文件包含棋盘生成、玩家落子、AI 决策以及胜负判定等全部逻辑。
 * 包含三种难度：简单（随机落子）、中等（检测即时胜利或阻挡）、困难（启发式评分）。
 */

(() => {
  // 棋盘大小
  const BOARD_SIZE = 15;
  // 状态枚举
  const EMPTY = 0;
  const HUMAN = 1;
  const AI = 2;

  // 游戏状态
  let board = [];
  let gameOver = false;

  // DOM 元素
  const boardDiv = document.getElementById("board");
  const messageDiv = document.getElementById("message");

  /**
   * 初始化棋盘和游戏状态
   */
  function init() {
    board = [];
    for (let r = 0; r < BOARD_SIZE; r++) {
      board[r] = [];
      for (let c = 0; c < BOARD_SIZE; c++) {
        board[r][c] = EMPTY;
      }
    }
    boardDiv.innerHTML = "";
    // 构造 DOM 棋盘
    for (let r = 0; r < BOARD_SIZE; r++) {
      const rowDiv = document.createElement("div");
      rowDiv.classList.add("row");
      for (let c = 0; c < BOARD_SIZE; c++) {
        const cellDiv = document.createElement("div");
        cellDiv.classList.add("cell");
        cellDiv.dataset.row = r.toString();
        cellDiv.dataset.col = c.toString();
        cellDiv.addEventListener("click", onCellClick);
        rowDiv.appendChild(cellDiv);
      }
      boardDiv.appendChild(rowDiv);
    }
    gameOver = false;
    messageDiv.textContent = "玩家先手";
  }

  /**
   * 处理玩家点击单元格事件
   * @param {MouseEvent} e 鼠标事件
   */
  function onCellClick(e) {
    if (gameOver) return;
    const r = parseInt(this.dataset.row, 10);
    const c = parseInt(this.dataset.col, 10);
    if (board[r][c] !== EMPTY) return;
    // 玩家落子
    placePiece(r, c, HUMAN);
    if (checkWin(r, c, HUMAN)) {
      messageDiv.textContent = "恭喜，你赢了！";
      gameOver = true;
      return;
    }
    // 判断平局
    if (isBoardFull()) {
      messageDiv.textContent = "平局！";
      gameOver = true;
      return;
    }
    // AI 行动
    messageDiv.textContent = "AI 思考中...";
    setTimeout(() => {
      aiMove();
    }, 200);
  }

  /**
   * 在指定坐标放置棋子并更新界面
   * @param {number} r 行
   * @param {number} c 列
   * @param {number} player 玩家（HUMAN 或 AI）
   */
  function placePiece(r, c, player) {
    board[r][c] = player;
    const piece = document.createElement("div");
    piece.classList.add("piece");
    piece.classList.add(player === HUMAN ? "black" : "white");
    const cell = boardDiv.children[r].children[c];
    cell.appendChild(piece);
  }

  /**
   * 判断当前位置落子后是否获胜
   * @param {number} r 行
   * @param {number} c 列
   * @param {number} player 玩家
   * @returns {boolean} 是否胜利
   */
  function checkWin(r, c, player) {
    return (
      checkDir(r, c, player, 1, 0) ||
      checkDir(r, c, player, 0, 1) ||
      checkDir(r, c, player, 1, 1) ||
      checkDir(r, c, player, 1, -1)
    );
  }

  /**
   * 在某个方向统计连续相同棋子数量
   * @param {number} r 行
   * @param {number} c 列
   * @param {number} player 玩家
   * @param {number} dr 行方向增量
   * @param {number} dc 列方向增量
   * @returns {boolean} 是否达到五子
   */
  function checkDir(r, c, player, dr, dc) {
    let count = 1;
    let i = r + dr;
    let j = c + dc;
    // 向前延伸
    while (inBounds(i, j) && board[i][j] === player) {
      count++;
      i += dr;
      j += dc;
    }
    // 向后延伸
    i = r - dr;
    j = c - dc;
    while (inBounds(i, j) && board[i][j] === player) {
      count++;
      i -= dr;
      j -= dc;
    }
    return count >= 5;
  }

  /**
   * 判断坐标是否在棋盘范围内
   * @param {number} r 行
   * @param {number} c 列
   * @returns {boolean} 是否在范围内
   */
  function inBounds(r, c) {
    return r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE;
  }

  /**
   * 检测棋盘是否已满
   * @returns {boolean}
   */
  function isBoardFull() {
    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        if (board[r][c] === EMPTY) return false;
      }
    }
    return true;
  }

  /**
   * AI 落子逻辑，根据当前选择的难度调用不同算法
   */
  function aiMove() {
    if (gameOver) return;
    const difficulty = document.getElementById("difficulty").value;
    let move;
    if (difficulty === "easy") {
      move = aiEasy();
    } else if (difficulty === "medium") {
      move = aiMedium();
    } else {
      move = aiHard();
    }
    if (!move) {
      // 如果无法找到最佳走法，随机落子
      move = aiEasy();
    }
    const [r, c] = move;
    placePiece(r, c, AI);
    if (checkWin(r, c, AI)) {
      messageDiv.textContent = "AI 获胜！";
      gameOver = true;
      return;
    }
    if (isBoardFull()) {
      messageDiv.textContent = "平局！";
      gameOver = true;
      return;
    }
    messageDiv.textContent = "轮到你了";
  }

  /**
   * 简单难度：随机选择一个空格落子
   * @returns {[number, number]|null}
   */
  function aiEasy() {
    const empties = [];
    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        if (board[r][c] === EMPTY) empties.push([r, c]);
      }
    }
    if (empties.length === 0) return null;
    return empties[Math.floor(Math.random() * empties.length)];
  }

  /**
   * 中等难度：尝试赢棋或阻挡玩家
   * @returns {[number, number]|null}
   */
  function aiMedium() {
    // AI 自身能赢则走
    let best = findImmediateWin(AI);
    if (best) return best;
    // 阻挡玩家的立即获胜
    best = findImmediateWin(HUMAN);
    if (best) return best;
    // 否则随机
    return aiEasy();
  }

  /**
   * 检测指定玩家是否存在一步即可获胜的位置
   * @param {number} player 玩家
   * @returns {[number, number]|null} 可以获胜的坐标
   */
  function findImmediateWin(player) {
    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        if (board[r][c] === EMPTY) {
          // 假设落子后检查是否获胜
          board[r][c] = player;
          const win = checkWin(r, c, player);
          board[r][c] = EMPTY;
          if (win) {
            return [r, c];
          }
        }
      }
    }
    return null;
  }

  /**
   * 困难难度：使用启发式评分选择最佳落子
   * @returns {[number, number]|null}
   */
  function aiHard() {
    let bestScore = -Infinity;
    let bestMove = null;
    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        if (board[r][c] === EMPTY) {
          const score = evaluateMove(r, c);
          if (score > bestScore) {
            bestScore = score;
            bestMove = [r, c];
          }
        }
      }
    }
    return bestMove;
  }

  /**
   * 评估 AI 落子位置的得分
   * @param {number} r 行
   * @param {number} c 列
   * @returns {number} 得分
   */
  function evaluateMove(r, c) {
    const aiScore = calculateScore(r, c, AI);
    const humanScore = calculateScore(r, c, HUMAN);
    // 人类潜在威胁更值得阻挡，乘以系数
    return aiScore - humanScore * 0.8;
  }

  /**
   * 根据棋型评估某个位置对指定玩家的价值
   * @param {number} r 行
   * @param {number} c 列
   * @param {number} player 玩家
   * @returns {number} 评分
   */
  function calculateScore(r, c, player) {
    let score = 0;
    const dirs = [
      [1, 0],
      [0, 1],
      [1, 1],
      [1, -1],
    ];
    for (const [dr, dc] of dirs) {
      let run1 = 0,
        run2 = 0;
      let open1 = false,
        open2 = false;
      // 向前方向
      let i = r + dr,
        j = c + dc;
      while (inBounds(i, j) && board[i][j] === player) {
        run1++;
        i += dr;
        j += dc;
      }
      if (inBounds(i, j) && board[i][j] === EMPTY) open1 = true;
      // 向反方向
      i = r - dr;
      j = c - dc;
      while (inBounds(i, j) && board[i][j] === player) {
        run2++;
        i -= dr;
        j -= dc;
      }
      if (inBounds(i, j) && board[i][j] === EMPTY) open2 = true;
      const total = run1 + run2 + 1;
      // 根据连子数和开口情况赋分
      if (total >= 5) {
        score += 100000;
      } else if (total === 4) {
        if (open1 && open2) score += 10000;
        else if (open1 || open2) score += 1000;
      } else if (total === 3) {
        if (open1 && open2) score += 1000;
        else if (open1 || open2) score += 100;
      } else if (total === 2) {
        if (open1 && open2) score += 100;
        else if (open1 || open2) score += 10;
      } else if (total === 1) {
        if (open1 && open2) score += 10;
        else if (open1 || open2) score += 1;
      }
    }
    return score;
  }

  // 按钮事件绑定
  document.getElementById("restart").addEventListener("click", init);
  // 初始化游戏
  init();
})();