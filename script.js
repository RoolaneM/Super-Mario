// Calling items
const mario = document.querySelector(".mario");
const pipe = document.querySelector(".pipe");
const clouds = document.querySelector(".clouds");
const gameOver = document.querySelector(".game-over-div");
const buttonRestart = document.querySelector(".button-restart");
const divRestart = document.querySelector(".div-restart");

// Game states
let isGameOver = false;

let gameScore = 0;

const sumScore = () => {
  const score = document.querySelector(".score");

  scoreSystem = setInterval(() => {
    gameScore += 10;
    score.textContent = gameScore;
  }, 500);
};

sumScore();

// Jump system
const jump = () => {
  if (isGameOver === true) return; // If game over is true retunr and stop the line below

  mario.classList.add("jump");

  setTimeout(() => {
    mario.classList.remove("jump");
  }, 500);
};

// Verify if the game over
const loopVerify = setInterval(() => {
  // Getting positions
  const pipePosition = parseInt(window.getComputedStyle(pipe).left);
  const marioPosition = parseInt(window.getComputedStyle(mario).bottom);
  const cloudsPosition = parseInt(window.getComputedStyle(clouds).right);

  if (pipePosition <= 90 && pipePosition > 0 && marioPosition < 90) {
    // Change to true, and finish game
    isGameOver = true;

    // Pipe
    pipe.style.animation = "none";
    pipe.style.left = `${pipePosition}px`;

    // Mario
    mario.style.bottom = `${80}px`;
    mario.style.transition = `${0.5}s`;

    // Image Mario game over
    mario.src = "image/game-over.png";

    // Clounds
    clouds.style.right = ` ${cloudsPosition}px`;
    clouds.style.animation = "none";

    // Game over
    gameOver.style.display = "flex";
    clearInterval(scoreSystem);
    clearInterval(timer);
    // Restart button
    divRestart.style.display = "flex";
    buttonRestart.focus();

    clearInterval(loopVerify);
    console.log("colisão!");
  }
}, 20);
const formatNum = (num) => {
  return num < 10 ? `0${num}` : `${num}`;
};

let timer;

const time = () => {
  const timePlace = document.querySelector(".time");
  let seconds = 0;
  let minutes = 0;
  let hours = 0;

  timer = setInterval(() => {
    seconds++;
    if (seconds >= 59) {
      seconds = 0;
      minutes++;
    }
    if (minutes >= 59) {
      minutes = 0;
      hours++;
    }
    timePlace.textContent = `${formatNum(hours)}:${formatNum(
      minutes
    )}:${formatNum(seconds)}`;
  }, 1000);
};
time();

// Restart event
// Event click
buttonRestart.addEventListener("click", () => {
  location.reload();
});

// Event enter
buttonRestart.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    location.reload();
  }
});

// Jump event
document.addEventListener("keydown", jump);

