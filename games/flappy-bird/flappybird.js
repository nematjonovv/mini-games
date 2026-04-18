const canvas = document.getElementById("flappybird");
const ctx = canvas.getContext("2d");
const startScreen = document.getElementById("start-screen");

const bird = {
  x: 100,
  y: 200,
  sizex: 10,
  sizey: 30,
};

let velocity = 5;
let wallsXgap = 100;
let defWallPos = 150;
let wallSpeed = 0.5;
let isGameOver = false;
const walls = [];
function startGame() {
  startScreen.style.display = "none";
  gameLoop();
}

function gameLoop() {
  if (isGameOver) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  draw();
  game();
  detectWalls();
  requestAnimationFrame(gameLoop);
}

function draw() {
  ctx.fillStyle = "yellow";
  ctx.fillRect(bird.x, (bird.y += velocity), bird.sizex, bird.sizey);

  walls.forEach((w, i) => {
    w.x -= wallSpeed;
    ctx.fillStyle = "green";
    ctx.fillRect(w.x, 0, 10, w.gapY);
    ctx.fillRect(w.x, w.gapY + w.gapSize, 10, 400);
  });
  wallGenerator();
}

function wallGenerator() {
  let newWall = {
    x: defWallPos + walls.length * wallsXgap,
    gapY: Math.random() * 300 + 100,
    gapSize: 220,
  };
  walls.push(newWall);
}

function game() {
  velocity += 0.5;
}

function detectWalls() {
  if (bird.y <= 0 || bird.y >= 600) {
    gameOver();
  }
  walls.forEach((w) => {
    if (bird.x + bird.sizex >= w.x && bird.x <= w.x + 10) {
      if (bird.y <= w.gapY || bird.y + bird.sizey >= w.gapY + w.gapSize) {
        gameOver();
      }
    }
  });
}

function gameOver() {
  isGameOver = true;
  document.getElementById("gameOver-screen").style.display = "flex";
}
function restartGame() {
  document.getElementById("gameOver-screen").style.display = "none";
  bird.y = 200;
  walls.length = 0;
  velocity = 5;
  isGameOver = false;
  gameLoop();
}
document.addEventListener("keyup", (e) => {
  if (e.key === " ") {
    if (isGameOver) {
      restartGame();
    } else {
      velocity = -10;
    }
  }
});
