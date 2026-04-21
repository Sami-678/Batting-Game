//1) at first we took all the variable on its initial state 

let userName = "";
let selectedTeam = "";
let selectedCoin = "";
let isUserBatting = null;
let totalScore = 0;
let totalwickets = 0;
let target = 0;
let lastWicketFall = null;
let isTakingStance = null;

// 2) then we make another variable and target them using their ids or queryselector 
// also 
//3) get elements from playwrapper using their ids 
const nameWrapper = document.getElementById("name-wrapper");
const nameNextButton = nameWrapper.querySelector("button");
const nameInput = nameWrapper.querySelector("input");

const teamWrapper = document.getElementById("team-wrapper");
const teams = teamWrapper.getElementsByClassName("team");

const tossWrapper = document.getElementById("toss-wrapper");
const coins = tossWrapper.getElementsByClassName("coin");

const battingSelectionWrapper = document.getElementById(
  "batting-selection-wrapper",
);

const battingOptions =
  battingSelectionWrapper.getElementsByClassName("batting-option");

const playWrapper = document.getElementById("play-wrapper");
const playButton = playWrapper.querySelector("#play");
const scoreEl = playWrapper.querySelector("#score");
const wicketEl = playWrapper.querySelector("#wickets");
const targetEl = playWrapper.querySelector("#target");
const typeEl = playWrapper.querySelector("#type");
const teamEl = playWrapper.querySelector("#team");

// 4) make a function which show the user name and in that function after typing the name , we remove the input section by replacing the none class with fle class 
function getUserName() {
  const value = nameInput.value;
  userName = value;
  nameWrapper.remove();
  teamWrapper.classList.replace("none", "flex");
}
// 5) add event when user enter or click on next button , then username must be shown 
nameNextButton.addEventListener("click", getUserName);
// 6) show teams untill any team  got selected 
for (let i = 0; i < teams.length; i++) {
  const team = teams[i];
  team.addEventListener("click", selectTeam);
}
// 7) make a function which confirm the team selection and if yes then proceed to next 
function selectTeam(event) {
  selectedTeam = event.target.innerText;
  const isConfirm = confirm(`Are you sure, You want to select ${selectedTeam}`);
  if (isConfirm) proceedToNextPageThenSelecTeam();
}
// 8) after team selection ,remove the previous page by replacing the class none with flex 
function proceedToNextPageThenSelecTeam() {
  teamWrapper.remove();
  tossWrapper.classList.replace("none", "flex");
}
// 9) show coin untill any coin got selected 
for (let i = 0; i < coins.length; i++) {
  const coin = coins[i];
  coin.addEventListener("click", selectCoin);
}
// 10) coin selection , by making a function and also show the confirmation text 
function selectCoin(event) {
  // 1. Create and play the sound immediately
  const flipSound = new Audio('coin-flipped.mp3'); // Ensure this file name matches your audio file
  flipSound.play();

  selectedCoin = event.target.innerText;
  let selectedSide = event.target.id;

  // 2. Use a tiny timeout (300ms) so the user hears the sound before the confirm box pops up
  setTimeout(() => {
    const isConfirm = confirm(`Are you sure, You want to select ${selectedCoin}`);

    if (isConfirm) {
      const winnerSide = generateCoinResult();
      const isUserWon = winnerSide === selectedSide;

      if (isUserWon) {
        alert("Congrats!!!, You Won the toss");
        proceedToNextPageThenSelectCoin();
      } else {
        alert("You can't even manage to won the toss");
        autoSelectBattingOptionAndProceed();
      }
    }
  }, 300); 
}
// 11) incase if user doesnot won the toss then proceed to batting 
function autoSelectBattingOptionAndProceed() {
  const randomNumber = Math.random();
  const selectedSide = Math.ceil(randomNumber * 2);
  if (selectedSide === 1) {
    isUserBatting = false;
  } else {
    isUserBatting = true;
  }

  tossWrapper.remove();
  showAndUpdatePlay();
  // isUserBatting = selectedSide !== 1
}
// 12) create a function which generate coin result 

function generateCoinResult() {
  const randomNumber = Math.random();
  const side = Math.ceil(randomNumber * 2);
  return side.toString();
}

