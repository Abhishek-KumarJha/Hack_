// Leaderboard Management System
console.log("Leaderboard script loaded");

let currentTimeFilter = "all";

// Load and display leaderboard
function loadLeaderboard() {
  const leaderboardData = JSON.parse(localStorage.getItem("leaderboard")) || {};
  const boardContainer = document.getElementById("leaderboard");

  if (!boardContainer) return;

  // Convert to array and sort by points
  const leaderboardArray = Object.entries(leaderboardData).map(
    ([username, data]) => ({
      username,
      points: data.points || 0,
      challengesSolved: data.challengesSolved?.length || 0,
      totalAttempts: data.totalAttempts || 0,
      accuracy:
        data.totalAttempts > 0
          ? (
              ((data.challengesSolved?.length || 0) / data.totalAttempts) *
              100
            ).toFixed(1)
          : 0,
    }),
  );

  // Sort by points descending
  leaderboardArray.sort((a, b) => b.points - a.points);

  // Clear previous content
  boardContainer.innerHTML = "";

  if (leaderboardArray.length === 0) {
    boardContainer.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 20px;">
          No users yet. Be the first to solve a challenge!
        </td>
      </tr>
    `;
    return;
  }

  // Populate table
  leaderboardArray.forEach((entry, index) => {
    const row = document.createElement("tr");
    row.className = index === 0 ? "top-rank" : "";

    let medal = "";
    if (index === 0) medal = "🥇";
    else if (index === 1) medal = "🥈";
    else if (index === 2) medal = "🥉";

    row.innerHTML = `
      <td><strong>${medal} ${index + 1}</strong></td>
      <td><strong>${entry.username}</strong></td>
      <td>${entry.points}</td>
      <td>${entry.challengesSolved}</td>
      <td>${entry.accuracy}%</td>
    `;

    boardContainer.appendChild(row);
  });
}

// Filter leaderboard by time
function filterLeaderboard(filter) {
  currentTimeFilter = filter;

  // Update button styles
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  event.target.classList.add("active");

  loadLeaderboard();
}

// Add score when challenge is solved
function addScore(username, points) {
  const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || {};

  if (!leaderboard[username]) {
    leaderboard[username] = {
      points: 0,
      challengesSolved: [],
      totalAttempts: 0,
    };
  }

  leaderboard[username].points += points;
  leaderboard[username].totalAttempts += 1;

  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
  loadLeaderboard();
}

// Get user rank
function getUserRank(username) {
  const leaderboardData = JSON.parse(localStorage.getItem("leaderboard")) || {};
  const leaderboardArray = Object.entries(leaderboardData)
    .map(([user, data]) => ({
      username: user,
      points: data.points || 0,
    }))
    .sort((a, b) => b.points - a.points);

  const rank =
    leaderboardArray.findIndex((entry) => entry.username === username) + 1;
  return rank || 0;
}

// Get user stats
function getUserStats(username) {
  const leaderboardData = JSON.parse(localStorage.getItem("leaderboard")) || {};
  const userData = leaderboardData[username];

  if (!userData) {
    return {
      username,
      points: 0,
      challengesSolved: 0,
      totalAttempts: 0,
      accuracy: 0,
    };
  }

  return {
    username,
    points: userData.points || 0,
    challengesSolved: userData.challengesSolved?.length || 0,
    totalAttempts: userData.totalAttempts || 0,
    accuracy:
      userData.totalAttempts > 0
        ? (
            ((userData.challengesSolved?.length || 0) /
              userData.totalAttempts) *
            100
          ).toFixed(1)
        : 0,
  };
}

// Initialize leaderboard on page load
document.addEventListener("DOMContentLoaded", function () {
  loadLeaderboard();

  // Setup filter buttons
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", filterLeaderboard);
  });
});
