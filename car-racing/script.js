const road = document.getElementById("road");
const playerCar = document.getElementById("playerCar");

const scoreDisplay = document.getElementById("score");
const coinsDisplay = document.getElementById("coins");
const bestScoreDisplay = document.getElementById("bestScore");

const startScreen = document.getElementById("startScreen");
const gameOverScreen = document.getElementById("gameOverScreen");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const finalScore = document.getElementById("finalScore");

const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");


// Game variables

let playerX = 145;
let score = 0;
let coins = 0;
let bestScore = Number(localStorage.getItem("bestScore")) || 0;

let gameRunning = false;
let animationId;

let enemies = [];
let coinItems = [];

let enemyTimer = 0;
let coinTimer = 0;
let scoreTimer = 0;

let lastTime = 0;
let roadPosition = 0;
let gameSpeed = 220;

const keys = {};

bestScoreDisplay.textContent = String(bestScore).padStart(5, "0");


// Player movement

function movePlayer(direction) {

    if (!gameRunning) return;

    const maxX = road.clientWidth - playerCar.offsetWidth;

    playerX += direction * 35;

    playerX = Math.max(0, Math.min(playerX, maxX));

    playerCar.style.left = playerX + "px";
}


// Keyboard controls

document.addEventListener("keydown", (e) => {

    if (
        ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)
    ) {
        e.preventDefault();
    }

    keys[e.key.toLowerCase()] = true;

});

document.addEventListener("keyup", (e) => {

    keys[e.key.toLowerCase()] = false;

});


// Mobile controls

leftBtn.addEventListener("click", () => {
    movePlayer(-1);
});

rightBtn.addEventListener("click", () => {
    movePlayer(1);
});


// Create enemy cars

function createEnemy() {

    const enemy = document.createElement("div");

    enemy.className = "player-car enemy-car";

    enemy.style.top = "-100px";
    enemy.style.bottom = "auto";

    const maxX = road.clientWidth - 50;

    enemy.style.left = Math.floor(Math.random() * maxX) + "px";

    enemy.style.background =
        "linear-gradient(90deg, #ff003c, #ff8800, #ff003c)";

    enemy.style.borderColor = "#ffcc00";

    const windowElement = document.createElement("div");
    windowElement.className = "car-window";

    const leftLight = document.createElement("div");
    leftLight.className = "car-light left-light";

    const rightLight = document.createElement("div");
    rightLight.className = "car-light right-light";

    enemy.append(windowElement, leftLight, rightLight);

    road.appendChild(enemy);

    enemies.push(enemy);

}


// Create coins

function createCoin() {

    const coin = document.createElement("div");

    coin.className = "game-coin";

    coin.style.cssText = `
        position: absolute;
        width: 25px;
        height: 25px;
        top: -30px;
        left: ${Math.floor(Math.random() * (road.clientWidth - 30))}px;
        border-radius: 50%;
        background: radial-gradient(circle, #fff59d, #ffb700);
        border: 3px solid #fff000;
        box-shadow: 0 0 15px #ffcc00;
        z-index: 4;
    `;

    road.appendChild(coin);

    coinItems.push(coin);

}


// Collision detection

function isColliding(element1, element2) {

    const rect1 = element1.getBoundingClientRect();
    const rect2 = element2.getBoundingClientRect();

    return (
        rect1.left < rect2.right &&
        rect1.right > rect2.left &&
        rect1.top < rect2.bottom &&
        rect1.bottom > rect2.top
    );

}


// Update game

