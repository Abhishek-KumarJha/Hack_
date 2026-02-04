// Code Editor with AI Assistant and Compiler

// Test cases for challenges
const testCases = {
  "Two Sum": [
    { input: [2, 7, 11, 15], target: 9, expected: [0, 1] },
    { input: [3, 2, 4], target: 6, expected: [1, 2] },
    { input: [3, 3], target: 6, expected: [0, 1] },
  ],
  "Reverse String": [
    { input: "hello", expected: "olleh" },
    { input: "race car", expected: "rac ecar" },
    { input: "a", expected: "a" },
  ],
  "Fibonacci Sequence": [
    { input: 5, expected: [0, 1, 1, 2, 3] },
    { input: 8, expected: [0, 1, 1, 2, 3, 5, 8, 13] },
    { input: 1, expected: [0] },
  ],
  "Sort Array": [
    { input: [3, 1, 4, 1, 5], expected: [1, 1, 3, 4, 5] },
    { input: [5, 2, 8, 1], expected: [1, 2, 5, 8] },
    { input: [1], expected: [1] },
  ],
  "Binary Tree Traversal": [
    { input: [1, null, 2, 3], expected: [1, 3, 2] },
    { input: [1, 2, 3], expected: [2, 1, 3] },
  ],
};

// AI Code Compiler and Executor
class CodeCompiler {
  constructor() {
    this.output = "";
    this.errors = [];
  }

  // Execute JavaScript code
  executeJavaScript(code, inputs = {}) {
    try {
      this.output = "";
      this.errors = [];

      // Create a custom environment with console capture
      const originalLog = console.log;
      const originalError = console.error;
      const logs = [];

      console.log = (...args) => {
        logs.push(
          args
            .map((arg) => {
              if (typeof arg === "object") {
                return JSON.stringify(arg, null, 2);
              }
              return String(arg);
            })
            .join(" "),
        );
      };

      console.error = (...args) => {
        this.errors.push(args.join(" "));
      };

      // Execute the code
      const func = new Function(...Object.keys(inputs), code);
      const result = func(...Object.values(inputs));

      // Restore console
      console.log = originalLog;
      console.error = originalError;

      // Combine output
      this.output = logs.join("\n");
      if (result !== undefined) {
        this.output +=
          (logs.length > 0 ? "\n" : "") + JSON.stringify(result, null, 2);
      }

      return { success: true, output: this.output, error: null };
    } catch (error) {
      console.log = originalLog;
      console.error = originalError;
      this.errors.push(error.message);
      return { success: false, output: null, error: error.message };
    }
  }

  // Execute Python code (client-side simulation)
  executePython(code, inputs = {}) {
    return {
      success: false,
      output: null,
      error:
        "Python execution requires server-side setup. Please use an online compiler like Replit.",
    };
  }

  // Execute Java code (client-side simulation)
  executeJava(code, inputs = {}) {
    return {
      success: false,
      output: null,
      error:
        "Java compilation requires JDK. Please use an online compiler like JDoodle.",
    };
  }

  // Execute C++ code (client-side simulation)
  executeCpp(code, inputs = {}) {
    return {
      success: false,
      output: null,
      error:
        "C++ compilation requires compiler. Please use an online compiler like Ideone.",
    };
  }
}

// AI Assistant for code hints
class AIAssistant {
  constructor() {
    this.hints = {
      "Two Sum": [
        "Hint 1: You can use a hash map to store values and check for complements.",
        "Hint 2: For each number, check if (target - number) exists in the hash map.",
        "Hint 3: Time complexity: O(n), Space complexity: O(n)",
      ],
      "Reverse String": [
        "Hint 1: Consider using string methods like split(), reverse(), and join().",
        "Hint 2: Or use a loop to iterate backwards through the string.",
        "Hint 3: Another approach: Use recursion with base case as empty string.",
      ],
      "Fibonacci Sequence": [
        "Hint 1: Start with base cases: F(0) = 0, F(1) = 1.",
        "Hint 2: Each subsequent number is the sum of previous two numbers.",
        "Hint 3: You can use an array to store intermediate results (memoization).",
      ],
      "Sort Array": [
        "Hint 1: JavaScript has a built-in sort() method.",
        "Hint 2: For numeric sort, use: array.sort((a, b) => a - b)",
        "Hint 3: Compare sorting algorithms: bubble, merge, quick sort.",
      ],
      "Binary Tree Traversal": [
        "Hint 1: Inorder traversal: Left -> Root -> Right",
        "Hint 2: Use recursion or an iterative approach with a stack.",
        "Hint 3: For arrays, null represents missing nodes.",
      ],
    };
  }

