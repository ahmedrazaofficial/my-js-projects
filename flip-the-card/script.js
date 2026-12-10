const cards = document.querySelectorAll(".card");
const cardGrid = document.getElementById("cardGrid");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const matchesDisplay = document.getElementById("matches");
const restartBtn = document.getElementById("restartBtn");

let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let seconds = 0;
let timerInterval = null;
let lockBoard = false;
let gameStarted = false;

// Shuffle Cards
function shuffleCards() {
    const cardArray = Array.from(cards);

    cardArray.sort(() => Math.random() - 0.5);

    cardArray.forEach(card => {
        cardGrid.appendChild(card);
    });
}

// Timer
function startTimer() {
    if (gameStarted) return;

    gameStarted = true;

    timerInterval = setInterval(() => {
        seconds++;

        let minutes = Math.floor(seconds / 60);
        let remainingSeconds = seconds % 60;

        timerDisplay.textContent =
            `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;

    }, 1000);
}

// Flip Card
function flipCard() {

    if (lockBoard) return;

    if (this.classList.contains("flipped")) return;

    if (this.classList.contains("matched")) return;

    startTimer();

    this.classList.add("flipped");

    flippedCards.push(this);

    if (flippedCards.length === 2) {

        moves++;

        movesDisplay.textContent = moves;

        checkMatch();
    }
}

// Check Matching Cards
function checkMatch() {

    const [firstCard, secondCard] = flippedCards;

    const firstValue = firstCard.querySelector(".card-back").textContent;
    const secondValue = secondCard.querySelector(".card-back").textContent;

    if (firstValue === secondValue) {

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matchedPairs++;

        matchesDisplay.textContent = `${matchedPairs} / 10`;

        flippedCards = [];

        if (matchedPairs === 10) {
            gameWon();
        }

    } else {

        lockBoard = true;

        setTimeout(() => {

            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            flippedCards = [];
            lockBoard = false;

        }, 1000);
    }
}

// Game Won
function gameWon() {

    clearInterval(timerInterval);

    setTimeout(() => {
        alert(`Congratulations! 🎉
        
You completed the game!

Moves: ${moves}
Time: ${timerDisplay.textContent}`);
    }, 500);
}

// Restart Game
function restartGame() {

    clearInterval(timerInterval);

    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    seconds = 0;
    gameStarted = false;
    lockBoard = false;

    movesDisplay.textContent = "0";
    timerDisplay.textContent = "00:00";
    matchesDisplay.textContent = "0 / 10";

    cards.forEach(card => {
        card.classList.remove("flipped", "matched");
    });

    shuffleCards();
}

// Events
cards.forEach(card => {
    card.addEventListener("click", flipCard);
});

restartBtn.addEventListener("click", restartGame);

// Start Game
shuffleCards();