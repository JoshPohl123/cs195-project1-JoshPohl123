// ------------------------------ Constants ------------------------------
const GRID_SIZE = 10;
const ROW_SIZE = 3;
const INIT_ROW = 0;
const END_ROW = 9;
const KEY_LIST = ["bi bi-arrow-right", "bi bi-arrow-left", "bi bi-arrow-up", "bi bi-arrow-down"];
const KEY_LENGTH = 4;
const DIFFICULTY = [1000, 750, 500];
const sounds = {
  wrong: new Audio("assets/audio/error-audio.wav"),
  gameOver: new Audio("assets/audio/game-over-audio.wav"),
};

const music = {};
const music_list = [];
if (window.matchMedia("(max-width: 768px)").matches) {
    music.song1 = new Audio("assets/audio/song1.mp3"),
    music.song2 = new Audio("assets/audio/song2.mp3"),

    music_list.push("song1");
    music_list.push("song2");
} else {
    music.song1 = new Audio("assets/audio/song1.mp3"),
    music.song2 = new Audio("assets/audio/song2.mp3"),
    music.song3 = new Audio("assets/audio/song3.mp3"),
    music.song4 = new Audio("assets/audio/song4.mp3"),
    music.song5 = new Audio("assets/audio/song5.mp3"),

    music_list.push("song1");
    music_list.push("song2");
    music_list.push("song3");
    music_list.push("song4");
    music_list.push("song5");
}

// ------------------------------ Game Initialization ------------------------------
gameControll();
gameBoardInitialize();

// ------------------------------ DOM Elements ------------------------------
const stopButton = document.getElementById("stop");

// Start game loop if already started
let game = JSON.parse(localStorage.getItem("gameState"));
if (game && game.started) {
    startGameLoop(game.difficulty);
}

// ------------------------------ Game Functions ------------------------------
function gameControll() {
    let gameState = JSON.parse(localStorage.getItem("gameState")) || {};
    let highScore = JSON.parse(localStorage.getItem("highScore")) || {};
    let songSelect = JSON.parse(localStorage.getItem("songSelect")) || {};
    const highscore = document.getElementsByClassName("highscore-points")[0];

    songSelection(songSelect, gameState);

    if (gameState.score !== 0) {
        if (!highScore.score) {
            highScore.score = gameState.score;
        } else if (highScore.score < gameState.score) {
            highScore.score = gameState.score;
        }
    }

    highscore.textContent = highScore.score;
    localStorage.setItem("highScore", JSON.stringify(highScore));

    if (gameState.gameOver) {
        sounds.gameOver.play();
        songSelect.index = null;
        console.log("gameO new song", songSelect.index);
        songSelection(songSelect, gameState);

        console.log("Showing Game Over");
        const modalOv = document.getElementById("gameOverModal");
        const bootModalOv = new bootstrap.Modal(modalOv);
        const finalscore = document.getElementsByClassName("finalscore-points")[0];
        finalscore.textContent = gameState.score;
        bootModalOv.show();

        document.getElementById("gameOver").onclick = () => {
            bootModalOv.hide();
            gameState.gameOver = false;
            localStorage.setItem("gameState", JSON.stringify(gameState));
            window.location.reload();
        };
    }

    if (!gameState.started && !gameState.gameOver) {
        gameState = {started: false, gameOver: false, score: 0, difficulty: DIFFICULTY[0], songStarted: false, errors: 0};
        localStorage.setItem("gameState", JSON.stringify(gameState));

        console.log("Showing modal");
        const modalEl = document.getElementById("gameModal");
        const bootModal = new bootstrap.Modal(modalEl);
        bootModal.show();

        document.getElementById("easy").onclick = () => {
            gameState.started = true;
            localStorage.setItem("gameState", JSON.stringify(gameState));
            bootModal.hide();
            window.location.reload();
        };

        document.getElementById("medium").onclick = () => {
            gameState.started = true;
            gameState.difficulty = DIFFICULTY[1];
            localStorage.setItem("gameState", JSON.stringify(gameState));
            bootModal.hide();
            window.location.reload();
        };

        document.getElementById("hard").onclick = () => {
            gameState.started = true;
            gameState.difficulty = DIFFICULTY[2];
            localStorage.setItem("gameState", JSON.stringify(gameState));
            bootModal.hide();
            window.location.reload();
        };
    }
}

function gameBoardInitialize() {
    const grid = document.getElementsByClassName("container")[0];
    grid.innerHTML = ""; // clear existing board

    for (let i = 0; i < GRID_SIZE; i++) {
        const row = document.createElement("div");
        row.className = "row border";
        for (let i2 = 0; i2 < ROW_SIZE; i2++) {
            const item = document.createElement("div");
            item.className = "col text-center border boardItem";
            item.textContent = ".";
            row.append(item);
        }
        grid.appendChild(row);
    }

    let gameState = JSON.parse(localStorage.getItem("gameState"));
    console.log(gameState);
    if (!gameState.started) {
        console.log("no gameState")
        grid.classList.add("hidden");
        localStorage.setItem("gameState", JSON.stringify(gameState));
    } else {
        grid.classList.remove("hidden");
        gameState.started = true;
        localStorage.setItem("gameState", JSON.stringify(gameState));
        restoreNotes();
    }
}

function restoreNotes() {
    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.forEach(note => {
        const row = document.getElementsByClassName("row")[note.row];
        if (!row) return;
        const item = row.getElementsByClassName("col")[note.col];
        item.classList.add("note");
        item.innerHTML = note.key;
    });
}

