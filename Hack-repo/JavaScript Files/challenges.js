// Challenges JavaScript file
console.log('Challenges script loaded');

// Challenge data
const challenges = [
  {
    title: "Two Sum",
    description: "Find two numbers in an array that add up to a target sum.",
    difficulty: "easy",
    tags: ["array", "hash-table"],
    sampleInput: "[2,7,11,15], target=9",
    sampleOutput: "[0,1]",
    starterCode: `function twoSum(nums, target) {
  // Your code here
}`
  },
  {
    title: "Reverse String",
    description: "Write a function to reverse a string.",
    difficulty: "easy",
    tags: ["string"],
    sampleInput: '"hello"',
    sampleOutput: '"olleh"',
    starterCode: `function reverseString(s) {
  // Your code here
}`
  },
  {
    title: "Fibonacci Sequence",
    description: "Generate the Fibonacci sequence up to n terms.",
    difficulty: "medium",
    tags: ["math", "dynamic-programming"],
    sampleInput: "n=5",
    sampleOutput: "[0,1,1,2,3]",
    starterCode: `function fibonacci(n) {
  // Your code here
}`
  },
  {
    title: "Sort Array",
    description: "Sort an array of integers in ascending order.",
    difficulty: "medium",
    tags: ["array", "sorting"],
    sampleInput: "[3,1,4,1,5]",
    sampleOutput: "[1,1,3,4,5]",
    starterCode: `function sortArray(arr) {
  // Your code here
}`
  },
  {
    title: "Binary Tree Traversal",
    description: "Perform inorder traversal of a binary tree.",
    difficulty: "hard",
    tags: ["tree", "recursion"],
    sampleInput: "[1,null,2,3]",
    sampleOutput: "[1,3,2]",
    starterCode: `function inorderTraversal(root) {
  // Your code here
}`
  }
];

// Function to open editor modal with challenge data
function openChallengeEditor(index) {
  const challenge = challenges[index];
  document.getElementById('challenge-title').textContent = challenge.title;
  document.getElementById('challenge-desc').textContent = challenge.description;
  document.getElementById('sample-input').textContent = challenge.sampleInput;
  document.getElementById('sample-output').textContent = challenge.sampleOutput;
  document.getElementById('code').value = challenge.starterCode;
  document.getElementById('output').innerHTML = '';
  openModal('editorModal');
}

// Add event listeners to challenge buttons
document.addEventListener('DOMContentLoaded', function() {
  const challengeButtons = document.querySelectorAll('.challenge .btn');
  challengeButtons.forEach((button, index) => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      openChallengeEditor(index);
    });
  });
});
