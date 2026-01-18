const frequency = document.getElementById("frequency");
const signalStrength = document.getElementById("signalStrength");
const scanBtn = document.getElementById("scanBtn");
const choices = document.getElementById("choices");
const storyText = document.getElementById("storyText");
const progress = document.getElementById("progress");
const fade = document.getElementById("fade");

const phases = [
  { name: "Abandoned City", signal: "If anyone hears this... we tried." },
  { name: "Hospital", signal: "There were too many... we failed." },
  { name: "Subway Station", signal: "Emergency broadcast looping forever." }
];

let currentPhase = Number(localStorage.getItem("phase")) || 0;
let decisions = JSON.parse(localStorage.getItem("decisions")) || {
  save: 0,
  erase: 0,
  transmit: 0
};

updateUI();

// Signal meter
frequency.addEventListener("input", () => {
  signalStrength.textContent = `Signal: ${frequency.value}%`;
});

// Scan
scanBtn.addEventListener("click", () => {
  const value = frequency.value;

  if (value > 60 && value < 80) {
    playSound("signal");
    glitch();
    vibrate();

    storyText.textContent = phases[currentPhase].signal;
    choices.classList.remove("hidden");
  } else {
    playSound("static");
    storyText.textContent = "Only static. Silence remains.";
    choices.classList.add("hidden");
  }
});

// Choice
function makeChoice(choice) {
  decisions[choice]++;
  saveGame();

  choices.classList.add("hidden");
  storyText.textContent = {
    save: "Signal preserved.",
    erase: "Signal erased.",
    transmit: "Signal transmitted."
  }[choice];

  frequency.value = 0;
  signalStrength.textContent = "Signal: 0%";

  fadeOut(() => nextPhase());
}

// Phase progression
function nextPhase() {
  currentPhase++;

  if (currentPhase < phases.length) {
    saveGame();
    updateUI();
    fadeIn();
  } else {
    showEnding();
  }
}

// Ending
function showEnding() {
  let ending = "";

  if (decisions.save > decisions.erase && decisions.save > decisions.transmit)
    ending = "HOPE: The signals start a new beginning.";
  else if (decisions.erase > decisions.save)
    ending = "ERASURE: Silence becomes permanent.";
  else if (decisions.transmit > decisions.save)
    ending = "ENDLESS ECHO: The world loops forever.";
  else
    ending = "ARCHIVED SILENCE: Everything is stored, unheard.";

  storyText.textContent = ending;
  scanBtn.disabled = true;
  localStorage.clear();
}

// UI update
function updateUI() {
  progress.textContent = `Location ${currentPhase + 1} / ${phases.length}`;
  storyText.textContent = `Location: ${phases[currentPhase].name}`;
}

// Save
function saveGame() {
  localStorage.setItem("phase", currentPhase);
  localStorage.setItem("decisions", JSON.stringify(decisions));
}

// Effects
function playSound(type) {
  const el = document.getElementById(type + "Sound");
  el.currentTime = 0;
  el.play();
}

function glitch() {
  game.classList.add("glitch");
  setTimeout(() => game.classList.remove("glitch"), 300);
}

function vibrate() {
  if (navigator.vibrate) navigator.vibrate(100);
}

function fadeOut(callback) {
  fade.style.opacity = 1;
  setTimeout(callback, 1500);
}

function fadeIn() {
  fade.style.opacity = 0;
}