function updateGame(time) {

    if (!gameRunning) return;

    const deltaTime = Math.min((time - lastTime) / 1000, 0.05);

    lastTime = time;

    // Keyboard movement

    if (keys["arrowleft"] || keys["a"]) {
        movePlayer(-1);
    }

    if (keys["arrowright"] || keys["d"]) {
        movePlayer(1);
    }

    // Road animation

    roadPosition += gameSpeed * deltaTime;

    road.querySelector(".road-line").style.backgroundPositionY =
        roadPosition + "px";


    // Score system

    scoreTimer += deltaTime;

    if (scoreTimer >= 1) {

        score++;
        scoreTimer = 0;

        updateScore();

    }


    // Enemy spawning

    enemyTimer += deltaTime;

    const spawnRate = Math.max(0.65, 1.4 - score * 0.005);

    if (enemyTimer >= spawnRate) {

        createEnemy();

        enemyTimer = 0;

    }


    // Coin spawning

    coinTimer += deltaTime;

    if (coinTimer >= 2.5) {

        createCoin();

        coinTimer = 0;

    }


    // Increase difficulty

    gameSpeed = Math.min(220 + score * 3, 550);


    // Move enemy cars

    enemies.forEach((enemy, index) => {

        let enemyY = enemy.offsetTop;

        enemyY += gameSpeed * deltaTime;

        enemy.style.top = enemyY + "px";


        // Check collision

        if (isColliding(playerCar, enemy)) {

            endGame();

            return;

        }


        // Remove passed enemy

        if (enemyY > road.clientHeight) {

            enemy.remove();

            enemies.splice(index, 1);

            score += 10;

            updateScore();

        }

    });


    // Move coins

    coinItems.forEach((coin, index) => {

        let coinY = coin.offsetTop;

        coinY += gameSpeed * deltaTime;

        coin.style.top = coinY + "px";


        // Collect coin

        if (isColliding(playerCar, coin)) {

            coin.remove();

            coinItems.splice(index, 1);

            coins += 1;

            score += 5;

            coinsDisplay.textContent = coins;

            updateScore();

        }


        // Remove missed coins

        else if (coinY > road.clientHeight) {

            coin.remove();

            coinItems.splice(index, 1);

        }

    });


    animationId = requestAnimationFrame(updateGame);

}


// Update score

function updateScore() {

    scoreDisplay.textContent = String(score).padStart(5, "0");

}


// Start game

function startGame() {

    if (gameRunning) return;

    // Clear previous objects

    enemies.forEach(enemy => enemy.remove());
    coinItems.forEach(coin => coin.remove());

    enemies = [];
    coinItems = [];

    // Reset variables

    score = 0;
    coins = 0;

    playerX = (road.clientWidth - playerCar.offsetWidth) / 2;

    enemyTimer = 0;
    coinTimer = 0;
    scoreTimer = 0;

    gameSpeed = 220;
    roadPosition = 0;

    // Reset dashboard

    updateScore();

    coinsDisplay.textContent = "0";

    playerCar.style.left = playerX + "px";

    // Hide screens

    startScreen.classList.add("hidden");
    gameOverScreen.classList.add("hidden");

    // Start game

    gameRunning = true;

    lastTime = performance.now();

    animationId = requestAnimationFrame(updateGame);

}


// Game over

function endGame() {

    if (!gameRunning) return;

    gameRunning = false;

    cancelAnimationFrame(animationId);

    finalScore.textContent = score;

    // Save best score

    if (score > bestScore) {

        bestScore = score;

        localStorage.setItem("bestScore", bestScore);

        bestScoreDisplay.textContent =
            String(bestScore).padStart(5, "0");

    }

    gameOverScreen.classList.remove("hidden");

}


// Button events

startBtn.addEventListener("click", startGame);

restartBtn.addEventListener("click", startGame);

const fullscreenBtn = document.getElementById("fullscreenBtn");

fullscreenBtn.addEventListener("click", async () => {

    if (!document.fullscreenElement) {
        await document.querySelector(".game-wrapper").requestFullscreen();
        fullscreenBtn.textContent = "✕ EXIT FULL SCREEN";
    } else {
        await document.exitFullscreen();
        fullscreenBtn.textContent = "⛶ FULL SCREEN";
    }

});

document.addEventListener("fullscreenchange", () => {
    fullscreenBtn.textContent = document.fullscreenElement
        ? "✕ EXIT FULL SCREEN"
        : "⛶ FULL SCREEN";
});

