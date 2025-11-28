
if (!localStorage.getItem("score")) {
    localStorage.setItem("score", 0);
}

function checkAnswer(isCorrect, nextPage) {
    if (isCorrect) {
        let score = parseInt(localStorage.getItem("score"));
        localStorage.setItem("score", score + 1);
    }

    window.location.href = nextPage; 
}

function loadProgress(currentStep, totalSteps) {
    const bar = document.getElementById("progress-bar");
    const percent = (currentStep / totalSteps) * 100;
    bar.style.width = percent + "%";
}

function showFinalScore() {
    document.getElementById("final-score").innerText =
        localStorage.getItem("score") + " / 6";
    localStorage.removeItem("score");
}
