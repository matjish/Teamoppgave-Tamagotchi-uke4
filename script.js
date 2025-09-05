let food = 100;
let water = 100;
let energy = 100;
let play = 100;


let app = document.getElementById('app').innerHTML

function showView(){

    document.getElementById('app').innerHTML = /*HTML*/ `
    
 
    <div id="title">
    <h1>Challenge Gotchi</h1>
    </div>
    
    <div class="allStats">
    <div id="foodDiv">Food: ${food}</div>
    <div id="WaterDiv">Water: ${water}</div>
    <div id="EnergyDiv">Energy: ${energy}</div>
    <div id="PlayDiv">Play: ${play}</div>
    </div>

    <div class="progress-bar">
        <progress id="foodBar" max="100" value="${food}"> </progress>
        <progress id="waterBar" max="100" value="${water}"> </progress>
        <progress id="energyBar" max="100" value="${energy}"> </progress>
        <progress id="playBar" max="100" value="${play}"> </progress>
    </div>

    
    <div>
        <br>
        <br>
        <br>
        <br>
    </div>
    
    <div class="buttons">
    
        <button id="feedButton" onclick="feedButton()">Give Food 🍎</button>
        <button id="waterButton" onclick="waterButton()">Give Water 💧</button>
        <button id="energyButton" onclick="energyButton()">Put to sleep 💤</button>
        <button id="playButton" onclick="playButton()">Play ⚽</button>

    </div>

    <audio controls hidden>
    <source src="HOVED.mp3" type="audio/mpeg">
  </audio>

    `
}

function playButton(){
    if (play > 0) play += 10;
    showView();
}

function feedButton() {
    if (food > 0) food += 10;
    showView();
}

function waterButton() {
    if (water > 0) water += 10;
    showView();
}

function energyButton() {
    if (energy > 0) energy += 10;
    showView();
}


let counterInterval;

function tellNed() {
    const foodRandom = Math.floor(Math.random() * (15 - 5 + 5));
    if (food > 0) food -= foodRandom;

    const energyRandom = Math.floor(Math.random() * (15 - 5 + 5));
    if (energy > 0) energy -= energyRandom; 
    
    const playRandom = Math.floor(Math.random() * (15 - 5 + 5));
    if (play > 0) play -= playRandom;
    
    const waterRandom = Math.floor(Math.random() * (15 - 5 + 5));
    if (water > 0) water -= waterRandom;

    if (food <= 0 || water <= 0 || energy <=0 || play <=0) {
        clearInterval(counterInterval);
        showGameOver();
    }

    showView();
}

counterInterval = setInterval(tellNed, 1000);


function checkGameOver() {
    if (food <= 0 || water <= 0 || energy <=0 || play <=0) { 
        showGameOver();
    }
    showView();
    console.log(checkGameOver)
}

function showGameOver() {
    document.getElementById("app").style.display = "none";
    document.getElementById("gameOverScreen").style.display = "block";
}

function restart() {

    food = 100;
    water = 100;
    energy = 100;
    play = 100;

    document.getElementById("gameOverScreen").style.display ="none";
    document.getElementById("app").style.display = "block";
    showView();

    counterInterval = setInterval(tellNed, 1000);
}

function restartExtremeMode() {

    food = 100;
    water = 100;
    energy = 100;
    play = 100;

    document.getElementById("gameOverScreen").style.display ="none";
    document.getElementById("app").style.display = "block";
    showView();

    counterInterval = setInterval(tellNed, 500);
}

function restartRelaxed() {

    food = 100;
    water = 100;
    energy = 100;
    play = 100;

    document.getElementById("gameOverScreen").style.display ="none";
    document.getElementById("app").style.display = "block";
    showView();

    counterInterval = setInterval(tellNed, 2000);
}

showView();

/*/ alt med musikk (uferdig) /*/

