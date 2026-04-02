// Simple Chatbot Logic

const chatToggle = document.getElementById('chatToggle');
const chatPanel = document.getElementById('chatPanel');
const closeChat = document.getElementById('closeChat');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');

// Toggle chat panel
chatToggle.addEventListener('click', () => {
    chatPanel.classList.toggle('hidden');
    if (!chatPanel.classList.contains('hidden')) {
        chatInput.focus();
    }
});

closeChat.addEventListener('click', () => {
    chatPanel.classList.add('hidden');
});

// Send message
function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    // Add user message
    addMessage(message, 'user');
    chatInput.value = '';

    // Simulate bot reply delay
    setTimeout(() => {
        const reply = getBotReply(message.toLowerCase());
        addMessage(reply, 'bot');
    }, 800);
}

sendBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Add message to chat
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Basic bot replies
function getBotReply(userMessage) {
    if (userMessage.includes('hi') || userMessage.includes('hello') || userMessage.includes('hey')) {
        return 'Hello! 👋 How can I assist you today?';
    } else if (userMessage.includes('help') || userMessage.includes('what can you do')) {
        return 'I can help with:\n• Greetings 😊\n• General questions\n• Basic troubleshooting\n• Say "bye" to end chat!';
    } else if (userMessage.includes('bye') || userMessage.includes('goodbye')) {
        return 'Goodbye! Have a great day! 👋';
    } else if (userMessage.includes('thank') || userMessage.includes('thanks')) {
        return "You're welcome! 😊";
    } else {
        return 'Interesting! Tell me more or ask "help" for topics. 😄';
    }
}
