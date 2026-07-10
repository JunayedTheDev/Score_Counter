const team1Score = document.getElementById("score-1");
const team2Score = document.getElementById("score-2");
let team1scoreValue = 0;
let team2scoreValue = 0;

function updateScore(team) {
  if (team === 1) {
    team1scoreValue++;
    team1Score.innerText = team1scoreValue < 10 ? `0${team1scoreValue}` : team1scoreValue;
  } else if (team === 2) {
    team2scoreValue++;
    team2Score.innerText = team2scoreValue < 10 ? `0${team2scoreValue}` : team2scoreValue;
  }
}

team1Score.addEventListener("click", () => updateScore(1));
team2Score.addEventListener("click", () => updateScore(2));