function proceedToNextPageThenSelectCoin() {
  tossWrapper.remove();
  battingSelectionWrapper.classList.replace("none", "flex");
}

for (let i = 0; i < battingOptions.length; i++) {
  const battingOption = battingOptions[i];
  battingOption.addEventListener("click", selectionOption);
}

function selectionOption(event) {
  const userSelectOptionName = event.target.innerText;
  const userSelectedOption = event.target.id;

  const isUserConfirmed = confirm(
    `Are you sure, you want to ${userSelectOptionName}`,
  );

  if (!isUserConfirmed) return;

  if (userSelectedOption === "batting") {
    isUserBatting = true;
  } else {
    isUserBatting = false;
  }

  battingSelectionWrapper.remove();
  showAndUpdatePlay();
}

function showAndUpdatePlay() {
  let type = "";
  if (isUserBatting) type = "Batting";
  else type = "Bowling";

  const nameEl = playWrapper.querySelector("#name");
  nameEl.innerText = `${userName}`;

  typeEl.innerText = `You're ${type}`;
  teamEl.innerText = `${selectedTeam} vs AI`;
  playWrapper.classList.replace("none", "block");
}

const attemp = [
  "score",
  "score",
  "wicket",
  "score",
  "score",
  "wicket",
  // "score",
  // "score",
];
const subAttempts = {
  score: [0, 1, 2, 3, 4, 5, 6],
  wicket: [
    "LBW",
    "Caught Behind",
    "Caught Out",
    "Bowled",
    "Run out",
    "Hit Wickets",
    "Stump Out",
  ],
};
playButton.addEventListener("click", function () {
// COMMENT THIS OUT:
// document.addEventListener("keypress", playAttempt); 

// REPLACE WITH THE MOBILE-AWARE LOGIC:
const isMobile = window.matchMedia("(max-width: 768px)").matches;
if (isMobile) {
    document.addEventListener("pointerdown", playAttempt);
} else {
    document.addEventListener("keypress", playAttempt);
}
  playButton.remove();
  lastWicketFall = new Date();
  isTakingStance = true;
});

function playAttempt(event) {
  console.log(event);
// COMMENT THESE LINES OUT:
// // const isSpacePressed = event.keyCode === 32;
//  //if (!isSpacePressed) return;

// REPLACE WITH THIS (Handles both):
const isKeyboard = event.type === "keypress";
if (isKeyboard && event.keyCode !== 32) return; 
if (isKeyboard && event.keyCode === 32) event.preventDefault();
  const currentTime = new Date();
  const ctInMs = currentTime.getTime();
  const lwfInMs = lastWicketFall.getTime();
  const diff = ctInMs - lwfInMs;
  const isTimeout = diff >= 5000;
  console.log(isTimeout, diff);
  if (isTimeout && isTakingStance) {
    updateWicket("Timeout");

    return;
  }

  const randomNumerForAttempt = Math.random();
  const parentAttempInd = Math.floor(randomNumerForAttempt * attemp.length);

  const parentAttempt = attemp[parentAttempInd];
  const isScore = parentAttempt === "score";

  if (isScore) {
    updateScore();
  } else {
    updateWicket();
  }
}
// ------------------------new code-------------------------------


function updateScore() {
  isTakingStance = false;

  const scoreTypes = subAttempts.score;
  const randomNumber = Math.random();
  const scoreIndex = Math.floor(randomNumber * 7);
  const score = scoreTypes[scoreIndex];

  // REMOVED ALERTS FROM HERE TO PREVENT BROWSER FREEZING
  console.log(isUserBatting ? `You scored: ${score}` : `AI scored: ${score}`);

  totalScore += score;
  scoreEl.innerText = totalScore;

  if (target && totalScore >= target) {
    showFinalResult(isUserBatting);
  }
}


function showFinalResult(isWin) {
// INSTEAD OF THIS:
// document.removeEventListener("keypress", playAttempt);

//USE THIS:
stopGame();

  // Hide the game UI
  playWrapper.style.display = "none";

  // Show the result container
  const resultContainer = document.querySelector(".show-result");
  resultContainer.style.display = "block";

  if (isWin) {
    document.getElementById("won").style.display = "block";
    document.getElementById("loss").style.display = "none"; // Hide loss just in case
  } else {
    document.getElementById("loss").style.display = "block";
    document.getElementById("won").style.display = "none"; // Hide won just in case
  }
}





