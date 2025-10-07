const challenges = [
  "Menj ki 15 percre a friss levegőre!",
  "Rajzolj valamit a kedvenc állatodról!",
  "Olvass el 5 oldalt egy könyvből!",
  "Játssz társasjátékot a családoddal!",
  "Írj egy rövid viccet a füzetedbe!",
  "Segíts otthon valamiben 10 percig!",
  "Hívj fel egy barátot, és beszélgess vele!"
];

const offlineIdeas = [
  "🌳 Sétálj egyet a parkban!",
  "🎵 Hallgass zenét telefon nélkül!",
  "🧩 Rakj ki egy puzzle-t!",
  "⚽ Menj le focizni a barátokkal!",
  "🍪 Süss valamit anyával/apával!",
  "🎨 Fess vagy rajzolj valamit!",
  "📖 Írj egy rövid történetet!"
];

let score = 0;
let completedChallenges = 0;
let offlineMinutes = 0;
let timerInterval;

// Mentett adatok betöltése
if(localStorage.getItem("score")){
  score = parseInt(localStorage.getItem("score"));
  completedChallenges = parseInt(localStorage.getItem("completedChallenges")) || 0;
  offlineMinutes = parseInt(localStorage.getItem("offlineMinutes")) || 0;
  updateScore();
  updateBadge();
  updateStats();
}

function generateChallenge() {
  const random = challenges[Math.floor(Math.random() * challenges.length)];
  document.getElementById("challenge").textContent = random;

  // Ha időhöz kötött feladat, ajánljon időzítőt
  if(random.includes("15 perc")){
    startTimer(15);
  } else if(random.includes("10 perc")){
    startTimer(10);
  } else if(random.includes("5 oldal")){
    startTimer(20);
  }
}

function completeChallenge() {
  if(document.getElementById("challenge").textContent !== ""){
    score++;
    completedChallenges++;
    localStorage.setItem("score", score);
    localStorage.setItem("completedChallenges", completedChallenges);
    updateScore();
    updateBadge();
    updateStats();
    alert("Szuper! Szereztél egy csillagot ⭐");
  } else {
    alert("Előbb kérj egy kihívást!");
  }
}

function updateScore() {
  document.getElementById("score").textContent = "Pontjaid: " + score + " ⭐";
}

function updateBadge() {
  let badgeText = "🔰 Kezdő";
  if(score >= 30){
    badgeText = "🌟 Digitális Hős";
    alert("Gratulálok! Elérted a legmagasabb szintet! 🌟");
  } else if(score >= 20){
    badgeText = "🥇 Arany jelvény";
  } else if(score >= 10){
    badgeText = "🥈 Ezüst jelvény";
  } else if(score >= 5){
    badgeText = "🥉 Bronz jelvény";
  }
  document.getElementById("badge").textContent = "Jelenlegi szint: " + badgeText;
}

function startTimer(minutes) {
  clearInterval(timerInterval);
  let time = minutes * 60;

  function updateTimer() {
    let mins = Math.floor(time / 60);
    let secs = time % 60;
    document.getElementById("timer").textContent =
      (mins < 10 ? "0" : "") + mins + ":" + (secs < 10 ? "0" : "") + secs;

    if (time <= 0) {
      clearInterval(timerInterval);
      offlineMinutes += minutes;
      localStorage.setItem("offlineMinutes", offlineMinutes);
      updateStats();
      alert("⏱️ Lejárt az idő! Gratulálok, letoltottál " + minutes + " percet offline! 😊");
    }
    time--;
  }

  updateTimer();
  timerInterval = setInterval(updateTimer, 1000);
}

function generateOfflineIdea() {
  const random = offlineIdeas[Math.floor(Math.random() * offlineIdeas.length)];
  document.getElementById("offlineIdea").textContent = random;
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

function updateStats() {
  document.getElementById("statChallenges").textContent =
    "Teljesített kihívások: " + completedChallenges;
  document.getElementById("statTime").textContent =
    "Offline idő: " + offlineMinutes + " perc";
}

function spinWheel() {
  const random = challenges[Math.floor(Math.random() * challenges.length)];
  document.getElementById("wheelResult").textContent =
    "🎡 A kerék ezt dobta: " + random;
}
