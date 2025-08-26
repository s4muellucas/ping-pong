const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const paddleWidth = 10;
const paddleHeight = 80;
const ballRadius = 8;

let playerY = canvas.height / 2 - paddleHeight / 2;
let aiY = playerY;

let ballX = canvas.width / 2;
let ballY = canvas.height / 2;
let ballSpeedX = 5;
let ballSpeedY = 3;

let playerScore = 0;
let aiScore = 0;

const maxBallSpeed = 12;
const speedIncrease = 0.5;

let gameActive = true;

const playerScoreSpan = document.getElementById("playerScore");
const aiScoreSpan = document.getElementById("aiScore");
const restartBtn = document.getElementById("restartBtn");

canvas.addEventListener(
  "touchmove",
  function (e) {
    if (!gameActive) return;
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    const y = touch.clientY - rect.top;

    playerY = y - paddleHeight / 2;

    if (playerY < 0) playerY = 0;
    if (playerY + paddleHeight > canvas.height)
      playerY = canvas.height - paddleHeight;

    e.preventDefault();
  },
  { passive: false }
);

function drawRect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawBall(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function draw() {
  // Fundo
  drawRect(0, 0, canvas.width, canvas.height, "#000");

  // Raquetes
  drawRect(0, playerY, paddleWidth, paddleHeight, "#65f465");
  drawRect(canvas.width - paddleWidth, aiY, paddleWidth, paddleHeight, "#f56565");

  // Bola
  drawBall(ballX, ballY, ballRadius, "white");
}

function moveBall() {
  ballX += ballSpeedX;
  ballY += ballSpeedY;

  if (ballY < ballRadius || ballY > canvas.height - ballRadius) {
    ballSpeedY = -ballSpeedY;
  }

  if (
    ballX - ballRadius < paddleWidth &&
    ballY > playerY &&
    ballY < playerY + paddleHeight
  ) {
    ballSpeedX = -ballSpeedX;

    if (Math.abs(ballSpeedX) < maxBallSpeed) {
      ballSpeedX += ballSpeedX > 0 ? speedIncrease : -speedIncrease;
      ballSpeedY += ballSpeedY > 0 ? speedIncrease : -speedIncrease;
    }
  }

  if (
    ballX + ballRadius > canvas.width - paddleWidth &&
    ballY > aiY &&
    ballY < aiY + paddleHeight
  ) {
    ballSpeedX = -ballSpeedX;

    if (Math.abs(ballSpeedX) < maxBallSpeed) {
      ballSpeedX += ballSpeedX > 0 ? speedIncrease : -speedIncrease;
      ballSpeedY += ballSpeedY > 0 ? speedIncrease : -speedIncrease;
    }
  }

  if (ballX < 0) {
    aiScore++;
    updateScores();
    resetBall();
  }

  if (ballX > canvas.width) {
    playerScore++;
    updateScores();
    resetBall();
  }

  const aiCenter = aiY + paddleHeight / 2;
  const aiSpeed = 5;

  if (aiCenter < ballY - 20) {
    aiY += aiSpeed;
  } else if (aiCenter > ballY + 20) {
    aiY -= aiSpeed;
  }

  if (aiY < 0) aiY = 0;
  if (aiY + paddleHeight > canvas.height) aiY = canvas.height - paddleHeight;
}

function resetBall() {
  ballX = canvas.width / 2;
  ballY = canvas.height / 2;

  ballSpeedX = playerScore > aiScore ? -5 : 5;
  ballSpeedY = (Math.random() * 4 + 2) * (Math.random() > 0.5 ? 1 : -1);
}

function updateScores() {
  playerScoreSpan.textContent = playerScore;
  aiScoreSpan.textContent = aiScore;
}

function resetGame() {
  playerScore = 0;
  aiScore = 0;
  updateScores();
  resetBall();
  gameActive = true;
}

restartBtn.addEventListener("click", () => {
  resetGame();
});

function gameLoop() {
  if (gameActive) {
    moveBall();
    draw();
  }
  requestAnimationFrame(gameLoop);
}

resetGame();
gameLoop();
