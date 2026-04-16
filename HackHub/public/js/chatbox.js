document.addEventListener("DOMContentLoaded", function () {
  const chatbox = document.getElementById("chatbox");
  const toggleButton = document.getElementById("toggleChatbox");
  const closeButton = document.querySelector(".close-chatbox");
  const sendButton = document.getElementById("sendButton");
  const chatInput = document.getElementById("chatInput");
  const chatMessages = document.getElementById("chatMessages");

  // Toggle Chatbox
  if (toggleButton && chatbox) {
    toggleButton.addEventListener("click", () => {
      chatbox.classList.toggle("active");
      if (chatbox.classList.contains("active")) {
        chatInput.focus();
      }
    });
  }

  // Close Chatbox
  if (closeButton && chatbox) {
    closeButton.addEventListener("click", () => {
      chatbox.classList.remove("active");
    });
  }

  // Send Message
  async function sendMessage() {
    const messageText = chatInput.value.trim();
    if (messageText) {
      // Add User Message
      addMessage(messageText, "user");
      chatInput.value = "";

      // Try backend first, fallback to mock
      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({message: messageText})
        });
        const data = await response.json();
        addMessage(data.reply || 'Error: No response', "bot");
      } catch (e) {
        // Fallback mock
        setTimeout(() => {
          const response = getMockAIResponse(messageText);
          addMessage(response, "bot");
        }, 500);
      }
    }
  }

  if (sendButton) {
    sendButton.addEventListener("click", sendMessage);
  }

  if (chatInput) {
    chatInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        sendMessage();
      }
    });
  }

  function addMessage(text, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", sender);
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getMockAIResponse(query) {
    const q = query.toLowerCase();
    if (q.includes("hello") || q.includes("hi"))
      return "Hello! I'm your AI assistant. Ask me about study topics or upload course materials for better answers.";
    if (q.includes("python"))
      return "Python is a great language! Do you need help with syntax or libraries?";
    if (q.includes("javascript") || q.includes("js"))
      return "JavaScript is essential for web dev. Ask me about DOM or ES6 features.";
    if (q.includes("help"))
      return "I can help with DSA, Web Dev, and Cloud Computing. Just ask!";
    if (q.includes("two sum"))
      return "For Two Sum, use a hashmap to store seen numbers and their indices. O(n) time!";
    return "That's interesting! Tell me more or ask a specific coding question.";
  }
});
