
document.addEventListener("DOMContentLoaded", function () {

    const paragraphElement = document.getElementById("paragraph");
    const typingArea = document.getElementById("typingArea");

    if (!paragraphElement || !typingArea) {
        console.error("Typing HTML elements not found!");
        return;
    }

    const paragraph = paragraphElement.innerText
        .replace(/\s+/g, " ")
        .trim();

    let duration = 60;
    let timeLeft = 60;
    let timer = null;
    let started = false;
    let finished = false;
    let startTime = 0;

    const timeDisplay = document.getElementById("time");
    const wpmDisplay = document.getElementById("wpm");
    const accuracyDisplay = document.getElementById("accuracy");
    const mistakesDisplay = document.getElementById("mistakes");
    const resultDisplay = document.getElementById("result");

    function startTest(seconds) {

        clearInterval(timer);

        duration = seconds;
        timeLeft = seconds;

        started = false;
        finished = false;

        typingArea.value = "";
        typingArea.disabled = false;
        typingArea.focus();

        timeDisplay.innerText = timeLeft;
        wpmDisplay.innerText = 0;
        accuracyDisplay.innerText = 100;
        mistakesDisplay.innerText = 0;
        resultDisplay.innerText = "";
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
            : Math.round(
                (correctCharacters / typed.length) * 100
            );

        const elapsedMinutes = Math.max(
            (Date.now() - startTime) / 60000,
            1 / 60
        );

        const wpm = Math.round(
            (correctCharacters / 5) / elapsedMinutes
        );

        wpmDisplay.innerText = wpm;
        accuracyDisplay.innerText = accuracy;
        mistakesDisplay.innerText = mistakes;
    }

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

    function finishTest() {

        if (finished) return;

        finished = true;

        clearInterval(timer);

        calculateResults();

        typingArea.disabled = true;

        timeDisplay.innerText = timeLeft;

        resultDisplay.innerText =
            "Test completed! Great work!";
    }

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
        resultDisplay.innerText = "";
    }

    // Make functions accessible to HTML buttons
    window.startTest = startTest;
    window.resetTest = resetTest;

    resetTest();

    console.log("TypeStar JavaScript connected successfully!");

});
