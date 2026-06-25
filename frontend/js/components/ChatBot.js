class ChatBot extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          position: fixed;
          bottom: 1rem;
          right: 1rem;
          font-family: 'Outfit', sans-serif;
          z-index: 1000;
        }
        .chat-toggle {
          background: var(--primary);
          color: #fff;
          border: none;
          border-radius: 50%;
          width: 3rem;
          height: 3rem;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        }
        .chat-window {
          display: none;
          flex-direction: column;
          width: 300px;
          max-height: 400px;
          background: var(--bg-card);
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          overflow: hidden;
        }
        .chat-header {
          background: var(--primary);
          color: #fff;
          padding: 0.5rem 1rem;
          font-weight: 600;
        }
        .chat-body {
          flex: 1;
          padding: 0.5rem 1rem;
          overflow-y: auto;
          font-size: 0.85rem;
        }
        .chat-input {
          display: flex;
          border-top: 1px solid var(--glass-border);
        }
        .chat-input input {
          flex: 1;
          border: none;
          padding: 0.5rem;
          font-size: 0.85rem;
          background: var(--bg-card);
          color: var(--text-main);
        }
        .chat-input button {
          background: var(--primary);
          color: #fff;
          border: none;
          padding: 0 0.8rem;
          cursor: pointer;
        }
      </style>
      <button class="chat-toggle" aria-label="Open chat">💬</button>
      <div class="chat-window">
        <div class="chat-header" data-i18n="chat.title">Chat</div>
        <div class="chat-body" id="chatBody"></div>
        <div class="chat-input">
          <input type="text" id="chatInput" placeholder="${window.i18n.t('chat.placeholder')}" data-i18n-placeholder="chat.placeholder" />
          <button id="sendBtn" data-i18n="chat.send">Send</button>
        </div>
      </div>
    `;
    this.toggleBtn = this.shadowRoot.querySelector('.chat-toggle');
    this.windowEl = this.shadowRoot.querySelector('.chat-window');
    this.bodyEl = this.shadowRoot.querySelector('#chatBody');
    this.inputEl = this.shadowRoot.querySelector('#chatInput');
    this.sendBtn = this.shadowRoot.querySelector('#sendBtn');
    this.toggleBtn.addEventListener('click', () => {
      const visible = this.windowEl.style.display === 'flex';
      this.windowEl.style.display = visible ? 'none' : 'flex';
    });
    this.sendBtn.addEventListener('click', () => this.sendMessage());
    this.inputEl.addEventListener('keypress', e => { if (e.key === 'Enter') this.sendMessage(); });
  }
  appendMessage(content, fromUser = false) {
    const msg = document.createElement('div');
    msg.textContent = content;
    msg.style.marginBottom = '0.4rem';
    msg.style.color = fromUser ? 'var(--primary)' : 'var(--text-main)';
    this.bodyEl.appendChild(msg);
    this.bodyEl.scrollTop = this.bodyEl.scrollHeight;
  }
  async sendMessage() {
    const text = this.inputEl.value.trim();
    if (!text) return;
    this.appendMessage(text, true);
    this.inputEl.value = '';
    try {
      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });
      const data = await resp.json();
      this.appendMessage(data.reply || '...');
    } catch (e) {
      console.error('Chat error', e);
      this.appendMessage('Error communicating with server');
    }
  }
}
customElements.define('leaf-chat-bot', ChatBot);