// -------------------------------------New Code--------------------------------------
// ... (Initial variables and wrappers remain the same)

// 1. We keep your existing setup until we reach the playButton listener...

playButton.addEventListener("click", function () {
  // --- CHANGE START: Check for mobile vs desktop ---
  const isMobile = window.matchMedia("(max-width: 768px)").matches;

  if (isMobile) {
    // On mobile, tap anywhere on the screen to play
    document.addEventListener("pointerdown", playAttempt);
  } else {
    // INSTEAD OF THIS:
// //document.removeEventListener("keypress", playAttempt);

// //USE THIS:
// stopGame();
  }
  // --- CHANGE END ---

  playButton.remove();
  lastWicketFall = new Date();
  isTakingStance = true;
});

function playAttempt(event) {
  // --- CHANGE START: Logic to handle both Tap and Space ---
  // If it's a keyboard event, check for space (keyCode 32)
  // If it's a pointer event (touch/click), we allow it through
  const isKeyboard = event.type === "keypress";
  const isSpacePressed = isKeyboard && event.keyCode === 32;

  // If it's keyboard but NOT space, do nothing
  if (isKeyboard && !isSpacePressed) return;

  // Prevent screen scrolling when space is pressed
  if (isSpacePressed) event.preventDefault();
  // --- CHANGE END ---

  const currentTime = new Date();
  const ctInMs = currentTime.getTime();
  const lwfInMs = lastWicketFall.getTime();
  const diff = ctInMs - lwfInMs;
  const isTimeout = diff >= 5000;

  if (isTimeout && isTakingStance) {
    updateWicket("Timeout");
    return;
  }

  const randomNumerForAttempt = Math.random();
  const parentAttempInd = Math.floor(randomNumerForAttempt * attemp.length);
  const parentAttempt = attemp[parentAttempInd];
  const isScore = parentAttempt === "score";

  if (isScore) {
    updateScore();
  } else {
    updateWicket();
  }
}

function updateWicket(externalWicket) {
  // //... (Existing wicket logic)
  if (!externalWicket) {
    const wicketTypes = subAttempts.wicket;
    const randomNumber = Math.random();
    const wicketIndex = Math.floor(randomNumber * wicketTypes.length);
    const wicket = wicketTypes[wicketIndex];
    // Removed alert, using console for debugging
    console.log(`Wicket Out: ${wicket}`);
  } else {
    console.log(`Wicket Out: ${externalWicket}`);
  }

  totalwickets++;
  wicketEl.innerText = totalwickets;

  if (totalwickets === 10) {
    if (isUserBatting) {
      if (!target) {
        // End of 1st innings
        isUserBatting = false;
        target = totalScore + 1;
        targetEl.innerText = target;
        typeEl.innerText = "You're Bowling";
      } else {
        // Game Over - User Loss
        stopGame(); // Custom function to remove listeners
        showFinalResult(false);
      }
    } else {
      if (!target) {
        // End of 1st innings
        target = totalScore + 1;
        targetEl.innerText = target;
        isUserBatting = true;
        typeEl.innerText = "You're Batting";
      } else {
        // Game Over - User Win
        stopGame(); // Custom function to remove listeners
        showFinalResult(true);
      }
    }
    // Resetting scores
    totalwickets = 0;
    totalScore = 0;
    scoreEl.innerText = 0;
    wicketEl.innerText = 0;
  }
  lastWicketFall = new Date();
  isTakingStance = true;
}

// --- NEW HELPER FUNCTION: Clean up listeners when game stops ---
function stopGame() {
  document.removeEventListener("keypress", playAttempt);
  document.removeEventListener("pointerdown", playAttempt);
}

function showFinalResult(isWin) {
  stopGame(); // Ensure listeners are gone

  playWrapper.style.display = "none";
  const resultContainer = document.querySelector(".show-result");
  resultContainer.style.display = "block";

  if (isWin) {
    document.getElementById("won").style.display = "block";
    document.getElementById("loss").style.display = "none";
  } else {
    document.getElementById("loss").style.display = "block";
    document.getElementById("won").style.display = "none";
  }
}
