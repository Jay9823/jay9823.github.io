/* jshint esversion: 6 */
const page1btn = document.querySelector("#page1btn");
const page2btn = document.querySelector("#page2btn");
const page3btn = document.querySelector("#page3btn");
const page4btn = document.querySelector("#page4btn");
const page5btn = document.querySelector("#page5btn");


const allpages = document.querySelectorAll(".page");

function hideall() {
    for (let onepage of allpages) {
        onepage.style.display = "none";
    }
}

function show(pgno) {
    hideall();

    document.querySelector("#page" + pgno).style.display = "block";
}

page1btn.addEventListener("click", function () {
    show(1);
});

page2btn.addEventListener("click", function () {
    show(2);
});

page3btn.addEventListener("click", function () {
    show(3);
});

page4btn.addEventListener("click", function () {
    show(4);
});

page5btn.addEventListener("click", function () {
    show(5);
});




// Hamburger menu
const hamBtn = document.querySelector("#hamIcon");
const menuItemsList = document.querySelector("nav ul");

hamBtn.addEventListener("click", function () {

    menuItemsList.classList.toggle("menuShow");

   if(menuItemsList.classList.contains("menuShow")){
    hamBtn.innerHTML = "✕";
    }
    else{
    hamBtn.innerHTML = "☰";
}

});

const submitQuiz = document.querySelector("#submitQuiz");
const resetQuiz = document.querySelector("#resetQuiz");

resetQuiz.addEventListener("click", resetQuizFunction);
//quiz

submitQuiz.addEventListener("click", checkQuiz);

function checkQuiz() {

    var score = 0;

    var quizForm = document.querySelector("#quizForm");
    var formData = new FormData(quizForm);

    // Check if every question is answered FIRST
    if (
        formData.get("q1") == null ||
        formData.get("q2") == null ||
        formData.get("q3") == null ||
        formData.get("q4") == null ||
        formData.get("q5") == null
    ) {
        alert("Please answer all questions before submitting.");
        return;
    }

    // THEN calculate the score
    if (formData.get("q1") == "a") {
        score++;
    }

    if (formData.get("q2") == "a") {
        score++;
    }

    if (formData.get("q3") == "a") {
        score++;
    }

    if (formData.get("q4") == "a") {
        score++;
    }

    if (formData.get("q5") == "c") {
        score++;
    }

    var result = document.querySelector("#quizResult");

    if (score == 5) {

        result.style.color = "green";
        result.innerHTML =
            "Excellent! You scored 5 / 5 (100%)<br><br>";

    }
    else if (score >= 3) {

        result.style.color = "orange";
        result.innerHTML =
            "Good Job! You scored " +
            score + " / 5 (" +
            score * 20 + "%)<br><br>";

    }
    else {

        result.style.color = "red";
        result.innerHTML =
            "Keep Learning! You scored " +
            score + " / 5 (" +
            score * 20 + "%)<br><br>";

    }

    result.innerHTML +=
        "<strong>Correct Answers:</strong><br>" +
        "✔ Q1 - PCB<br>" +
        "✔ Q2 - Stabilizers<br>" +
        "✔ Q3 - Linear<br>" +
        "✔ Q4 - Hot-swappable<br>" +
        "✔ Q5 - 2010s";

    submitQuiz.disabled = true;

}
function resetQuizFunction(){

    var answers = document.querySelectorAll('input[type="radio"]');

    for(var i = 0; i < answers.length; i++){

        answers[i].checked = false;

    }

    submitQuiz.disabled = false;

    var result = document.querySelector("#quizResult");

    result.textContent = "";
    result.style.color = "black";

}
var selectedPart = "";
var stage = 0;


var keyboardImage = document.querySelector("#keyboardImage");
var keyboardParts = document.querySelector("#keyboardParts");
var partButtons = document.querySelectorAll(".partBtn");
var message = document.querySelector("#gameMessage");
var resetGame = document.querySelector("#resetGame");
var spacebarSound = document.querySelector("#spacebarSound");
var movingPart = document.querySelector("#movingPart");
var gameProgress = document.querySelector("#gameProgress");
var gameTimerText = document.querySelector("#gameTimer");
var mistakeCount = document.querySelector("#mistakeCount");
var gameResult = document.querySelector("#gameResult");

var partPosition = 0;
var partTimer;

var gameTime = 0;
var gameTimer = null;
var mistakes = 0;

show(1);
updateNextButton();

keyboardImage.addEventListener("click", keyboardAreaClick);
keyboardParts.addEventListener("click", selectPart);
resetGame.addEventListener("click", resetKeyboardGame);

