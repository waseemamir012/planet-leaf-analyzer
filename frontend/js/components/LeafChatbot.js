class LeafChatbot extends HTMLElement {
    constructor() {
        super();
        this.isOpen = false;
        this.messages = [];
        this.unreadCount = 0;
    }

    connectedCallback() {
        this.render();
        this.setupEventListeners();
        
        // Listen to language changes to update UI strings
        window.addEventListener('languagechange', () => this.updateTranslations());
    }

    render() {
        const lang = window.i18n ? window.i18n.getLang() : 'en';
        const isRtl = lang === 'ar';
        
        this.innerHTML = `
            <!-- Chatbot Toggle Button -->
            <button id="chatbotToggle" aria-label="Open Chatbot">
                🤖
                <span id="chatbotBadge" class="chat-badge" style="display: none;">0</span>
            </button>

            <!-- Chatbot Window -->
            <div id="chatbotWindow" style="display: none;">
                <div class="chatbot-header">
                    <div class="chatbot-avatar">🌿</div>
                    <div class="chatbot-header-info">
                        <h4 data-i18n="chat.title">Plant Doctor</h4>
                        <span data-i18n="chat.subtitle">Botany Assistant</span>
                    </div>
                    <button class="chatbot-close" id="chatbotCloseBtn" aria-label="Close Chatbot">✕</button>
                </div>
                
                <div class="chatbot-messages" id="chatbotMessages">
                    <div class="chat-welcome">
                        <span class="chat-welcome-icon">🌱</span>
                        <p data-i18n="chat.welcome">Hello! I am your Plant Doctor. Ask me anything about plant care, diseases, or prevention tips.</p>
                        <div class="chat-suggestions">
                            <button class="chat-suggestion-btn" data-i18n="chat.suggest1">How to treat Rice Blast?</button>
                            <button class="chat-suggestion-btn" data-i18n="chat.suggest2">Why are my leaves yellowing?</button>
                            <button class="chat-suggestion-btn" data-i18n="chat.suggest3">Guava Scab remedy?</button>
                        </div>
                    </div>
                </div>

                <div class="chatbot-input-area">
                    <textarea id="chatInput" rows="1" placeholder="Ask me anything..." data-i18n="chat.placeholder"></textarea>
                    <button id="chatSendBtn" aria-label="Send message" disabled>
                        ${isRtl ? '◄' : '►'}
                    </button>
                </div>
            </div>
        `;

        this.updateTranslations();
    }

    setupEventListeners() {
        const toggleBtn = this.querySelector('#chatbotToggle');
        const closeBtn = this.querySelector('#chatbotCloseBtn');
        const chatWindow = this.querySelector('#chatbotWindow');
        const chatInput = this.querySelector('#chatInput');
        const sendBtn = this.querySelector('#chatSendBtn');
        const messageContainer = this.querySelector('#chatbotMessages');

        // Toggle open/close
        toggleBtn.addEventListener('click', () => this.toggleChat());
        closeBtn.addEventListener('click', () => this.toggleChat(false));

        // Enable/Disable send button based on input content
        chatInput.addEventListener('input', () => {
            sendBtn.disabled = !chatInput.value.trim();
            // Auto grow input height up to 3 lines
            chatInput.style.height = 'auto';
            chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + 'px';
        });

        // Key press (Enter to send, Shift+Enter for new line)
        chatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Send button click
        sendBtn.addEventListener('click', () => this.sendMessage());

        // Suggestions buttons
        messageContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('chat-suggestion-btn')) {
                const question = e.target.textContent;
                chatInput.value = question;
                sendBtn.disabled = false;
                this.sendMessage();
            }
        });
    }

    toggleChat(forceState) {
        const chatWindow = this.querySelector('#chatbotWindow');
        const toggleBtn = this.querySelector('#chatbotToggle');
        const badge = this.querySelector('#chatbotBadge');
        
        const nextState = forceState !== undefined ? forceState : !this.isOpen;
        if (nextState === this.isOpen) return;

        this.isOpen = nextState;

        if (this.isOpen) {
            chatWindow.style.display = 'flex';
            chatWindow.classList.remove('closing');
            this.unreadCount = 0;
            badge.style.display = 'none';
            this.querySelector('#chatInput').focus();
            this.scrollToBottom();
        } else {
            chatWindow.classList.add('closing');
            setTimeout(() => {
                if (!this.isOpen) chatWindow.style.display = 'none';
            }, 250);
        }
    }

    async sendMessage() {
        const chatInput = this.querySelector('#chatInput');
        const text = chatInput.value.trim();
        if (!text) return;

        // Clear input and reset height
        chatInput.value = '';
        chatInput.style.height = 'auto';
        this.querySelector('#chatSendBtn').disabled = true;

        // Add user message
        this.appendMessage('user', text);
        this.showTypingIndicator();

        try {
            const backendUrl = window.location.origin.includes('localhost') || window.location.origin.includes('127.0.0.1')
                ? 'http://localhost:5000'
                : ''; // fallback to current origin for relative routing in deployment

            const response = await fetch(`${backendUrl}/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: text,
                    history: this.messages.slice(-10) // Send last 10 messages for context
                })
            });

            const data = await response.json();
            this.hideTypingIndicator();

            if (data.reply) {
                this.appendMessage('bot', data.reply);
                
                // Show notification badge if chat window is closed
                if (!this.isOpen) {
                    this.unreadCount++;
                    const badge = this.querySelector('#chatbotBadge');
                    badge.textContent = this.unreadCount;
                    badge.style.display = 'flex';
                    
                    // Small sound or haptic feedback can be here
                    if (navigator.vibrate) navigator.vibrate(100);
                }
            } else {
                throw new Error(data.error || 'Invalid response');
            }
        } catch (err) {
            console.error('[Chatbot Error]', err);
            this.hideTypingIndicator();
            const errorMessage = window.i18n && window.i18n.getLang() === 'ar'
                ? 'عذرًا، خدمة المحادثة غير متوفرة حاليًا. يرجى المحاولة لاحقًا.'
                : 'Sorry, the chat service is currently unavailable. Please try again later.';
            this.appendMessage('bot', errorMessage);
        }
    }

    appendMessage(role, text) {
        const messageContainer = this.querySelector('#chatbotMessages');
        this.messages.push({ role, text });

        const msgElement = document.createElement('div');
        msgElement.className = `chat-msg ${role}`;
        
        const avatar = role === 'bot' ? '🌿' : '👤';
        
        msgElement.innerHTML = `
            <div class="msg-avatar">${avatar}</div>
            <div class="msg-bubble">${this.escapeHTML(text)}</div>
        `;
        
        messageContainer.appendChild(msgElement);
        this.scrollToBottom();
    }

    showTypingIndicator() {
        const messageContainer = this.querySelector('#chatbotMessages');
        if (this.querySelector('.typing-indicator')) return;

        const indicator = document.createElement('div');
        indicator.className = 'chat-msg bot typing-indicator';
        indicator.innerHTML = `
            <div class="msg-avatar">🌿</div>
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;
        messageContainer.appendChild(indicator);
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        const indicator = this.querySelector('.typing-indicator');
        if (indicator) indicator.remove();
    }

    scrollToBottom() {
        const messageContainer = this.querySelector('#chatbotMessages');
        messageContainer.scrollTop = messageContainer.scrollHeight;
    }

    updateTranslations() {
        if (!window.i18n) return;
        
        // Translate all data-i18n elements inside the component
        this.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = window.i18n.t(key);
            if (translation && translation !== key) {
                if (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') {
                    el.setAttribute('placeholder', translation);
                } else {
                    el.innerHTML = translation;
                }
            }
        });

        // Update send button indicator direction
        const lang = window.i18n.getLang();
        const sendBtn = this.querySelector('#chatSendBtn');
        if (sendBtn) {
            sendBtn.innerHTML = lang === 'ar' ? '◄' : '►';
        }
    }

    escapeHTML(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;')
            .replace(/\n/g, '<br>');
    }
}

customElements.define('leaf-chatbot', LeafChatbot);
