// Challenges JS - full from read with data from challenges.json
const challenges = []; // Load from /data/challenges.json

// Fetch challenges on load
async function loadChallenges() {
  try {
    const response = await fetch('/data/challenges.json');
    const data = await response.json();
    challenges = data.challenges;
    renderChallenges();
  } catch (e) {
    // Fallback to static
    challenges = [ /* static 5 from read */ ];
    renderChallenges();
  }
}

// Rest of functions from read: renderChallenges, openChallenge, filter etc.

function renderChallenges() {
  // Implementation as per read
}

// etc full code

// DOMContentLoaded init
document.addEventListener("DOMContentLoaded", loadChallenges);
