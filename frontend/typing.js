
const paragraph = document.getElementById("paragraph").innerText
    .replace(/\s+/g, " ").trim();

const typingArea = document.getElementById("typingArea");

let duration = 60;
let timeLeft = 60;
let timer = null;
let started = false;
let finished = false;
let startTime = 0;

function startTest(seconds) {
    clearInterval(timer);

    duration = seconds;
    timeLeft = seconds;
    started = false;
    finished = false;

    typingArea.value = "";
    typingArea.disabled = false;
    typingArea.focus();

    document.getElementById("time").innerText = timeLeft;
    document.getElementById("wpm").innerText = 0;
    document.getElementById("accuracy").innerText = 100;
    document.getElementById("mistakes").innerText = 0;
    document.getElementById("result").innerText = "";
}

typingArea.addEventListener("input", function () {

    if (finished) return;

    if (!started) {
        started = true;
        startTime = Date.now();

        timer = setInterval(updateTimer, 1000);
    }

    calculateResults();

    if (typingArea.value.length >= paragraph.length) {
        finishTest();
    }
});

function updateTimer() {

    if (finished) return;

    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    timeLeft = Math.max(0, duration - elapsed);

    document.getElementById("time").innerText = timeLeft;

    if (timeLeft <= 0) {
        finishTest();
    }
}

function calculateResults() {

    const typed = typingArea.value;
    let mistakes = 0;

    for (let i = 0; i < typed.length; i++) {
        if (typed[i] !== paragraph[i]) {
            mistakes++;
        }
    }

    const correctCharacters = typed.length - mistakes;

    const accuracy = typed.length === 0
        ? 100
        : Math.round((correctCharacters / typed.length) * 100);

    const elapsedMinutes = Math.max(
        (Date.now() - startTime) / 60000,
        1 / 60
    );

    const wpm = Math.round(
        (correctCharacters / 5) / elapsedMinutes
    );

    document.getElementById("wpm").innerText = wpm;
    document.getElementById("accuracy").innerText = accuracy;
    document.getElementById("mistakes").innerText = mistakes;
}

function finishTest() {

    if (finished) return;

    finished = true;
    clearInterval(timer);

    calculateResults();

    typingArea.disabled = true;

    document.getElementById("time").innerText = timeLeft;

    document.getElementById("result").innerText =
        "Test completed! Great work!";
}

function resetTest() {
    clearInterval(timer);

    duration = 60;
    timeLeft = 60;
    started = false;
    finished = false;

    typingArea.value = "";
    typingArea.disabled = true;

    document.getElementById("time").innerText = 60;
    document.getElementById("wpm").innerText = 0;
    document.getElementById("accuracy").innerText = 100;
    document.getElementById("mistakes").innerText = 0;
    document.getElementById("result").innerText = "";
}