function startGameTimer(){

    if(gameTimer == null && stage < 6){

        gameTimer = setInterval(function(){

            gameTime++;

            gameTimerText.textContent =
                "Time: " + gameTime + " seconds";

        }, 1000);

    }

}
function selectPart(event){

    if(event.target.classList.contains("partBtn")){

        startGameTimer();

        selectedPart = event.target.textContent.trim();

        message.textContent =
        selectedPart + " selected. Now click the keyboard area.";

    }

}
function keyboardAreaClick(){

    if(stage == 6){

        playKeyboardSound();
    }
    else{

        placePart();
    }
}
function playKeyboardSound(){

    spacebarSound.currentTime = 0;
    spacebarSound.play();


}
function placePart(){

    if(selectedPart == ""){

        message.textContent = "Please select a part first.";

    }
    else if(stage == 0 && selectedPart == "Case"){

        stage++;
        keyboardImage.src = "images/keyboard1.png";
        finishPlacement("Case");

    }
    else if(stage == 1 && selectedPart == "PCB"){

        stage++;
        keyboardImage.src = "images/keyboard2.png";
        finishPlacement("PCB");

    }
    else if(stage == 2 && selectedPart == "Plate"){

        stage++;
        keyboardImage.src = "images/keyboard3.png";
        finishPlacement("Plate");

    }
    else if(stage == 3 && selectedPart == "Stabilizers"){

        stage++;
        keyboardImage.src = "images/keyboard4.png";
        finishPlacement("Stabilizers");

    }
    else if(stage == 4 && selectedPart == "Switches"){

        stage++;
        keyboardImage.src = "images/keyboard5.png";
        finishPlacement("Switches");

    }
    else if(stage == 5 && selectedPart == "Keycaps"){

    stage++;
    keyboardImage.src = "images/keyboard6.png";
    keyboardImage.classList.add("keyboardComplete");
    finishPlacement("Keycaps");

    clearInterval(gameTimer);
    gameTimer = null;

    showStarRating();

    message.textContent = "Keyboard complete! Great job!";
    updateNextButton();

    setTimeout(showCompleteMessage, 2000);

}
    else{

        mistakes++;

        mistakeCount.textContent =
        "Mistakes: " + mistakes;

        message.textContent =
        "That is not the correct next part!";


    }

}
function showStarRating(){

    if(mistakes == 0 && gameTime <= 30){

        gameResult.textContent =
            "Perfect Build! " +
            gameTime + " seconds with no mistakes.";

    }
    else if(mistakes <= 2 && gameTime <= 60){

        gameResult.textContent =
            "Good Build! " +
            gameTime + " seconds with " +
            mistakes + " mistake(s).";

    }
    else{

        gameResult.textContent =
            "Build Complete! " +
            gameTime + " seconds with " +
            mistakes + " mistake(s).";

    }

}
function finishPlacement(partName){
    
    animatePart(partName);

    for(var i = 0; i < partButtons.length; i++){

        if(partButtons[i].textContent.trim() == partName){

            partButtons[i].disabled = true;

        }

    }

    selectedPart = "";

    gameProgress.textContent = "Progress: " + stage + " / 6";

    updateNextButton();

    if(stage < 6){

        message.textContent =
            partName + " installed correctly! Select the next part.";

    }

}

function resetKeyboardGame(){

    selectedPart = "";
    stage = 0;

    gameProgress.textContent = "Progress: 0 / 6";

    clearInterval(gameTimer);
    gameTimer = null;

    gameTime = 0;
    mistakes = 0;

    gameTimerText.textContent = "Time: 0 seconds";
    mistakeCount.textContent = "Mistakes: 0";
    gameResult.textContent = "";

    clearInterval(partTimer);
    movingPart.style.display = "none";
    partPosition = 0;

    keyboardImage.src = "images/keyboard0.png";
    keyboardImage.classList.remove("keyboardComplete");

    message.textContent =
        "Select the Case, then click the keyboard area.";

    for(var i = 0; i < partButtons.length; i++){

        partButtons[i].disabled = false;

    }

    updateNextButton();
}
function updateNextButton(){

    for(var i = 0; i < partButtons.length; i++){

        partButtons[i].classList.remove("nextPart");

    }

    if(stage < 6){

        partButtons[stage].classList.add("nextPart");

    }

}
function showCompleteMessage(){

    message.textContent =
    "Try clicking the keyboard to hear how it sounds!";

}
function animatePart(partName){

    partPosition = -120;

    if(partName == "Case"){

        movingPart.src = "images/case1.png";

    }
    else if(partName == "PCB"){

        movingPart.src = "images/pcb1.png";

    }
    else if(partName == "Plate"){

        movingPart.src = "images/plate1.png";

    }
    else if(partName == "Stabilizers"){

        movingPart.src = "images/stab1.png";

    }
    else if(partName == "Switches"){

        movingPart.src = "images/switches1.png";

    }
    else if(partName == "Keycaps"){

        movingPart.src = "images/keycaps1.png";

    }

    movingPart.alt = partName;

    movingPart.style.top = partPosition + "px";
    movingPart.style.display = "block";

    clearInterval(partTimer);

    partTimer = setInterval(movePart, 20);
}
function movePart(){

    partPosition = partPosition + 5;

    movingPart.style.top = partPosition + "px";

    if(partPosition >= 120){

        clearInterval(partTimer);

        movingPart.style.display = "none";

    }
}
