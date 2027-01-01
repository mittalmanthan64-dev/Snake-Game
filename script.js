const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startgame = document.querySelector(".start-game");
const gameover = document.querySelector(".game-over");
const restart = document.querySelector(".btn-restart");
const highscoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeEleme = document.querySelector("#time");

const blockHeight = 50;
const blockWidth = 50;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};
let spawnx = Math.floor(Math.random() * rows);
let spawny = Math.floor(Math.random() * cols);

let highscore = Number(localStorage.getItem("highScore")) || 0;
let score = 0;
let time = `00-00`;

highscoreElement.textContent = highscore;
let snake = [{ x: spawnx, y: spawny }];

const blocks = [];
let direction = "none";
let gameInterval = null;
let timerIntervalId = null;

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    //   block.innerText=`${row}-${col}`
    blocks[`${row}-${col}`] = block;
  }
}

const foodImage = document.createElement("img");
foodImage.src = "./image.png";
foodImage.alt = "Food";
foodImage.classList.add("food-image");

function render() {
  let head = { x: snake[0].x, y: snake[0].y };

  if (direction == "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction == "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction == "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  } else if (direction == "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  }
  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    clearInterval(gameInterval);
    // alert("Game Over");
    // window.location.reload();
    modal.style.display = "flex";
    startgame.style.display = "none";
    gameover.style.display = "flex";
    return;
  }

  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    blocks[`${segment.x}-${segment.y}`].classList.remove("headfill");
  });

  snake.unshift(head);
  snake.pop();
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.add("fill");
  });
  blocks[`${snake[0].x}-${snake[0].y}`].classList.add("headfill");
  blocks[`${food.x}-${food.y}`].appendChild(foodImage);

  if (head.x == food.x && head.y == food.y) {
    blocks[`${food.x}-${food.y}`].removeChild(foodImage);
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    blocks[`${food.x}-${food.y}`].appendChild(foodImage);
    snake.unshift(head);
    score += 10;
    scoreElement.textContent = score;
    if (score > highscore) {
      highscore = score;
      highscoreElement.textContent = highscore;
      localStorage.setItem("highScore", String(highscore));
    }
  }
}

startButton.addEventListener("click", () => {
  modal.style.display = "none";
  gameInterval = setInterval(() => {
    render();
  }, 200);
  timerIntervalId = setInterval(() => {
    let [min, sec] = time.split("-").map(Number);
    if (sec == 59) {
      min += 1;
      sec = 0;
    } else {
      sec += 1;
    }
    time = `${String(min).padStart(2, "0")}-${String(sec).padStart(2, "0")}`;
    timeEleme.innerText = time;
  }, 1000);
});

restart.addEventListener("click", () => {
  score = 0;
  scoreElement.textContent = score;
  time = `00-00`;
  foodImage.remove();
  spawnx = Math.floor(Math.random() * (rows - 1));
  spawny = Math.floor(Math.random() * cols);
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    blocks[`${segment.x}-${segment.y}`].classList.remove("headfill");
  });
  direction = "none";
  gameover.style.display = "none";

  startgame.style.display = "flex";
  snake = [{ x: spawnx, y: spawny }];

  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };
  gameInterval = setInterval(() => {
    render();
  }, 300);
  clearInterval(gameInterval);
});

const keyDirections = {
  arrowup: "up",
  w: "up",
  arrowdown: "down",
  s: "down",
  arrowleft: "left",
  a: "left",
  arrowright: "right",
  d: "right",
};

const oppositeDirections = {
  up: "down",
  down: "up",
  left: "right",
  right: "left",
};

addEventListener("keydown", (event) => {
  const nextDirection = keyDirections[event.key.toLowerCase()];
  if (!nextDirection || nextDirection === oppositeDirections[direction]) {
    return;
  }
  direction = nextDirection;
});
