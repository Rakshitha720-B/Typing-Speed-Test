// =====================================
// TYPING SPEED TEST APPLICATION
// MEMBER 2 - TYPING TEST DEVELOPER
// =====================================


// FUNCTIONALITY 1: PARAGRAPH SELECTION

const paragraphs = [

    "Technology has changed the way people communicate, learn and work. Computers and smartphones help people access information quickly. Learning new skills and using technology effectively can improve productivity and create better opportunities.",

    "Education plays an important role in building a successful society. Students should develop good learning habits, improve their communication skills and work together to achieve their goals. Continuous learning helps people face future challenges.",

    "Healthy habits are important for maintaining a balanced lifestyle. Regular exercise, nutritious food and sufficient sleep help improve physical and mental health. People should make positive choices to live a healthier and happier life."

];


// GET HTML ELEMENTS

const paragraphElement =
    document.getElementById("paragraph");

const typingArea =
    document.getElementById("typingArea");

const timerElement =
    document.getElementById("timer");

const wpmElement =
    document.getElementById("wpm");

const accuracyElement =
    document.getElementById("accuracy");

const mistakesElement =
    document.getElementById("mistakes");

const paragraphSelect =
    document.getElementById("paragraphSelect");

const timeSelect =
    document.getElementById("timeSelect");

const startBtn =
    document.getElementById("startBtn");

const resetBtn =
    document.getElementById("resetBtn");

const messageElement =
    document.getElementById("message");


// TIMER VARIABLES

let timeLeft = 30;

let timerInterval = null;

let startTime = null;

let testRunning = false;


// DISPLAY SELECTED PARAGRAPH

function displayParagraph() {

    const selectedIndex =
        Number(paragraphSelect.value);

    paragraphElement.textContent =
        paragraphs[selectedIndex];

}


// FUNCTIONALITY 2: TIMER

function startTimer() {

    if (testRunning) {
        return;
    }

    testRunning = true;

    startTime = Date.now();

    timeLeft = Number(timeSelect.value);

    timerElement.textContent = timeLeft;

    timerInterval = setInterval(function () {

        timeLeft--;

        timerElement.textContent = timeLeft;

        updateResults();

        if (timeLeft <= 0) {

            finishTest();

        }

    }, 1000);

}


// FUNCTIONALITY 3: WPM CALCULATION

function calculateWPM() {

    const typedText = typingArea.value;

    const targetText = paragraphElement.textContent;

    let correctCharacters = 0;

    for (
        let i = 0;
        i < Math.min(typedText.length, targetText.length);
        i++
    ) {

        if (typedText[i] === targetText[i]) {

            correctCharacters++;

        }

    }

    let elapsedSeconds = 0;

    if (startTime !== null) {

        elapsedSeconds =
            (Date.now() - startTime) / 1000;

    }

    if (elapsedSeconds <= 0) {

        return 0;

    }

    const elapsedMinutes =
        elapsedSeconds / 60;

    const wpm =
        (correctCharacters / 5) / elapsedMinutes;

    return Math.round(wpm);

}


// FUNCTIONALITY 4: ACCURACY CALCULATION

function calculateAccuracy() {

    const typedText = typingArea.value;

    const targetText = paragraphElement.textContent;

    if (typedText.length === 0) {

        return 0;

    }

    let correctCharacters = 0;

    for (
        let i = 0;
        i < Math.min(typedText.length, targetText.length);
        i++
    ) {

        if (typedText[i] === targetText[i]) {

            correctCharacters++;

        }

    }

    const accuracy =
        (correctCharacters / typedText.length) * 100;

    return accuracy.toFixed(2);

}


// FUNCTIONALITY 5: MISTAKE COUNTING

function calculateMistakes() {

    const typedText = typingArea.value;

    const targetText = paragraphElement.textContent;

    let mistakes = 0;

    for (let i = 0; i < typedText.length; i++) {

        if (
            i >= targetText.length ||
            typedText[i] !== targetText[i]
        ) {

            mistakes++;

        }

    }

    return mistakes;

}


// UPDATE ALL RESULTS

function updateResults() {

    wpmElement.textContent =
        calculateWPM();

    accuracyElement.textContent =
        calculateAccuracy() + "%";

    mistakesElement.textContent =
        calculateMistakes();

}


// FINISH TEST

function finishTest() {

    clearInterval(timerInterval);

    timerInterval = null;

    testRunning = false;

    typingArea.disabled = true;

    updateResults();

    messageElement.textContent =
        "Test completed! Well done!";

}


// START BUTTON

startBtn.addEventListener("click", function () {

    if (timerInterval !== null) {

        return;

    }

    typingArea.disabled = false;

    typingArea.focus();

    startTimer();

    messageElement.textContent =
        "Start typing!";

});


// UPDATE RESULTS WHILE TYPING

typingArea.addEventListener("input", function () {

    updateResults();

    const targetText = paragraphElement.textContent;

    if (typingArea.value.length >= targetText.length) {

        finishTest();

    }

});


// PARAGRAPH SELECTION

paragraphSelect.addEventListener("change", function () {

    resetTest();

    displayParagraph();

});


// TIMER SELECTION

timeSelect.addEventListener("change", function () {

    resetTest();

});


// RESET FUNCTION

function resetTest() {

    clearInterval(timerInterval);

    timerInterval = null;

    testRunning = false;

    startTime = null;

    timeLeft = Number(timeSelect.value);

    timerElement.textContent = timeLeft;

    typingArea.value = "";

    typingArea.disabled = true;

    wpmElement.textContent = "0";

    accuracyElement.textContent = "0%";

    mistakesElement.textContent = "0";

    messageElement.textContent = "";

}


// RESET BUTTON

resetBtn.addEventListener("click", function () {

    resetTest();

});


// INITIALIZE APPLICATION

displayParagraph();

resetTest();