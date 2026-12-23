
document.addEventListener("DOMContentLoaded", function () {

    // GET HTML ELEMENTS
    const paragraphElement = document.getElementById("paragraph");
    const typingArea = document.getElementById("typingArea");

    const timeDisplay = document.getElementById("time");
    const wpmDisplay = document.getElementById("wpm");
    const accuracyDisplay = document.getElementById("accuracy");
    const mistakesDisplay = document.getElementById("mistakes");
    const resultDisplay = document.getElementById("result");

    // CHECK HTML CONNECTION
    if (
        !paragraphElement ||
        !typingArea ||
        !timeDisplay ||
        !wpmDisplay ||
        !accuracyDisplay ||
        !mistakesDisplay ||
        !resultDisplay
    ) {
        console.error("Error: Required HTML elements are missing.");
        return;
    }

    // GET PARAGRAPH
    const paragraph = paragraphElement.innerText
        .replace(/\s+/g, " ")
        .trim();

    let duration = 60;
    let timeLeft = 60;
    let timer = null;
    let started = false;
    let finished = false;
    let startTime = 0;

    // START TEST
    function startTest(seconds) {

        clearInterval(timer);

        duration = seconds;
        timeLeft = seconds;

        started = false;
        finished = false;

        typingArea.value = "";
        typingArea.disabled = false;
        typingArea.maxLength = paragraph.length;

        timeDisplay.innerText = timeLeft;
        wpmDisplay.innerText = 0;
        accuracyDisplay.innerText = 100;
        mistakesDisplay.innerText = 0;
        resultDisplay.innerText = "";

        typingArea.focus();
    }

    // CALCULATE RESULTS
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
            : Math.round(
                (correctCharacters / typed.length) * 100
            );

        let elapsedMinutes = 0;

        if (started) {
            elapsedMinutes =
                (Date.now() - startTime) / 60000;
        }

        const wpm = elapsedMinutes > 0
            ? Math.round(
                (correctCharacters / 5) / elapsedMinutes
            )
            : 0;

        wpmDisplay.innerText = wpm;
        accuracyDisplay.innerText = accuracy;
        mistakesDisplay.innerText = mistakes;
    }

    // UPDATE TIMER
    function updateTimer() {

        if (finished) return;

        const elapsed = Math.floor(
            (Date.now() - startTime) / 1000
        );

        timeLeft = Math.max(0, duration - elapsed);

        timeDisplay.innerText = timeLeft;

        if (timeLeft <= 0) {
            finishTest();
        }
    }

    // FINISH TEST
    function finishTest() {

        if (finished) return;

        finished = true;

        clearInterval(timer);

        calculateResults();

        typingArea.disabled = true;

        resultDisplay.innerText =
            "Test completed! Great work!";
    }

    // TYPING EVENT
    typingArea.addEventListener("input", function () {

        if (finished) return;

        if (!started) {

            started = true;
            startTime = Date.now();

            timer = setInterval(updateTimer, 250);
        }

        calculateResults();

        if (typingArea.value.length >= paragraph.length) {
            finishTest();
        }
    });

    // RESTART TEST
    function resetTest() {

        clearInterval(timer);

        duration = 60;
        timeLeft = 60;

        started = false;
        finished = false;

        typingArea.value = "";
        typingArea.disabled = true;

        timeDisplay.innerText = 60;
        wpmDisplay.innerText = 0;
        accuracyDisplay.innerText = 100;
        mistakesDisplay.innerText = 0;

        resultDisplay.innerText =
            "Select a timer to start a new test.";
    }

    // MAKE FUNCTIONS AVAILABLE TO HTML BUTTONS
    window.startTest = startTest;
    window.resetTest = resetTest;

    // INITIAL SETTINGS
    typingArea.disabled = true;
    timeDisplay.innerText = 60;

});
