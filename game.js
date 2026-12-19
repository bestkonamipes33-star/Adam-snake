const splash = document.getElementById('splash');
let splashDone = false;
function hideSplash() {
  if (splashDone) return;
  splashDone = true;
  splash.classList.add('hide');
  setTimeout(() => splash.style.display = 'none', 480);
}
setTimeout(hideSplash, 2200);

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const grid = 20;
const cells = canvas.width / grid;

let snake, dir, nextDir, apple, score, timer, isOver;

function randomApple() {
  let pos;
  do {
    pos = {
      x: Math.floor(Math.random() * cells),
      y: Math.floor(Math.random() * cells)
    };
  } while (snake.some(s => s.x === pos.x && s.y === pos.y));
  return pos;
}

function resetGame() {
  snake = [
    { x: 10, y: 10 },
    { x: 9,  y: 10 },
    { x: 8,  y: 10 }
  ];
  dir = { x: 1, y: 0 };
  nextDir = { x: 1, y: 0 };
  score = 0;
  isOver = false;
  apple = randomApple();
  document.getElementById('score').textContent = score;
  document.getElementById('game-over').style.display = 'none';
  clearInterval(timer);
  timer = setInterval(step, 135);
  draw();
}

function setDirection(d) {
  if (d === 'UP'    && dir.y !== 1)  nextDir = { x: 0,  y: -1 };
  if (d === 'DOWN'  && dir.y !== -1) nextDir = { x: 0,  y: 1 };
  if (d === 'LEFT'  && dir.x !== 1)  nextDir = { x: -1, y: 0 };
  if (d === 'RIGHT' && dir.x !== -1) nextDir = { x: 1,  y: 0 };
}

document.querySelectorAll('.arrow-btn').forEach(btn => {
  const d = btn.dataset.dir;
  btn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    hideSplash();
    setDirection(d);
  });
});

window.addEventListener('keydown', (e) => {
  hideSplash();
  if (e.key === 'ArrowUp'    || e.key === 'w') setDirection('UP');
  if (e.key === 'ArrowDown'  || e.key === 's') setDirection('DOWN');
  if (e.key === 'ArrowLeft'  || e.key === 'a') setDirection('LEFT');
  if (e.key === 'ArrowRight' || e.key === 'd') setDirection('RIGHT');
});

function step() {
  if (isOver) return;
  dir = nextDir;
  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

  if (
    head.x < 0 || head.x >= cells ||
    head.y < 0 || head.y >= cells ||
    snake.some(s => s.x === head.x && s.y === head.y)
  ) {
    isOver = true;
    clearInterval(timer);
    document.getElementById('final-score').textContent = 'النقاط: ' + score;
    document.getElementById('game-over').style.display = 'flex';
    return;
  }

  snake.unshift(head);

  if (head.x === apple.x && head.y === apple.y) {
    score += 10;
    document.getElementById('score').textContent = score;
    apple = randomApple();
  } else {
    snake.pop();
  }
  draw();
}

function drawApple(x, y) {
  const px = x * grid + grid / 2;
  const py = y * grid + grid / 2;

  ctx.fillStyle = '#d62828';
  ctx.beginPath();
  ctx.arc(px, py + 1.5, grid * 0.42, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ff9f9f';
  ctx.beginPath();
  ctx.arc(px - 3, py, 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#3b2314';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(px, py - 5);
  ctx.lineTo(px + 1, py - 9.5);
  ctx.stroke();

  ctx.fillStyle = '#2d6a4f';
  ctx.beginPath();
  ctx.ellipse(px + 4.5, py - 8, 3.8, 1.8, -0.5, 0, Math.PI * 2);
  ctx.fill();
}

function draw() {
  ctx.fillStyle = '#9bbc0f';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = 'rgba(48, 98, 48, 0.14)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= cells; i++) {
    ctx.beginPath();
    ctx.moveTo(i * grid, 0);
    ctx.lineTo(i * grid, canvas.height);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * grid);
    ctx.lineTo(canvas.width, i * grid);
    ctx.stroke();
  }

  drawApple(apple.x, apple.y);

  snake.forEach((seg, idx) => {
    ctx.fillStyle = idx === 0 ? '#0f380f' : '#306230';
    ctx.fillRect(seg.x * grid + 1.5, seg.y * grid + 1.5, grid - 3, grid - 3);
  });
}

resetGame();
