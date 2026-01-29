/**
 * FlexFlow — Assistant Souplesse & Flexibilité
 * API Endpoint: https://n8n.srv1219597.hstgr.cloud/webhook/Souplesse-chat
 */

class FlexFlowChat {
    constructor() {
        // Configuration
        this.API_URL = 'https://n8n.srv1219597.hstgr.cloud/webhook/souplesse-chat';
        this.TIMEOUT = 120000; // 120 seconds (2 minutes)
        this.STORAGE_KEY = 'flexflow_chat_history';
        this.SESSION_KEY = 'flexflow_session_id';

        // State
        this.history = [];
        this.isLoading = false;
        this.sessionId = this.getOrCreateSessionId();

        // DOM Elements
        this.messagesContainer = document.getElementById('messagesContainer');
        this.messageInput = document.getElementById('messageInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.newChatBtn = document.getElementById('newChatBtn');
        this.charCount = document.getElementById('charCount');
        this.errorToast = document.getElementById('errorToast');
        this.toastMessage = document.getElementById('toastMessage');
        this.toastClose = document.getElementById('toastClose');

        // Initialize
        this.init();
    }

    init() {
        // Load history from localStorage
        this.loadHistory();

        // Event listeners
        this.messageInput.addEventListener('input', () => this.handleInputChange());
        this.messageInput.addEventListener('keydown', (e) => this.handleKeyDown(e));
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.newChatBtn.addEventListener('click', () => this.newConversation());
        this.toastClose.addEventListener('click', () => this.hideToast());

        // Auto-resize textarea
        this.messageInput.addEventListener('input', () => this.autoResize());

        // Suggestion chips
        this.initSuggestionChips();

        // Initial state
        this.updateSendButton();
        this.renderMessages();
    }

    // ===== Suggestion Chips =====

    initSuggestionChips() {
        const chips = document.querySelectorAll('.suggestion-chip');
        chips.forEach(chip => {
            chip.addEventListener('click', () => {
                const message = chip.dataset.message;
                if (message && !this.isLoading) {
                    this.messageInput.value = message;
                    this.handleInputChange();
                    this.sendMessage();
                }
            });
        });
    }

    // ===== Session Management =====

    getOrCreateSessionId() {
        let sessionId = localStorage.getItem(this.SESSION_KEY);
        if (!sessionId) {
            sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substring(2, 11);
            localStorage.setItem(this.SESSION_KEY, sessionId);
        }
        return sessionId;
    }

    // ===== History Management =====

    loadHistory() {
        try {
            const saved = localStorage.getItem(this.STORAGE_KEY);
            if (saved) {
                this.history = JSON.parse(saved);
            }
        } catch (e) {
            console.warn('Failed to load history:', e);
            this.history = [];
        }
    }

    saveHistory() {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.history));
        } catch (e) {
            console.warn('Failed to save history:', e);
        }
    }

    newConversation() {
        if (this.isLoading) return;

        this.history = [];
        this.saveHistory();

        // Générer un nouveau sessionId pour la nouvelle conversation
        this.sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substring(2, 11);
        localStorage.setItem(this.SESSION_KEY, this.sessionId);

        this.messagesContainer.innerHTML = this.getWelcomeHTML();
        this.initSuggestionChips();
    }

    getWelcomeHTML() {
        return `
            <div class="welcome-section">
                <div class="welcome-visual">
                    <svg class="welcome-svg" viewBox="0 0 200 200" fill="none">
                        <circle class="breath-circle breath-1" cx="100" cy="100" r="80" stroke="#A5D6A7" stroke-width="1" fill="none" opacity="0.3"/>
                        <circle class="breath-circle breath-2" cx="100" cy="100" r="60" stroke="#81C784" stroke-width="1" fill="none" opacity="0.5"/>
                        <circle class="breath-circle breath-3" cx="100" cy="100" r="40" stroke="#66BB6A" stroke-width="1.5" fill="none" opacity="0.7"/>
                        <path class="yoga-pose" d="M100 60 Q85 90 80 120 M100 60 Q115 90 120 120 M80 120 Q90 125 100 120 Q110 125 120 120" stroke="#5D8A5E" stroke-width="2" fill="none" stroke-linecap="round"/>
                    </svg>
                </div>
                <h2 class="welcome-title">Bienvenue dans votre espace bien-être</h2>
                <p class="welcome-text">
                    Je suis votre guide personnel pour améliorer votre souplesse et votre mobilité.
                    Posez-moi vos questions sur les étirements, les exercices de flexibilité,
                    ou comment prendre soin de votre corps au quotidien.
                </p>
                <div class="suggestions">
                    <button class="suggestion-chip" data-message="Comment améliorer ma souplesse du dos ?">
                        <span class="chip-icon">🌿</span>
                        Souplesse du dos
                    </button>
                    <button class="suggestion-chip" data-message="Quels étirements faire le matin au réveil ?">
                        <span class="chip-icon">☀️</span>
                        Routine matinale
                    </button>
                    <button class="suggestion-chip" data-message="Comment assouplir mes hanches pour le grand écart ?">
                        <span class="chip-icon">🧘</span>
                        Flexibilité hanches
                    </button>
                </div>
            </div>
        `;
    }

    // ===== Input Handling =====

    handleInputChange() {
        const length = this.messageInput.value.length;
        this.charCount.textContent = `${length} / 2000`;
        this.updateSendButton();
    }

    handleKeyDown(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            this.sendMessage();
        }
    }

    autoResize() {
        this.messageInput.style.height = 'auto';
        this.messageInput.style.height = Math.min(this.messageInput.scrollHeight, 120) + 'px';
    }

    updateSendButton() {
        const hasText = this.messageInput.value.trim().length > 0;
        this.sendBtn.disabled = !hasText || this.isLoading;
    }

    setLoading(loading) {
        this.isLoading = loading;
        this.messageInput.disabled = loading;
        this.updateSendButton();

        if (loading) {
            this.showTypingIndicator();
        } else {
            this.hideTypingIndicator();
        }
    }

    // ===== Message Rendering =====

    renderMessages() {
        // Clear and render messages if we have history
        if (this.history.length > 0) {
            this.messagesContainer.innerHTML = '';
            this.history.forEach(msg => {
                this.addMessageToDOM(msg.role, msg.content, msg.timestamp, false);
            });
            this.scrollToBottom();
        }
    }

    addMessageToDOM(role, content, timestamp = null, animate = true) {
        // Remove welcome section if present
        const welcome = this.messagesContainer.querySelector('.welcome-section');
        if (welcome) {
            welcome.style.opacity = '0';
            welcome.style.transform = 'translateY(-10px)';
            setTimeout(() => welcome.remove(), 200);
        }

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${role}`;
        if (!animate) {
            messageDiv.style.animation = 'none';
        }

        const time = timestamp ? new Date(timestamp) : new Date();
        const timeStr = time.toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit'
        });

        const formattedContent = role === 'assistant'
            ? this.formatMarkdown(content)
            : this.escapeHtml(content);

        messageDiv.innerHTML = `
            <div class="message-bubble">
                <div class="message-content">${formattedContent}</div>
            </div>
            <span class="message-time">${timeStr}</span>
        `;

        this.messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }

    showTypingIndicator() {
        const indicator = document.createElement('div');
        indicator.className = 'typing-indicator';
        indicator.id = 'typingIndicator';
        indicator.innerHTML = `
            <div class="typing-bubble">
                <div class="typing-header">
                    <svg class="typing-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M12 6v6l4 2"/>
                    </svg>
                    <div>
                        <div class="typing-text">Analyse en cours...</div>
                        <div class="typing-subtext">Je réfléchis pour vous créer une réponse de qualité</div>
                    </div>
                </div>
                <div class="typing-progress">
                    <div class="typing-progress-bar"></div>
                </div>
                <div class="typing-dots">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;
        this.messagesContainer.appendChild(indicator);
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) {
            indicator.remove();
        }
    }

    scrollToBottom() {
        requestAnimationFrame(() => {
            this.messagesContainer.scrollTo({
                top: this.messagesContainer.scrollHeight,
                behavior: 'smooth'
            });
        });
    }

    // ===== Markdown Formatting =====

    formatMarkdown(text) {
        // Escape HTML first
        let html = this.escapeHtml(text);

        // Code blocks (must be before inline code)
        html = html.replace(/```(\w*)\n?([\s\S]*?)```/g, '<pre><code>$2</code></pre>');

        // Inline code
        html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

        // Bold
        html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        html = html.replace(/__([^_]+)__/g, '<strong>$1</strong>');

        // Italic
        html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
        html = html.replace(/_([^_]+)_/g, '<em>$1</em>');

        // Headers
        html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
        html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
        html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');

        // Blockquotes
        html = html.replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>');

        // Unordered lists
        html = html.replace(/^[\-\*] (.+)$/gm, '<li>$1</li>');
        html = html.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>');

        // Ordered lists
        html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');

        // Paragraphs (double newlines)
        html = html.replace(/\n\n/g, '</p><p>');
        html = '<p>' + html + '</p>';

        // Clean up empty paragraphs
        html = html.replace(/<p><\/p>/g, '');
        html = html.replace(/<p>(<h[123]>)/g, '$1');
        html = html.replace(/(<\/h[123]>)<\/p>/g, '$1');
        html = html.replace(/<p>(<ul>)/g, '$1');
        html = html.replace(/(<\/ul>)<\/p>/g, '$1');
        html = html.replace(/<p>(<blockquote>)/g, '$1');
        html = html.replace(/(<\/blockquote>)<\/p>/g, '$1');
        html = html.replace(/<p>(<pre>)/g, '$1');
        html = html.replace(/(<\/pre>)<\/p>/g, '$1');

        // Single newlines to <br>
        html = html.replace(/\n/g, '<br>');

        return html;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // ===== API Communication =====

    async sendMessage(customMessage = null) {
        const message = customMessage || this.messageInput.value.trim();
        if (!message || this.isLoading) return;

        // Clear input
        this.messageInput.value = '';
        this.messageInput.style.height = 'auto';
        this.handleInputChange();

        // Add user message
        const timestamp = Date.now();
        this.addMessageToDOM('user', message, timestamp);
        this.history.push({ role: 'user', content: message, timestamp });
        this.saveHistory();

        // Prepare API history (without timestamps)
        const apiHistory = this.history.map(({ role, content }) => ({ role, content }));

        // Start loading
        this.setLoading(true);

        try {
            const response = await this.fetchWithTimeout(this.API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: message,
                    sessionId: this.sessionId,
                    history: apiHistory.slice(0, -1) // Exclude current message from history
                }),
            }, this.TIMEOUT);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            // Extract response (handle different response formats)
            let assistantMessage = '';

            // Handle array response (n8n returns array)
            const responseData = Array.isArray(data) ? data[0] : data;

            if (typeof responseData === 'string') {
                assistantMessage = responseData;
            } else if (responseData.output) {
                assistantMessage = responseData.output;
            } else if (responseData.response) {
                assistantMessage = responseData.response;
            } else if (responseData.message) {
                assistantMessage = responseData.message;
            } else if (responseData.text) {
                assistantMessage = responseData.text;
            } else if (responseData.answer) {
                assistantMessage = responseData.answer;
            } else {
                assistantMessage = JSON.stringify(responseData);
            }

            // Fix escaped newlines from API
            assistantMessage = assistantMessage.replace(/\\n/g, '\n');

            // Add assistant message
            const responseTimestamp = Date.now();
            this.addMessageToDOM('assistant', assistantMessage, responseTimestamp);
            this.history.push({
                role: 'assistant',
                content: assistantMessage,
                timestamp: responseTimestamp
            });
            this.saveHistory();

        } catch (error) {
            console.error('Error:', error);
            this.showToast(this.getErrorMessage(error));
        } finally {
            this.setLoading(false);
            this.messageInput.focus();
        }
    }

    async fetchWithTimeout(url, options, timeout) {
        const controller = new AbortController();
        const id = setTimeout(() => controller.abort(), timeout);

        try {
            const response = await fetch(url, {
                ...options,
                signal: controller.signal
            });
            clearTimeout(id);
            return response;
        } catch (error) {
            clearTimeout(id);
            throw error;
        }
    }

    getErrorMessage(error) {
        if (error.name === 'AbortError') {
            return 'La requête a pris trop de temps. Veuillez réessayer.';
        } else if (!navigator.onLine) {
            return 'Vous semblez être hors ligne. Vérifiez votre connexion internet.';
        } else {
            return 'Oups, je n\'ai pas pu répondre. Réessayez dans quelques instants.';
        }
    }

    // ===== Toast Notifications =====

    showToast(message) {
        this.toastMessage.textContent = message;
        this.errorToast.classList.add('show');

        // Auto-hide after 5 seconds
        this.toastTimeout = setTimeout(() => this.hideToast(), 5000);
    }

    hideToast() {
        this.errorToast.classList.remove('show');
        if (this.toastTimeout) {
            clearTimeout(this.toastTimeout);
        }
    }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    window.chat = new FlexFlowChat();
});
