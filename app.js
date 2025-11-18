const API_BASE = "https://192.168.3.61:8080/api";
const CHAT_ID = "ios_panel";

const chatContainer = document.getElementById("chat");
const textInput = document.getElementById("textInput");
const sendBtn = document.getElementById("sendBtn");

function appendMessage(role, text) {
    const div = document.createElement("div");
    div.className = "chat-message " + role;
    div.textContent = text;
    chatContainer.appendChild(div);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

async function apiPost(path, body) {
    const res = await fetch(API_BASE + path, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body),
    });
    return await res.json();
}

async function sendText() {
    const t = textInput.value.trim();
    if (!t) return;
    textInput.value = "";
    appendMessage("user", t);

    const data = await apiPost("/chat", { chat_id: CHAT_ID, text: t });
    appendMessage("bot", data.reply);
}

async function sendCommand(cmd) {
    appendMessage("user", "[" + cmd + "]");
    const data = await apiPost("/command", { chat_id: CHAT_ID, command: cmd });
    appendMessage("bot", data.reply);
}

sendBtn.onclick = sendText;

textInput.onkeydown = (e) => {
    if (e.key === "Enter") sendText();
};

document.querySelectorAll("button[data-cmd]").forEach(b =>
    b.onclick = () => sendCommand(b.dataset.cmd)
);

document.querySelectorAll("button[data-text]").forEach(b =>
    b.onclick = () => {
        textInput.value = b.dataset.text;
        sendText();
    }
);

appendMessage("system", "панель подключена.");