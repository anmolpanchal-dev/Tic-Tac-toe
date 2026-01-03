let playerName = [];
let boxes = document.querySelectorAll(".buttons");
let reset = document.querySelector('#resetBtn');
let inputName = document.querySelector('#ip1');
let addBtn = document.querySelector('#addBtn');
let inputWarn = document.querySelector('#inputWarn');
let playingMsg = document.querySelector('#playingMsg');

let warn = document.querySelector('#Warn');
let warn1 = document.querySelector('#warn1');
let warn2 = document.querySelector('#Warn2');

let count = 0;
let canGameStart = false;

boxes.forEach((box, index) => {
    box.id = `box-${index}`;
});
function addPlayerName() {
    let name = inputName.value.trim();

    if (name === '') {
        inputWarn.innerText = "Player's name required";
        return;
    }

    if (playerName.length < 2) {
        playerName.push(name);
        warn.innerText = `Player 1: ${playerName[0]} (X)  vs  Player 2: ${playerName[1] ? playerName[1] : '...' } (O)`;
        inputName.value = '';
        inputWarn.innerText = '';
    }

    if (playerName.length === 2) {
        canGameStart = true;
        playingMsg.innerText = "Start Playing";
        playingMsg.style.color = 'green';
        addBtn.disabled = true;
    }
}

addBtn.addEventListener('click', addPlayerName);

function result() {
    let box0 = document.getElementById('box-0').innerText;
    let box1 = document.getElementById('box-1').innerText;
    let box2 = document.getElementById('box-2').innerText;
    let box3 = document.getElementById('box-3').innerText;
    let box4 = document.getElementById('box-4').innerText;
    let box5 = document.getElementById('box-5').innerText;
    let box6 = document.getElementById('box-6').innerText;
    let box7 = document.getElementById('box-7').innerText;
    let box8 = document.getElementById('box-8').innerText;

    if (
        (box0==='X' && box1==='X' && box2==='X') ||
        (box3==='X' && box4==='X' && box5==='X') ||
        (box6==='X' && box7==='X' && box8==='X') ||
        (box0==='X' && box3==='X' && box6==='X') ||
        (box1==='X' && box4==='X' && box7==='X') ||
        (box2==='X' && box5==='X' && box8==='X') ||
        (box0==='X' && box4==='X' && box8==='X') ||
        (box2==='X' && box4==='X' && box6==='X')
    ) {
        warn.innerText = playerName[0] + " Wins 🎉";
        warn2.innerText = playerName[1] + " Loss";
        return true;
    }

    if (
        (box0==='O' && box1==='O' && box2==='O') ||
        (box3==='O' && box4==='O' && box5==='O') ||
        (box6==='O' && box7==='O' && box8==='O') ||
        (box0==='O' && box3==='O' && box6==='O') ||
        (box1==='O' && box4==='O' && box7==='O') ||
        (box2==='O' && box5==='O' && box8==='O') ||
        (box0==='O' && box4==='O' && box8==='O') ||
        (box2==='O' && box4==='O' && box6==='O')
    ) {
        warn.innerText = playerName[1] + " Wins 🎉";
        warn2.innerText = playerName[0] + " Loss";
        return true;
    }

    if (
        box0 && box1 && box2 &&
        box3 && box4 && box5 &&
        box6 && box7 && box8
    ) {
        warn1.innerText = "It's a Tie 🤝";
        return true;
    }

    return false;
}

function countUpdate(box) {

    if (!canGameStart) {
        warn1.innerText = "Enter players name first";
        return;
    }

    if (box.innerText !== '') {
        warn1.innerText = "Field already filled";
        return;
    }

    warn1.innerText = '';
    box.innerText = count % 2 === 0 ? 'X' : 'O';
    count++;

    if (result()) {
        boxes.forEach(b => b.disabled = true);
    }
}

reset.addEventListener('click', () => {
    boxes.forEach(b => {
        b.innerText = '';
        b.disabled = false;
    });

    warn.innerText = '';
    warn1.innerText = '';
    warn2.innerText = '';
    count = 0;
});

boxes.forEach(box => {
    box.addEventListener('click', () => {
        countUpdate(box);
    });
});
