// Chatbox AI Learning Assistant
console.log("Chatbox script loaded");

class AILearningAssistant {
  constructor() {
    this.conversationHistory = [];
    this.knowledgeBase = this.initializeKnowledgeBase();
  }

  initializeKnowledgeBase() {
    return {
      javascript:
        "JavaScript is a versatile programming language used for web development. Key concepts: variables, functions, objects, arrays, callbacks, promises, async/await, DOM manipulation, and event handling.",

      python:
        "Python is a high-level, interpreted programming language known for its simplicity. Popular for: data science, machine learning, web development (Django/Flask), automation, and scripting.",

      java: "Java is a versatile, object-oriented programming language widely used in enterprise applications. Features: strong typing, memory management, multithreading, and platform independence through JVM.",

      "c++":
        "C++ is a powerful, systems programming language offering low-level memory manipulation. Used for: game development, operating systems, embedded systems, and performance-critical applications.",

      algorithms:
        "Algorithms are step-by-step procedures for solving problems. Common types: sorting (bubble, merge, quick sort), searching (linear, binary), dynamic programming, recursion, and greedy algorithms.",

      "data-structures":
        "Data structures organize and store data efficiently. Common types: arrays, linked lists, stacks, queues, trees (BST, AVL, heap), graphs, and hash tables.",

      "time-complexity":
        "Time complexity measures how an algorithm's runtime grows with input size. Big O notation: O(1) constant, O(log n) logarithmic, O(n) linear, O(n²) quadratic, O(2ⁿ) exponential.",

      "space-complexity":
        "Space complexity measures memory usage of an algorithm. Important for optimization, especially with large datasets. Consider both auxiliary space and input space.",

      recursion:
        "Recursion: a function calling itself to solve subproblems. Requires: base case (termination), recursive case, and proper state management. Used in: tree traversal, factorial, Fibonacci, etc.",

      leetcode:
        "LeetCode offers 1000+ coding problems organized by difficulty (Easy, Medium, Hard) and topic. Excellent for interview preparation and improving problem-solving skills.",

      codechef:
        "CodeChef conducts competitive programming contests and provides problems for all levels. Great for learning algorithms, optimization, and competing with programmers worldwide.",

      w3schools:
        "W3Schools provides tutorials for web technologies: HTML, CSS, JavaScript, SQL, Python, etc. Includes interactive 'Try it Yourself' editor for hands-on learning.",

      debugging:
        "Debugging techniques: use console.log/print statements, debuggers, breakpoints, unit tests, analyze error messages, use a systematic approach (binary search for bugs).",

      "best-practices":
        "Code best practices: write readable code, use meaningful variable names, follow DRY (Don't Repeat Yourself), add comments, use version control (Git), write tests, and refactor regularly.",
    };
  }

  getResponse(question) {
    const q = question.toLowerCase().trim();

    // Check if question matches knowledge base topics
    for (const [topic, answer] of Object.entries(this.knowledgeBase)) {
      if (q.includes(topic) || q.includes(topic.replace("-", " "))) {
        return answer;
      }
    }

    // Contextual responses
    if (q.includes("help") || q.includes("how")) {
      return "I can help you learn programming! Ask me about: JavaScript, Python, Java, C++, Algorithms, Data Structures, Time/Space Complexity, Recursion, LeetCode, CodeChef, W3Schools, Debugging, Best Practices, or any programming concept.";
    }

    if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
      const currentUser = localStorage.getItem("currentUser") || "User";
      return `Hello ${currentUser}! 👋 I'm your AI Learning Assistant. How can I help you with your coding journey today?`;
    }

    if (q.includes("solve") || q.includes("problem")) {
      return "To solve a problem: 1) Understand requirements 2) Plan approach 3) Code solution 4) Test with examples 5) Optimize if needed. Break down complex problems into smaller steps!";
    }

    if (q.includes("tips") || q.includes("advice")) {
      return "Programming Tips: 1) Practice consistently 2) Understand concepts, don't memorize 3) Read other people's code 4) Debug systematically 5) Join communities 6) Build projects 7) Keep learning!";
    }

    if (q.includes("interview")) {
      return "Interview Prep: 1) Practice LeetCode problems 2) Understand data structures 3) Study algorithms 4) Think out loud 5) Ask clarifying questions 6) Write clean code 7) Optimize solutions.";
    }

    if (q.includes("how to start") || q.includes("beginner")) {
      return "Getting Started: 1) Choose a language (JavaScript for web, Python for learning) 2) Learn basics (variables, loops, functions) 3) Practice on HackerRank/CodeChef 4) Build small projects 5) Join communities!";
    }

    // Default response
    return "Great question! Could you provide more details? You can ask about specific programming languages, data structures, algorithms, problem-solving strategies, or coding platforms. I'm here to help! 😊";
  }
}

// Initialize AI Assistant
const aiAssistant = new AILearningAssistant();

// Chatbox UI Setup
document.addEventListener("DOMContentLoaded", () => {
  const chatbox = document.getElementById("chatbox");
  const chatMessages = document.getElementById("chatMessages");
  const chatInput = document.getElementById("chatInput");
  const sendButton = document.getElementById("sendButton");
  const toggleChatbox = document.getElementById("toggleChatbox");
  const closeBtn = document.querySelector(".close-chatbox");

  if (!chatbox) return;

  // Toggle chatbox visibility
  if (toggleChatbox) {
    toggleChatbox.addEventListener("click", () => {
      chatbox.style.display =
        chatbox.style.display === "none" ? "flex" : "none";
    });
  }

  // Close chatbox
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      chatbox.style.display = "none";
    });
  }

  // Send message on button click
  if (sendButton) {
    sendButton.addEventListener("click", sendMessage);
  }

  // Send message on Enter key
  if (chatInput) {
    chatInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        sendMessage();
      }
    });
  }

  // Send message function
  function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    // Add user message
    addMessage(message, "user");
    chatInput.value = "";

    // Simulate AI response with slight delay
    setTimeout(() => {
      const aiResponse = aiAssistant.getResponse(message);
      addMessage(aiResponse, "ai");
    }, 500);
  }

  // Add message to chat
  function addMessage(text, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", sender);

    if (sender === "user") {
      messageDiv.innerHTML = `<div class="user-message">${escapeHtml(text)}</div>`;
    } else {
      messageDiv.innerHTML = `<div class="ai-message">${escapeHtml(text)}</div>`;
    }

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Escape HTML to prevent XSS
  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  // Welcome message
  if (chatMessages && chatMessages.children.length === 0) {
    const currentUser = localStorage.getItem("currentUser") || "Learner";
    addMessage(
      `👋 Hello ${currentUser}! I'm your AI Learning Assistant. Ask me anything about programming, algorithms, data structures, or coding challenges!`,
      "ai",
    );
  }
});