function randNote() {
    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    const availableCols = [];
    for (let c = 0; c < ROW_SIZE; c++) {
        if (!notes.some(note => note.row === INIT_ROW && note.col === c)) {
            availableCols.push(c);
        }
    }
    if (availableCols.length === 0) return; // no free columns

    const noteCol = availableCols[Math.floor(Math.random() * availableCols.length)];
    createNote(noteCol);
}

function createNote(colIndex) {
    const row = document.getElementsByClassName("row")[INIT_ROW];
    const item = row.getElementsByClassName("col")[colIndex];

    item.classList.add("note");

    const keyIndex = Math.floor(Math.random() * KEY_LENGTH);
    const keyHTML = `<i class="${KEY_LIST[keyIndex]} border border-secondary p-1"></i>`;
    item.innerHTML = keyHTML;

    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push({ row: INIT_ROW, col: colIndex, key: keyHTML });
    localStorage.setItem("notes", JSON.stringify(notes));
}

function updateNote(rowIndex, colIndex) {
    const row = document.getElementsByClassName("row")[rowIndex];
    const item = row.getElementsByClassName("col")[colIndex];
    const keyItem = item.innerHTML;

    const nextRowIndex = rowIndex + 1;
    const nextRow = document.getElementsByClassName("row")[nextRowIndex];
    if (!nextRow) return;

    const nextItem = nextRow.getElementsByClassName("col")[colIndex];

    // Move DOM
    item.classList.remove("note");
    item.innerHTML = ".";
    nextItem.classList.add("note");
    nextItem.innerHTML = keyItem;

    // Update localStorage
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes = notes.filter(note => !(note.row === rowIndex && note.col === colIndex));
    notes.push({ row: nextRowIndex, col: colIndex, key: keyItem });
    localStorage.setItem("notes", JSON.stringify(notes));
}

function increment() {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    // Sort bottom → top to prevent collisions
    notes.sort((a, b) => b.row - a.row);
    notes.forEach(note => {
        if (note.row < END_ROW) {
            updateNote(note.row, note.col);
        } else {
            // remove note at end row
            removeNote(note.col);
        }
    });
}

function removeNote(colIndex) {
    const gameState = JSON.parse(localStorage.getItem("gameState"));
    const songSelect = JSON.parse(localStorage.getItem("songSelect"));
    if (!gameState.songStarted) {
        music[music_list[songSelect.index]].play();
        gameState.songStarted = true;
        localStorage.setItem("gameState", JSON.stringify(gameState));
    } else {
        songSelection(songSelect, gameState);
    }

    const row = document.getElementsByClassName("row")[END_ROW];
    const item = row.getElementsByClassName("col")[colIndex];

    item.classList.remove("note");
    item.classList.remove("correct");
    item.classList.remove("incorrect");
    item.innerHTML = ".";

    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes = notes.filter(note => !(note.row === END_ROW && note.col === colIndex));
    localStorage.setItem("notes", JSON.stringify(notes));
}

function clearBoard() {
    localStorage.removeItem("gameState");
    localStorage.removeItem("notes");
}

function resetGame() {
    clearBoard();
    window.location.reload();
}

function startGameLoop(difficulty) {
    setInterval(() => {
        increment();
        randNote();
    }, difficulty);
}

function playIncorrect() {
    sounds.wrong.currentTime = 0;
    sounds.wrong.play();
}

function updateScore() {
    const gameState = JSON.parse(localStorage.getItem("gameState"));
    const score = document.getElementsByClassName("score-points")[0];
    gameState.score += 10;
    localStorage.setItem("gameState", JSON.stringify(gameState));
    score.textContent = gameState.score;
}

function updateErrors() {
    const gameState = JSON.parse(localStorage.getItem("gameState"));
    gameState.errors += 1;

    if (gameState.errors == 3) {
        gameState.started = false;
        gameState.gameOver = true;
        localStorage.setItem("gameState", JSON.stringify(gameState));
        resetGame();
    }

    localStorage.setItem("gameState", JSON.stringify(gameState));
}

function songSelection(songSelect, gameState) {
    console.log("song select")
    if (!songSelect.index && songSelect.index !== 0) {
        const song_index = Math.floor(Math.random() * music_list.length);
        console.log(song_index);

        songSelect.index = song_index;
        localStorage.setItem("songSelect", JSON.stringify(songSelect));
    } else if (music[music_list[songSelect.index]].currentTime == music[music_list[songSelect.index]].duration) {
        console.log("selecting new song");
        gameState.songStarted = false;
        const song_index = Math.floor(Math.random() * music_list.length);
        console.log(song_index + "2");

        songSelect.index = song_index;
        localStorage.setItem("songSelect", JSON.stringify(songSelect));
        localStorage.setItem("gameState", JSON.stringify(gameState));

        music[music_list[songSelect.index]].play();
    }
}

// ------------------------------ Global Event Listeners ------------------------------
stopButton.addEventListener("click", () => {
    const gameState = JSON.parse(localStorage.getItem("gameState"));

    gameState.started = false;
    gameState.gameOver = true;
    resetGame();

    localStorage.setItem("gameState", JSON.stringify(gameState));
});

// Single keydown listener for marking correct notes
document.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase().replace("arrow", "").trim();
    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    console.log(key);

    notes.forEach(note => {
        const row = document.getElementsByClassName("row")[note.row];
        if (!row) return;
        const item = row.getElementsByClassName("col")[note.col];

        if (note.row === END_ROW && note.key.toLowerCase().includes(key) && key != "") {
            item.classList.add("correct");
            updateScore();
        } else if (note.row === END_ROW) {
            playIncorrect();
            updateErrors();
            item.classList.add("incorrect");
        }
    });
});