  getHint(challengeTitle) {
    const hints = this.hints[challengeTitle];
    if (hints && hints.length > 0) {
      // Return a random hint
      return hints[Math.floor(Math.random() * hints.length)];
    }
    return "No hints available for this challenge. Try solving it step by step!";
  }

  analyzeCoding(code) {
    const feedback = [];

    // Check code quality
    if (code.length < 50) {
      feedback.push(
        "⚠️ Code seems incomplete. Try implementing the full solution.",
      );
    }

    if (code.includes("console.log")) {
      feedback.push("✓ Good: Using console.log for debugging.");
    }

    if (code.includes("function") || code.includes("=>")) {
      feedback.push("✓ Good: Using functions for modularity.");
    }

    if (!code.includes("return")) {
      feedback.push(
        "⚠️ Missing return statement. Function should return a value.",
      );
    }

    return feedback.length > 0
      ? feedback.join("\n")
      : "Code structure looks good!";
  }
}

// Initialize compiler and AI
const compiler = new CodeCompiler();
const aiAssistant = new AIAssistant();

// Global variable to track current challenge
let currentChallengeName = "";

// Run the user's code
function runCode() {
  const code = document.getElementById("code").value;
  const language = document.getElementById("language").value;
  const outputElement = document.getElementById("output");

  if (!code.trim()) {
    outputElement.innerHTML =
      '<pre style="color: orange;">Please write some code first!</pre>';
    return;
  }

  outputElement.innerHTML = "<pre>Running code...</pre>";

  let result;
  if (language === "javascript") {
    result = compiler.executeJavaScript(code);
  } else if (language === "python") {
    result = compiler.executePython(code);
  } else if (language === "java") {
    result = compiler.executeJava(code);
  } else if (language === "cpp") {
    result = compiler.executeCpp(code);
  }

  if (result.success) {
    outputElement.innerHTML = `<pre style="color: green;">✓ Execution Successful\n\n${result.output}</pre>`;
  } else {
    outputElement.innerHTML = `<pre style="color: red;">✗ Error: ${result.error}</pre>`;
  }
}

// Submit code with test cases
function submitCode() {
  const code = document.getElementById("code").value;
  const language = document.getElementById("language").value;
  const outputElement = document.getElementById("output");

  if (!code.trim()) {
    outputElement.innerHTML =
      '<pre style="color: orange;">Please write some code first!</pre>';
    return;
  }

  // Get current challenge test cases
  const tests = testCases[currentChallengeName] || [];

  if (tests.length === 0) {
    outputElement.innerHTML =
      "<pre>No test cases available for this challenge.</pre>";
    return;
  }

  outputElement.innerHTML = "<pre>Running test cases...</pre>";

  let passedTests = 0;
  let totalTests = tests.length;
  let testResults = [];

  if (language === "javascript") {
    // For JavaScript, we can actually run and verify test cases
    try {
      // Create function from code
      const func = new Function(code);

      // Test each case
      tests.forEach((testCase, index) => {
        try {
          // Create a wrapper to test
          let testPassed = false;
          let actualOutput;

          if (currentChallengeName === "Two Sum") {
            // Special handling for Two Sum
            const fn = new Function(
              "nums",
              "target",
              code.includes("function twoSum")
                ? code
                : code + "\n return twoSum;",
            );
            actualOutput = fn(testCase.input, testCase.target);
          } else if (currentChallengeName === "Reverse String") {
            const fn = new Function(
              "s",
              code.includes("function reverseString")
                ? code
                : code + "\n return reverseString;",
            );
            actualOutput = fn(testCase.input);
          } else if (currentChallengeName === "Fibonacci Sequence") {
            const fn = new Function(
              "n",
              code.includes("function fibonacci")
                ? code
                : code + "\n return fibonacci;",
            );
            actualOutput = fn(testCase.input);
          } else if (currentChallengeName === "Sort Array") {
            const fn = new Function(
              "arr",
              code.includes("function sortArray")
                ? code
                : code + "\n return sortArray;",
            );
            actualOutput = fn(testCase.input);
          }

          // Compare with expected
          testPassed =
            JSON.stringify(actualOutput) === JSON.stringify(testCase.expected);

          if (testPassed) {
            passedTests++;
            testResults.push(`✓ Test ${index + 1} passed`);
          } else {
            testResults.push(
              `✗ Test ${index + 1} failed\n  Expected: ${JSON.stringify(testCase.expected)}\n  Got: ${JSON.stringify(actualOutput)}`,
            );
          }
        } catch (e) {
          testResults.push(`✗ Test ${index + 1} error: ${e.message}`);
        }
      });
    } catch (error) {
      outputElement.innerHTML = `<pre style="color: red;">✗ Code Error: ${error.message}</pre>`;
      return;
    }
  } else {
    outputElement.innerHTML = `<pre>Server-side compilation required for ${language}. Please use an online compiler.</pre>`;
    return;
  }

  const successRate = ((passedTests / totalTests) * 100).toFixed(1);
  let resultHtml = `<pre style="color: ${passedTests === totalTests ? "green" : "orange"};">`;
  resultHtml += `Test Results: ${passedTests}/${totalTests} passed (${successRate}%)\n\n`;
  resultHtml += testResults.join("\n\n");
  resultHtml += `</pre>`;

  outputElement.innerHTML = resultHtml;

  // Add points if all tests pass
  if (passedTests === totalTests) {
    addUserScore(currentChallengeName, 10);
    outputElement.innerHTML += `<p style="color: green; margin-top: 10px;">✓ All tests passed! +10 points earned!</p>`;
  }
}

