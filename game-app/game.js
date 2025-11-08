const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let fruit = { x: 50, y: 50, size: 20 };
let player = { x: 200, y: 350, width: 50, height: 10, size: 30 };

document.addEventListener('keydown', function(e) {

  // if (e.key === 'ArrowUp') player.y -= 10;
  // if (e.key === 'ArrowDown') player.y += 10;
  if (e.key === 'ArrowLeft' && player.x >= 10) player.x -= 10;
  if (e.key === 'ArrowRight' && player.x <= 370) player.x += 10;

  // clearCanvas();
  // draw();
});

function updateFruitPosition() {
  fruit.y += 4;
  if (fruit.y > 400) {
    fruit.x = Math.random() * 380;
    fruit.y = -20;
  }

  // collision
  if (
    fruit.y + fruit.size >= player.y &&
    fruit.x >= player.x &&
    fruit.x <= player.x + player.width
  ) {
    window.parent.postMessage({ type: "score", value: 1 }, "*");
    fruit.y = -20;
    fruit.x = Math.random() * 380;
  }
}

function draw() {
  ctx.clearRect(0, 0, 400, 400);
  ctx.fillStyle = 'red';
  ctx.fillRect(fruit.x, fruit.y, fruit.size, fruit.size);

  ctx.fillStyle = 'blue';
  ctx.fillRect(player.x, player.y, player.size, player.size);
}

function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}


function loop() {
  updateFruitPosition();
  draw();
  requestAnimationFrame(loop);
}

loop();