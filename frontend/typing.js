```javascript
const paragraph = document.getElementById("paragraph").innerText.trim();

let timeLeft = 60;
let timer = null;
let started = false;

const typingArea = document.getElementById("typingArea");

function startTest(seconds) {
    clearInterval(timer);

    timeLeft = seconds;
    started = false;

    typingArea.value = "";
    typingArea.disabled = false;
    typingArea.focus();

    document.getElementById("time").innerText = timeLeft;
    document.getElementById("wpm").innerText = 0;
    document.getElementById("accuracy").innerText = 100;
    document.getElementById("mistakes").innerText = 0;
}

typingArea.addEventListener("input", function () {

    if (!started) {
        started = true;

        timer = setInterval(() => {
            timeLeft--;
            document.getElementById("time").innerText = timeLeft;

            calculateResults();

            if (timeLeft <= 0) {
                clearInterval(timer);
                typingArea.disabled = true;
                calculateResults();
                alert("Test completed!");
            }
        }, 1000);
    }

    calculateResults();
});

function calculateResults() {

    const typedText = typingArea.value;

    let mistakes = 0;

    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] !== paragraph[i]) {
            mistakes++;
        }
    }

    const correctCharacters = typedText.length - mistakes;
    const elapsedTime = Math.max(1, (Number(document.getElementById("time").innerText) === 0
        ? 1
        : getSelectedDuration() - timeLeft));

    const wpm = Math.round((correctCharacters / 5) / (elapsedTime / 60));
    const accuracy = typedText.length === 0
        ? 100
        : Math.round((correctCharacters / typedText.length) * 100);

    document.getElementById("wpm").innerText = Math.max(0, wpm);
    document.getElementById("accuracy").innerText = accuracy;
    document.getElementById("mistakes").innerText = mistakes;
}

let selectedDuration = 60;

function getSelectedDuration() {
    return selectedDuration;
}

// Select test duration
const originalStartTest = startTest;

startTest = function(seconds) {
    selectedDuration = seconds;
    originalStartTest(seconds);
};

function resetTest() {
    clearInterval(timer);
    started = false;
    typingArea.value = "";
    typingArea.disabled = true;

    timeLeft = selectedDuration;

    document.getElementById("time").innerText = timeLeft;
    document.getElementById("wpm").innerText = 0;
    document.getElementById("accuracy").innerText = 100;
    document.getElementById("mistakes").innerText = 0;
}
```