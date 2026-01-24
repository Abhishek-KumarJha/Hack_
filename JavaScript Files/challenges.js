// Challenges JavaScript file - Complete Challenge Management System
console.log("Challenges script loaded");

// Challenge data with detailed information
const challenges = [
  {
    id: 1,
    title: "Two Sum",
    description:
      "Find two numbers in an array that add up to a target sum. Return the indices of the two numbers. You may assume that each input has exactly one solution, and you may not use the same element twice.",
    difficulty: "easy",
    tags: ["array", "hash-table"],
    sampleInput: "[2,7,11,15], target=9",
    sampleOutput: "[0,1]",
    difficulty_color: "easy",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    starterCode: `function twoSum(nums, target) {
  // Your code here
  // Return array of indices
}`,
    explanation:
      "Use a hash map to store each number and check if complement exists.",
    relatedTopics: ["Hash Table", "Array", "Two Pointer"],
  },
  {
    id: 2,
    title: "Reverse String",
    description:
      "Write a function to reverse a string. The input string is given as an array of characters.",
    difficulty: "easy",
    tags: ["string"],
    sampleInput: '"hello"',
    sampleOutput: '"olleh"',
    difficulty_color: "easy",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    starterCode: `function reverseString(s) {
  // Your code here
  // Return reversed string
}`,
    explanation:
      "Iterate through the string backwards or use built-in methods.",
    relatedTopics: ["String", "Recursion", "Array"],
  },
  {
    id: 3,
    title: "Fibonacci Sequence",
    description:
      "Generate the Fibonacci sequence up to n terms. The Fibonacci sequence starts with 0 and 1, and each subsequent number is the sum of the previous two.",
    difficulty: "medium",
    tags: ["math", "dynamic-programming"],
    sampleInput: "n=5",
    sampleOutput: "[0,1,1,2,3]",
    difficulty_color: "medium",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    starterCode: `function fibonacci(n) {
  // Your code here
  // Return array of first n fibonacci numbers
}`,
    explanation: "Use dynamic programming to store previously computed values.",
    relatedTopics: ["Dynamic Programming", "Recursion", "Math"],
  },
  {
    id: 4,
    title: "Sort Array",
    description:
      "Sort an array of integers in ascending order. You can use any sorting algorithm.",
    difficulty: "medium",
    tags: ["array", "sorting"],
    sampleInput: "[3,1,4,1,5]",
    sampleOutput: "[1,1,3,4,5]",
    difficulty_color: "medium",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(1) to O(n)",
    starterCode: `function sortArray(arr) {
  // Your code here
  // Return sorted array
}`,
    explanation: "Implement sorting algorithm or use built-in sort method.",
    relatedTopics: ["Sorting", "Array", "Algorithm Analysis"],
  },
  {
    id: 5,
    title: "Binary Tree Traversal",
    description:
      "Perform inorder traversal of a binary tree and return values in order. Inorder means: Left subtree -> Node -> Right subtree.",
    difficulty: "hard",
    tags: ["tree", "recursion"],
    sampleInput: "[1,null,2,3]",
    sampleOutput: "[1,3,2]",
    difficulty_color: "hard",
    timeComplexity: "O(n)",
    spaceComplexity: "O(h)",
    starterCode: `function inorderTraversal(root) {
  // Your code here
  // Return array of inorder traversal values
}`,
    explanation: "Use recursion or stack to traverse left, root, then right.",
    relatedTopics: ["Tree", "Recursion", "DFS", "Stack"],
  },
];

// Filter state
let currentFilter = {
  difficulty: "all",
  search: "",
};

// Function to render challenges
function renderChallenges() {
  const container = document.getElementById("challenge-list");

  if (!container) return;

  container.innerHTML = "";

  challenges.forEach((challenge, index) => {
    // Apply filters
    if (
      currentFilter.difficulty !== "all" &&
      challenge.difficulty !== currentFilter.difficulty
    ) {
      return;
    }

    if (
      currentFilter.search &&
      !challenge.title
        .toLowerCase()
        .includes(currentFilter.search.toLowerCase())
    ) {
      return;
    }

    const challengeElement = document.createElement("div");
    challengeElement.className = `challenge challenge-${challenge.difficulty}`;
    challengeElement.innerHTML = `
      <div class="challenge-header">
        <h3>${challenge.title}</h3>
        <span class="difficulty ${challenge.difficulty}">${challenge.difficulty.toUpperCase()}</span>
      </div>
      <p>${challenge.description}</p>
      <div class="challenge-meta">
        <span class="tags">${challenge.tags.join(", ")}</span>
        <span class="complexity">Time: ${challenge.timeComplexity}</span>
      </div>
      <div class="sample-io">
        <p><strong>Sample Input:</strong> ${challenge.sampleInput}</p>
        <p><strong>Sample Output:</strong> ${challenge.sampleOutput}</p>
      </div>
      <div class="challenge-actions">
        <button onclick="openChallenge(${index})" class="btn">Solve Challenge</button>
        <button onclick="viewDiscussion(${index})" class="btn-secondary">Discussion</button>
      </div>
    `;

    container.appendChild(challengeElement);
  });
}

// Open challenge in editor
function openChallenge(index) {
  const challenge = challenges[index];

  // Store challenge name for test case reference
  currentChallengeName = challenge.title;

  // Update editor modal with challenge details
  document.getElementById("challenge-title").textContent = challenge.title;
  document.getElementById("challenge-difficulty").textContent =
    challenge.difficulty.toUpperCase();
  document.getElementById("challenge-difficulty").className =
    `difficulty-badge ${challenge.difficulty}`;
  document.getElementById("challenge-desc").textContent = challenge.description;
  document.getElementById("sample-input").textContent = challenge.sampleInput;
  document.getElementById("sample-output").textContent = challenge.sampleOutput;
  document.getElementById("code").value = challenge.starterCode;
  document.getElementById("output").innerHTML = "";

  // Open modal
  openModal("editorModal");
}

// Filter challenges by difficulty
function filterByDifficulty(difficulty) {
  currentFilter.difficulty = difficulty;
  renderChallenges();

  // Update button styles
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  event.target.classList.add("active");
}

// Search challenges
function searchChallenges(query) {
  currentFilter.search = query;
  renderChallenges();
}

// View discussion/comments
function viewDiscussion(index) {
  const challenge = challenges[index];
  alert(
    `Discussion for "${challenge.title}"\n\nFeature coming soon! Share your solutions and discuss approaches with other users.`,
  );
}

// Initialize challenges on page load
document.addEventListener("DOMContentLoaded", function () {
  // Render all challenges
  renderChallenges();

  // Setup search functionality
  const searchInput = document.querySelector(".search-bar input");
  if (searchInput) {
    searchInput.addEventListener("input", function (e) {
      searchChallenges(e.target.value);
    });
  }

  // Setup difficulty filter buttons
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      filterByDifficulty(this.textContent.toLowerCase());
    });
  });
});