// Show AI hint for current challenge
function showAIHint() {
  const hintBox = document.getElementById("ai-hint-box");
  const hintText = document.getElementById("ai-hint-text");

  const hint = aiAssistant.getHint(currentChallengeName);
  hintText.textContent = hint;
  hintBox.style.display = "block";
}

// Update language selection
function updateLanguage() {
  const language = document.getElementById("language").value;
  const code = document.getElementById("code");

  // Update placeholder based on language
  const placeholders = {
    javascript: "// Write your JavaScript code here...",
    python: "# Write your Python code here...",
    java: "// Write your Java code here...",
    cpp: "// Write your C++ code here...",
  };

  code.placeholder = placeholders[language] || "Write your code here...";
}

// Add score to user
function addUserScore(challengeName, points) {
  const currentUser =
    localStorage.getItem("currentUser") ||
    localStorage.getItem("hackhub_currentUser") ||
    "Guest";
  const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || {};

  if (!leaderboard[currentUser]) {
    leaderboard[currentUser] = {
      points: 0,
      challengesSolved: [],
      totalAttempts: 0,
    };
  }

  if (!leaderboard[currentUser].challengesSolved.includes(challengeName)) {
    leaderboard[currentUser].points += points;
    leaderboard[currentUser].challengesSolved.push(challengeName);
  }

  leaderboard[currentUser].totalAttempts += 1;
  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));

  // Also update user record metadata (points, challenges, recent activities)
  try {
    const usersA = JSON.parse(localStorage.getItem("users")) || {};
    const usersB = JSON.parse(localStorage.getItem("hackhub_users")) || {};
    let userRecord = usersA[currentUser]
      ? usersA[currentUser]
      : usersB[currentUser];
    if (!userRecord) {
      // create in hackhub_users to keep consistent
      usersB[currentUser] = usersB[currentUser] || {};
      userRecord = usersB[currentUser];
    }

    userRecord.points = userRecord.points || 0;
    userRecord.challengesSolved = userRecord.challengesSolved || [];
    userRecord.recentActivities = userRecord.recentActivities || [];

    if (!userRecord.challengesSolved.includes(challengeName)) {
      userRecord.challengesSolved.push(challengeName);
      userRecord.points += points;
      userRecord.recentActivities.unshift({
        when: new Date().toISOString(),
        text: `Solved challenge: ${challengeName} (+${points} pts)`,
      });
    } else {
      userRecord.recentActivities.unshift({
        when: new Date().toISOString(),
        text: `Attempted challenge: ${challengeName}`,
      });
    }

    // Trim recent activities
    userRecord.recentActivities = userRecord.recentActivities.slice(0, 30);

    // Persist back
    if (usersA[currentUser])
      localStorage.setItem("users", JSON.stringify(usersA));
    else localStorage.setItem("hackhub_users", JSON.stringify(usersB));

    // Award simple badges based on thresholds
    // First Solve
    const badges = userRecord.badges || [];
    if (
      userRecord.challengesSolved.length === 1 &&
      !badges.includes("First Solve")
    ) {
      badges.push("First Solve");
      userRecord.recentActivities.unshift({
        when: new Date().toISOString(),
        text: "Awarded badge: First Solve",
      });
    }
    // Points badge
    if (userRecord.points >= 10 && !badges.includes("10 Points")) {
      badges.push("10 Points");
      userRecord.recentActivities.unshift({
        when: new Date().toISOString(),
        text: "Awarded badge: 10 Points",
      });
    }
    userRecord.badges = badges;

    // Save again after badge updates
    if (usersA[currentUser])
      localStorage.setItem("users", JSON.stringify(usersA));
    else localStorage.setItem("hackhub_users", JSON.stringify(usersB));
  } catch (e) {
    console.error("Failed updating user metadata on score add", e);
  }
}
