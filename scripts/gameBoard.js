const GRID_SIZE = 10;
const ROW_SIZE = 3;
const INIT_ROW = 0;
const END_ROW = 9;
const KEY_LIST = ["bi bi-arrow-right", "bi bi-arrow-left", "bi bi-arrow-up", "bi bi-arrow-down"];
const KEY_LENGTH = 4;
const numNotes = 20;

const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");

gameBoardInitialize();

let game = JSON.parse(localStorage.getItem("gameState"));
if (game.started) {
    setInterval(() => {
        increment();
        randNote();
        window.location.reload();
    }, 5000);
}

// <------------------------------ Game Functions ------------------------------>

function gameBoardInitialize() {
    let grid = document.getElementsByClassName("container")[0];
    for(i=0; i < GRID_SIZE; i++) {
        let row = document.createElement("div");
        row.className = "row border";
        for(i2=0; i2 < ROW_SIZE; i2++) {
            let item = document.createElement("div");
            item.className = "col text-center border boardItem";
            item.textContent = `.`;
            row.append(item);
        }
        grid.appendChild(row);
    }

    // Load state from storage
    let gameState = JSON.parse(localStorage.getItem("gameState"));

    if (!gameState) {
        // First time: game not started
        grid.classList.add("hidden");
        gameState = { started: false, score: 0 };
        localStorage.setItem("gameState", JSON.stringify(gameState));
    } else {
        // Existing game: show board
        grid.classList.remove("hidden");
        gameState.started = true;
        localStorage.setItem("gameState", JSON.stringify(gameState));
        randNote();
    }
}

function randNote() {
    note_col = Math.floor(Math.random() * ROW_SIZE);
    createNote(note_col);
}

function createNote(colIndex) {
    let row = document.getElementsByClassName("row")[INIT_ROW];
    let item = row.getElementsByClassName("col")[colIndex];

    item.classList.add("note");

    key = Math.floor(Math.random() * KEY_LENGTH);
    key_html = `<i class="${KEY_LIST[key]} border border-secondary p-1"></i>`;
    item.innerHTML = key_html;

    // Get saved notes or start fresh
    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    // Add this note if it doesn’t already exist
    if (!notes.some(note => note.row === INIT_ROW && note.col === colIndex)) {
        notes.push({ row: INIT_ROW, col: colIndex, key:key_html });
        localStorage.setItem("notes", JSON.stringify(notes));
    }
}

function updateNote(rowIndex, colIndex) {
    const nextRowIndex = rowIndex + 1
    let row = document.getElementsByClassName("row")[rowIndex];
    let item = row.getElementsByClassName("col")[colIndex];
    let nextRow = document.getElementsByClassName("row")[nextRowIndex];
    let nextItem = nextRow.getElementsByClassName("col")[colIndex];
    let key_item = item.innerHTML;

    item.classList.remove("note");
    nextItem.classList.add("note");

    // Get saved notes
    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    // Remove the old note
    notes = notes.filter(note => !(note.row === rowIndex && note.col === colIndex));

    // Add the new note if it’s not already saved
    if (!notes.some(note => note.row === nextRowIndex && note.col === colIndex)) {
        notes.push({ row: nextRowIndex, col: colIndex, key:key_item });
    }

    // Save updates
    localStorage.setItem("notes", JSON.stringify(notes));
}

function increment() {
    let notes = JSON.parse(localStorage.getItem("notes"));
    notes.forEach(note => {
        if (note.row !== END_ROW) {
            updateNote(note.row, note.col);
        }
    });
}

function removeNote(colIndex) {
    let row = document.getElementsByClassName("row")[END_ROW];
    let item = row.getElementsByClassName("col")[colIndex];

    // setTimeout(() => {
        item.classList.remove("note");

        let notes = JSON.parse(localStorage.getItem("notes"));

        // Remove the old note
        notes = notes.filter(note => !(note.row === END_ROW && note.col === colIndex));

        localStorage.setItem("notes", JSON.stringify(notes));
    // }, 300);
}

function clearBoard() {
    localStorage.removeItem("gameState");
    localStorage.removeItem("notes"); // if you also want notes cleared
}

function resetGame() {
    clearBoard();
    window.location.reload();
}

// <------------------------------ Event Listeners --------------------------------->

// Restore saved notes on page load
window.addEventListener("DOMContentLoaded", () => {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.forEach(note => {
        let row = document.getElementsByClassName("row")[note.row];
        if (!row) return; // skip if row doesn’t exist
        let item = row.getElementsByClassName("col")[note.col];
        if (note.row === END_ROW) {
            removeNote(note.col);
        } else {
            item.classList.add("note");
            item.innerHTML = note.key;
        }
    });
});

// Increment Debugger
document.addEventListener("keydown", (event) => {
    const key = event.key;
    
    if (key === " ") {
        increment();
        window.location.reload();
    }
});

startButton.addEventListener("click", () => {
    let gameState = JSON.parse(localStorage.getItem("gameState"));
    if (gameState.started) {
        return;
    }

    window.location.reload();
});

stopButton.addEventListener("click", () => {
    resetGame();
});

document.addEventListener("keydown", (event) => {
    const key = event.key.toLocaleLowerCase();

    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.forEach(note => {
        let row = document.getElementsByClassName("row")[note.row];
        if (!row) return; // skip if row doesn’t exist
        let item = row.getElementsByClassName("col")[note.col];
        if (note.row === END_ROW) {
            if (note.key.includes(key)) {
                item.classList.add("correct");
            }
        }
    });
});



// setInterval(() => {
//     document.addEventListener("keydown", (event) => {
//         const key = event.key.toLocaleLowerCase();

//         let notes = JSON.parse(localStorage.getItem("notes")) || [];
//         notes.forEach(note => {
//             let row = document.getElementsByClassName("row")[note.row];
//             if (!row) return; // skip if row doesn’t exist
//             let item = row.getElementsByClassName("col")[note.col];
//             if (note.row === END_ROW) {
//                 if (note.key.includes(key)) {
//                     item.classList.add("correct");
//                 } else {
//                     item.classList.add("incorrect");
//                 }
//             } 
//         });
//     });
// }, 900);
