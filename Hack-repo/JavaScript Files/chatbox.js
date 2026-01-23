document.addEventListener("DOMContentLoaded", () => {
  const chatbox = document.getElementById("chatbox");
  const chatMessages = document.getElementById("chatMessages");
  const chatInput = document.getElementById("chatInput");
  const sendButton = document.getElementById("sendButton");
  const closeChatbox = document.querySelector(".close-chatbox");

  // Toggle chatbox visibility (you can add a button to open it)
  // For now, it's hidden by default; you can show it programmatically or add a trigger

  closeChatbox.addEventListener("click", () => {
    chatbox.style.display = "none";
  });

  sendButton.addEventListener("click", sendMessage);
  chatInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });

  function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    // Add user message
    addMessage(message, "user");
    chatInput.value = "";

    // Simulate AI response (replace with actual API call)
    setTimeout(() => {
      const aiResponse = getAIResponse(message);
      addMessage(aiResponse, "ai");
    }, 1000);
  }

  function addMessage(text, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", sender);
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  async function getAIResponse(question) {
    try {
      // Use Hugging Face Inference API (free tier available)
      const response = await fetch('https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer hf_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', // Replace with your Hugging Face API key
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          inputs: question,
          parameters: {
            max_length: 100,
            temperature: 0.7
          }
        })
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      return data[0]?.generated_text || "Sorry, I couldn't generate a response. Please try again.";
    } catch (error) {
      console.error('AI API error:', error);
      // Fallback to keyword-based responses
      const lowerQuestion = question.toLowerCase();
      if (lowerQuestion.includes("science")) {
        return "In science, the scientific method involves observation, hypothesis, experimentation, and conclusion. For example, Newton's laws describe motion and forces.";
      } else if (lowerQuestion.includes("commerce")) {
        return "Commerce involves the exchange of goods and services. Key concepts include supply and demand, marketing, and financial management.";
      } else if (lowerQuestion.includes("engineering")) {
        return "Engineering applies science and math to solve problems. Civil engineering focuses on infrastructure, while software engineering deals with programming.";
      } else if (lowerQuestion.includes("medicine")) {
        return "Medicine studies health and disease. Anatomy is the study of body structures, and pharmacology deals with drug effects.";
      } else {
        return "I'm here to help with learning in various fields. Please ask about science, commerce, engineering, medicine, or related topics!";
      }
    }
  }

  // To integrate with a real AI API, replace getAIResponse with something like:
  // async function getAIResponse(question) {
  //   const response = await fetch('https://api.huggingface.co/models/gpt2', {
  //     method: 'POST',
  //     headers: { 'Authorization': 'Bearer YOUR_API_KEY' },
  //     body: JSON.stringify({ inputs: question })
  //   });
  //   const data = await response.json();
  //   return data.generated_text;
  // }
});
