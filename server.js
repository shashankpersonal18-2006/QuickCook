async function sendMessage() {
  const chatBox = document.getElementById("chat-box");
  const userInput = document.getElementById("userInput");
  const text = userInput.value.trim();

  if (!text) return;

  // 1. Add User Message to UI
  addMessage(text, "user");
  userInput.value = "";

  // 2. Create Loading Message
  const loadingMsg = document.createElement("div");
  loadingMsg.className = "message bot";
  loadingMsg.innerText = "🤔 Thinking of a recipe...";
  chatBox.appendChild(loadingMsg);
  chatBox.scrollTop = chatBox.scrollHeight;

  try {
    // 3. Direct Attack to Groq API
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer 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", // <--- PASTE KEY HERE
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { 
            role: "system", 
            content: "You are RecipeGPT. Provide concise, step-by-step recipes." 
          },
          { 
            role: "user", 
            content: text 
          }
        ],
        temperature: 0.7
      })
    });

    const data = await response.json();
    
    // 4. Remove loading and show AI response
    chatBox.removeChild(loadingMsg);
    const aiReply = data.choices[0].message.content;
    addMessage(aiReply, "bot");

  } catch (error) {
    console.error("Connection Error:", error);
    loadingMsg.innerText = "⚠️ Connection failed. Check your internet or API key.";
  }
}