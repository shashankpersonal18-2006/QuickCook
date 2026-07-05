const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("userInput");

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.className = `message ${sender}`;
  msg.innerText = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}
 function toggleTheme() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
}
    window.addEventListener('DOMContentLoaded', () => {
      if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");
    });
async function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  userInput.value = "";

  // Temporary loading message
  const loadingMsg = document.createElement("div");
  loadingMsg.className = "message bot";
  loadingMsg.innerText = "🤔 Thinking...";
  chatBox.appendChild(loadingMsg);

  try {
    const res = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text })
    });

    const data = await res.json();
    chatBox.removeChild(loadingMsg); // Remove loading
    addMessage(data.reply, "bot");
  } catch {
    loadingMsg.innerText = "⚠️ Server connection failed. Run 'node server.js'";
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}

function startVoice() {

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("❌ Browser not supported. Use Chrome.");
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-IN";

  recognition.onstart = () => {
    addMessage("🎤 Listening...", "bot");
  };

  recognition.onresult = (event) => {
    const text = event.results[0][0].transcript;
    document.getElementById("userInput").value = text;
    sendMessage();
  };

  recognition.onerror = (event) => {
    console.log(event.error);

    if (event.error === "not-allowed") {
      alert("❌ Allow microphone permission");
    } else {
      alert("❌ Error: " + event.error);
    }
  };

  recognition.start();
}