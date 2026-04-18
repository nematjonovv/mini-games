const canvas = document.getElementById("snake-canvas");
const ctx = canvas.getContext("2d");
const scoreItem = document.getElementById("score");
const bestScoreItem = document.getElementById("best-score");
const gameOverScore = document.getElementById("gameOver-score");
let snake = [
  { x: 5, y: 5 },
  { x: 4, y: 5 },
  { x: 3, y: 5 },
  { x: 2, y: 5 },
  { x: 1, y: 5 },
];
let food = { x: 10, y: 8 };
let direction = { x: 1, y: 0 };
const cellSize = 20;

let score = 0;
let bestScore = localStorage.getItem("bestScore") || 0;
bestScoreItem.textContent = `Best: ${bestScore}`;
const gridCols = canvas.width / cellSize;
const gridRows = canvas.height / cellSize;

function startGame() {
  snake = [
    { x: 5, y: 5 },
    { x: 4, y: 5 },
    { x: 3, y: 5 },
  ];
  direction = { x: 1, y: 0 };
  score = 0;
  scoreItem.textContent = score;
  spawnFood();

  document.getElementById("start-screen").style.display = "none";
  document.getElementById("gameOver-screen").style.display = "none";

  Play();
}
function gameOver() {
  clearInterval(intervalId);
  intervalId = null;
  document.getElementById("gameOver-screen").style.display = "flex";
  gameOverScore.textContent = `Score: ${score}`;
  let best = localStorage.getItem("bestScore") || 0;
  if (score > best) {
    localStorage.setItem("bestScore", score);
  }
}
let intervalId = null;
function Play() {
  if (intervalId) clearInterval(intervalId);
  intervalId = setInterval(() => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    update();
    draw();
  }, 100);
}

function spawnFood() {
  food = {
    x: Math.floor(Math.random() * gridCols),
    y: Math.floor(Math.random() * gridRows),
  };
}

function update() {
  const newHead = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y,
  };

  if (hitWall(newHead) || hitSelf(newHead)) {
    gameOver();
    return;
  }

  snake.unshift(newHead);
  if (newHead.x === food.x && newHead.y === food.y) {
    score++;
    scoreItem.textContent = `Score: ${score}`;
    spawnFood();
  } else {
    snake.pop();
  }
}

function hitWall(head) {
  return head.x < 0 || head.x >= gridCols || head.y < 0 || head.y >= gridRows;
}
function hitSelf(head) {
  return snake.some((s) => s.x === head.x && s.y === head.y);
}

function draw() {
  snake.forEach((seg) => {
    ctx.fillStyle = "darkgreen";
    ctx.fillRect(
      snake[0].x * cellSize,
      snake[0].y * cellSize,
      cellSize - 1,
      cellSize - 1,
    );

    ctx.fillStyle = "green";
    ctx.fillRect(
      seg.x * cellSize,
      seg.y * cellSize,
      cellSize - 1,
      cellSize - 1,
    );
  });


  // food
  ctx.fillStyle = "red";
  ctx.fillRect(
    food.x * cellSize,
    food.y * cellSize,
    cellSize - 1,
    cellSize - 1,
  );
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && direction.y !== 1) direction = { x: 0, y: -1 };
  if (e.key === "ArrowDown" && direction.y !== -1) direction = { x: 0, y: 1 };
  if (e.key === "ArrowLeft" && direction.x !== 1) direction = { x: -1, y: 0 };
  if (e.key === "ArrowRight" && direction.x !== -1) direction = { x: 1, y: 0 };
});
