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
  function sendMessage() {
    const messageText = chatInput.value.trim();
    if (messageText) {
      // Add User Message
      addMessage(messageText, "user");
      chatInput.value = "";

      // Simulate AI Response
      setTimeout(() => {
        const response = getAIResponse(messageText);
        addMessage(response, "bot");
      }, 500);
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

  // Simple AI Logic (Mock)
  function getAIResponse(query) {
    const q = query.toLowerCase();
    if (q.includes("hello") || q.includes("hi"))
      return "Hello! How can I help you with coding today?";
    if (q.includes("python"))
      return "Python is a great language! Do you need help with syntax or libraries?";
    if (q.includes("javascript") || q.includes("js"))
      return "JavaScript is essential for web dev. Ask me about DOM or ES6 features.";
    if (q.includes("help"))
      return "I can help with DSA, Web Dev, and Cloud Computing. Just ask!";
    return "That's interesting! Tell me more or ask a specific coding question.";
  }
});
