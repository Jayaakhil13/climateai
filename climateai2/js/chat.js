/* js/chat.js */
// AI Chat Assistant functionality

let chatOpen = false;

function initChat() {
  const fab = document.getElementById('chat-fab');
  const closeBtn = document.getElementById('chat-close');
  const sendBtn = document.getElementById('chat-send');
  const chatInput = document.getElementById('chat-input');
  
  if (fab) {
    fab.addEventListener('click', toggleChat);
  }
  
  if (closeBtn) {
    closeBtn.addEventListener('click', toggleChat);
  }
  
  if (sendBtn) {
    sendBtn.addEventListener('click', sendChatMessage);
  }
  
  if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendChatMessage();
    });
  }
}

function toggleChat() {
  chatOpen = !chatOpen;
  const chatBox = document.getElementById('chat-box');
  if (chatBox) chatBox.classList.toggle('open', chatOpen);
}

async function sendChatMessage() {
  const input = document.getElementById('chat-input');
  const message = input ? input.value.trim() : '';
  
  if (!message) return;
  
  if (input) input.value = '';
  
  const messagesContainer = document.getElementById('chat-messages');
  if (!messagesContainer) return;
  
  // Add user message
  messagesContainer.innerHTML += `<div class="msg user">${escapeHtml(message)}</div>`;
  
  // Add typing indicator
  const typingId = 'typing-' + Date.now();
  messagesContainer.innerHTML += `<div class="msg ai" id="${typingId}"><div class="ai-thinking"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div></div>`;
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
  
  const prompt = `You are a helpful climate and weather AI assistant embedded in a ClimateAI app. Answer this question concisely (2-3 sentences): ${message}`;
  
  try {
    const response = await fetchAI(prompt);
    const typingElement = document.getElementById(typingId);
    if (typingElement) {
      typingElement.outerHTML = `<div class="msg ai">${escapeHtml(response)}</div>`;
    }
  } catch (error) {
    console.error('Chat AI error:', error);
    const typingElement = document.getElementById(typingId);
    if (typingElement) {
      typingElement.outerHTML = `<div class="msg ai">I'm here to help with weather questions! Try asking about specific locations, climate patterns, or prediction methodology.</div>`;
    }
  }
  
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Expose functions globally
window.initChat = initChat;
window.toggleChat = toggleChat;
window.sendChatMessage = sendChatMessage;