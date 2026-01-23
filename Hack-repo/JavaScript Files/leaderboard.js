let scores = JSON.parse(localStorage.getItem("scores")) || [];

function addScore(user, points) {
  scores.push({user, points});
  localStorage.setItem("scores", JSON.stringify(scores));
}

const board = document.getElementById("leaderboard");
scores.sort((a, b) => b.points - a.points);
scores.forEach(s => {
  let div = document.createElement("div");
  div.className = "score-card";
  div.innerHTML = `<strong>${s.user}</strong> - ${s.points} pts`;
  board.appendChild(div);
});