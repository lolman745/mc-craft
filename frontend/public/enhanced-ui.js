// Enhanced UI JavaScript for Beautiful Chat App
console.log("Enhanced UI JavaScript loaded");

// UI Enhancement Class
class EnhancedChatUI {
    constructor() {
        this.isLoading = false;
        this.animationQueue = [];
        this.heartAnimations = [];
        this.fireworks = [];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupAnimations();
        this.setupLoadingStates();
        this.setupResponsiveHandlers();
        this.setupKeyboardShortcuts();
    }

    // Event Listeners Setup
    setupEventListeners() {
        // Mode selection buttons
        const modeButtons = document.querySelectorAll('.mode-btn');
        modeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleModeSelection(e));
            btn.addEventListener('mouseenter', () => this.addButtonHoverEffect(btn));
        });

        // Enhanced input interactions
        const inputs = document.querySelectorAll('.enhanced-input');
        inputs.forEach(input => {
            input.addEventListener('focus', () => this.handleInputFocus(input));
            input.addEventListener('blur', () => this.handleInputBlur(input));
            input.addEventListener('input', () => this.handleInputChange(input));
        });

        // Enhanced button interactions
        const buttons = document.querySelectorAll('.enhanced-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => this.addClickRipple(btn));
        });

        // Chat interactions
        this.setupChatInteractions();
        
        // Media controls
        this.setupMediaControls();

        // Message interactions
        this.setupMessageInteractions();

        // Window resize
        window.addEventListener('resize', () => this.handleResize());
    }

    // Mode Selection Handler
    handleModeSelection(e) {
        const button = e.currentTarget;
        this.showLoadingAnimation();
        
        // Add selection animation
        button.style.transform = 'scale(0.95)';
        button.style.transition = 'transform 0.1s ease';
        
        setTimeout(() => {
            button.style.transform = 'scale(1.05)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
                this.hideLoadingAnimation();
            }, 150);
        }, 100);

        // Add sparkle effect
        this.addSparkleEffect(button);
    }

    // Input Enhancement Functions
    handleInputFocus(input) {
        const wrapper = input.closest('.input-wrapper');
        wrapper.classList.add('focused');
        
        // Add glow animation
        input.style.boxShadow = '0 0 20px rgba(50, 205, 50, 0.3)';
        
        // Animate label if exists
        const label = wrapper.querySelector('label');
        if (label) {
            label.style.transform = 'translateY(-25px) scale(0.8)';
            label.style.color = 'var(--medium-green)';
        }
    }

    handleInputBlur(input) {
        const wrapper = input.closest('.input-wrapper');
        wrapper.classList.remove('focused');
        
        input.style.boxShadow = '';
        
        const label = wrapper.querySelector('label');
        if (label && !input.value) {
            label.style.transform = '';
            label.style.color = '';
        }
    }

    handleInputChange(input) {
        // Real-time validation visual feedback
        if (input.type === 'password') {
            this.validatePasswordStrength(input);
        }
        
        // Auto-expand for message input
        if (input.id === 'message') {
            input.style.height = 'auto';
            input.style.height = Math.min(input.scrollHeight, 120) + 'px';
        }
    }

    // Password Strength Validator
    validatePasswordStrength(input) {
        const strength = this.calculatePasswordStrength(input.value);
        const indicator = input.nextElementSibling;
        
        if (!indicator || !indicator.classList.contains('strength-indicator')) {
            const strengthDiv = document.createElement('div');
            strengthDiv.className = 'strength-indicator';
            strengthDiv.innerHTML = `
                <div class="strength-bar">
                    <div class="strength-fill"></div>
                </div>
                <span class="strength-text"></span>
            `;
            input.parentNode.insertBefore(strengthDiv, input.nextSibling);
        }
        
        this.updateStrengthIndicator(input.nextElementSibling, strength);
    }

    calculatePasswordStrength(password) {
        let score = 0;
        if (password.length >= 8) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;
        return score;
    }

    updateStrengthIndicator(indicator, strength) {
        const fill = indicator.querySelector('.strength-fill');
        const text = indicator.querySelector('.strength-text');
        
        const colors = ['#ff4444', '#ff8844', '#ffaa44', '#88ff44', '#44ff44'];
        const labels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
        
        fill.style.width = (strength * 20) + '%';
        fill.style.backgroundColor = colors[strength - 1] || colors[0];
        text.textContent = labels[strength - 1] || labels[0];
        text.style.color = colors[strength - 1] || colors[0];
    }

    // Button Enhancements
    addButtonHoverEffect(button) {
        // Create hover particles
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                this.createHoverParticle(button);
            }, i * 100);
        }
    }

    createHoverParticle(button) {
        const particle = document.createElement('div');
        particle.className = 'hover-particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: var(--medium-green);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: particleFloat 1s ease-out forwards;
        `;
        
        const rect = button.getBoundingClientRect();
        particle.style.left = (rect.left + Math.random() * rect.width) + 'px';
        particle.style.top = (rect.top + rect.height) + 'px';
        
        document.body.appendChild(particle);
        
        // Add particle animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes particleFloat {
                0% { transform: translateY(0) scale(1); opacity: 1; }
                100% { transform: translateY(-30px) scale(0); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        setTimeout(() => {
            particle.remove();
            style.remove();
        }, 1000);
    }

    addClickRipple(button) {
        const ripple = document.createElement('span');
        ripple.className = 'click-ripple';
        
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            width: ${size}px;
            height: ${size}px;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%) scale(0);
            animation: rippleEffect 0.6s ease-out;
            pointer-events: none;
        `;
        
        const existingRipple = button.querySelector('.click-ripple');
        if (existingRipple) {
            existingRipple.remove();
        }
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        // Add ripple animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes rippleEffect {
                0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
                100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // Chat Interactions
    setupChatInteractions() {
        // Message hover effects
        document.addEventListener('mouseover', (e) => {
            if (e.target.closest('.message-item')) {
                this.addMessageHoverEffect(e.target.closest('.message-item'));
            }
        });

        // Smooth scrolling for chat window
        const chatWindow = document.getElementById('chat-window');
        if (chatWindow) {
            chatWindow.addEventListener('scroll', this.throttle(() => {
                this.updateScrollIndicator(chatWindow);
            }, 100));
        }

        // Auto-scroll to bottom for new messages
        this.setupAutoScroll();
    }

    addMessageHoverEffect(message) {
        if (message.dataset.hoverEffectAdded) return;
        message.dataset.hoverEffectAdded = 'true';
        
        const originalTransform = message.style.transform;
        const originalBoxShadow = message.style.boxShadow;
        
        message.addEventListener('mouseenter', () => {
            message.style.transform = 'translateY(-3px) scale(1.02)';
            message.style.boxShadow = '0 8px 25px rgba(144, 238, 144, 0.4)';
        });
        
        message.addEventListener('mouseleave', () => {
            message.style.transform = originalTransform;
            message.style.boxShadow = originalBoxShadow;
        });
    }

    setupAutoScroll() {
        const chatWindow = document.getElementById('chat-window');
        const messageList = document.getElementById('message-list');
        
        if (chatWindow && messageList) {
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
                        this.smoothScrollToBottom(chatWindow);
                    }
                });
            });
            
            observer.observe(messageList, { childList: true });
        }
    }

    smoothScrollToBottom(element) {
        const scrollHeight = element.scrollHeight;
        const clientHeight = element.clientHeight;
        const maxScrollTop = scrollHeight - clientHeight;
        
        const startScrollTop = element.scrollTop;
        const distance = maxScrollTop - startScrollTop;
        const duration = 300;
        let startTime = null;
        
        const animateScroll = (currentTime) => {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);
            
            const easeInOutQuad = progress < 0.5 
                ? 2 * progress * progress 
                : 1 - Math.pow(-2 * progress + 2, 2) / 2;
            
            element.scrollTop = startScrollTop + distance * easeInOutQuad;
            
            if (progress < 1) {
                requestAnimationFrame(animateScroll);
            }
        };
        
        requestAnimationFrame(animateScroll);
    }

    // Media Controls
    setupMediaControls() {
        // File upload animations
        const fileInputs = document.querySelectorAll('input[type="file"]');
        fileInputs.forEach(input => {
            input.addEventListener('change', (e) => this.handleFileUpload(e));
        });

        // Drag and drop support
        this.setupDragAndDrop();
    }

    handleFileUpload(e) {
        const files = e.target.files;
        if (files.length > 0) {
            this.showUploadProgress();
            
            // Simulate upload progress
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 15;
                this.updateUploadProgress(Math.min(progress, 100));
                
                if (progress >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        this.hideUploadProgress();
                        this.showUploadSuccess();
                    }, 500);
                }
            }, 200);
        }
    }

    setupDragAndDrop() {
        const chatWindow = document.getElementById('chat-window');
        if (!chatWindow) return;
        
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            chatWindow.addEventListener(eventName, this.preventDefaults, false);
        });
        
        ['dragenter', 'dragover'].forEach(eventName => {
            chatWindow.addEventListener(eventName, () => this.highlight(chatWindow), false);
        });
        
        ['dragleave', 'drop'].forEach(eventName => {
            chatWindow.addEventListener(eventName, () => this.unhighlight(chatWindow), false);
        });
        
        chatWindow.addEventListener('drop', (e) => this.handleDrop(e), false);
    }

    preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    highlight(element) {
        element.classList.add('drag-over');
        if (!document.querySelector('.drag-overlay')) {
            const overlay = document.createElement('div');
            overlay.className = 'drag-overlay';
            overlay.innerHTML = `
                <div class="drag-content">
                    <div class="drag-icon">📎</div>
                    <p>Drop files here to share</p>
                </div>
            `;
            element.appendChild(overlay);
        }
    }

    unhighlight(element) {
        element.classList.remove('drag-over');
        const overlay = element.querySelector('.drag-overlay');
        if (overlay) {
            overlay.remove();
        }
    }

    handleDrop(e) {
        const files = e.dataTransfer.files;
        this.handleFileUpload({ target: { files } });
    }

    // Progress Indicators
    showUploadProgress() {
        const progress = document.createElement('div');
        progress.className = 'upload-progress';
        progress.innerHTML = `
            <div class="progress-bar">
                <div class="progress-fill"></div>
            </div>
            <span class="progress-text">Uploading... 0%</span>
        `;
        document.body.appendChild(progress);
    }

    updateUploadProgress(percent) {
        const progress = document.querySelector('.upload-progress');
        if (progress) {
            const fill = progress.querySelector('.progress-fill');
            const text = progress.querySelector('.progress-text');
            fill.style.width = percent + '%';
            text.textContent = `Uploading... ${Math.round(percent)}%`;
        }
    }

    hideUploadProgress() {
        const progress = document.querySelector('.upload-progress');
        if (progress) {
            progress.style.opacity = '0';
            setTimeout(() => progress.remove(), 300);
        }
    }

    showUploadSuccess() {
        this.showToast('✅ Upload successful!', 'success');
    }

    // Message Interactions
    setupMessageInteractions() {
        // Double-click to like
        document.addEventListener('dblclick', (e) => {
            if (e.target.closest('.message-item')) {
                this.likeMessage(e.target.closest('.message-item'));
            }
        });

        // Long press for options (mobile)
        let longPressTimer;
        document.addEventListener('touchstart', (e) => {
            if (e.target.closest('.message-item')) {
                longPressTimer = setTimeout(() => {
                    this.showMessageOptions(e.target.closest('.message-item'));
                }, 500);
            }
        });

        document.addEventListener('touchend', () => {
            clearTimeout(longPressTimer);
        });
    }

    likeMessage(message) {
        // Create heart animation
        this.createHeartAnimation(message);
        
        // Add like indicator
        if (!message.querySelector('.like-indicator')) {
            const like = document.createElement('div');
            like.className = 'like-indicator';
            like.innerHTML = '❤️';
            like.style.cssText = `
                position: absolute;
                bottom: -10px;
                right: 10px;
                font-size: 16px;
                animation: likePopIn 0.5s ease-out;
            `;
            message.appendChild(like);
        }
    }

    createHeartAnimation(element) {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '❤️';
                heart.style.cssText = `
                    position: absolute;
                    font-size: 20px;
                    pointer-events: none;
                    z-index: 1000;
                    animation: heartFloat 2s ease-out forwards;
                `;
                
                const rect = element.getBoundingClientRect();
                heart.style.left = (rect.left + Math.random() * rect.width) + 'px';
                heart.style.top = rect.top + 'px';
                
                document.body.appendChild(heart);
                
                setTimeout(() => heart.remove(), 2000);
            }, i * 100);
        }
    }

    // Animations
    setupAnimations() {
        // Add CSS animations dynamically
        const style = document.createElement('style');
        style.textContent = `
            @keyframes likePopIn {
                0% { transform: scale(0) rotate(-180deg); opacity: 0; }
                50% { transform: scale(1.3) rotate(0deg); opacity: 1; }
                100% { transform: scale(1) rotate(0deg); opacity: 1; }
            }
            
            @keyframes heartFloat {
                0% { transform: translateY(0) scale(1) rotate(0deg); opacity: 1; }
                100% { transform: translateY(-100px) scale(1.5) rotate(180deg); opacity: 0; }
            }
            
            .drag-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(144, 238, 144, 0.1);
                display: flex;
                align-items: center;
                justify-content: center;
                border: 2px dashed var(--medium-green);
                border-radius: var(--border-radius-md);
                z-index: 1000;
                animation: fadeIn 0.3s ease;
            }
            
            .drag-content {
                text-align: center;
                color: var(--dark-green);
            }
            
            .drag-icon {
                font-size: 48px;
                margin-bottom: 10px;
                animation: bounce 1s infinite;
            }
            
            @keyframes bounce {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-10px); }
            }
            
            .upload-progress {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: var(--white);
                padding: 20px;
                border-radius: var(--border-radius-md);
                box-shadow: var(--shadow-heavy);
                z-index: 1001;
                min-width: 300px;
                text-align: center;
                animation: fadeIn 0.3s ease;
            }
            
            .progress-bar {
                width: 100%;
                height: 8px;
                background: rgba(144, 238, 144, 0.2);
                border-radius: 4px;
                margin-bottom: 10px;
                overflow: hidden;
            }
            
            .progress-fill {
                height: 100%;
                background: var(--accent-gradient);
                transition: width 0.3s ease;
                border-radius: 4px;
            }
            
            .progress-text {
                color: var(--dark-green);
                font-weight: 500;
            }
        `;
        document.head.appendChild(style);
    }

    // Loading States
    setupLoadingStates() {
        this.loadingOverlay = document.getElementById('loadingOverlay');
    }

    showLoadingAnimation() {
        if (this.loadingOverlay) {
            this.loadingOverlay.classList.add('active');
        }
    }

    hideLoadingAnimation() {
        if (this.loadingOverlay) {
            setTimeout(() => {
                this.loadingOverlay.classList.remove('active');
            }, 1000);
        }
    }

    // Toast Notifications
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: var(--accent-gradient);
            color: var(--white);
            border-radius: var(--border-radius-md);
            box-shadow: var(--shadow-medium);
            z-index: 1002;
            animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
            font-weight: 500;
        `;
        
        document.body.appendChild(toast);
        
        // Add slide animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            @keyframes fadeOut {
                to { opacity: 0; transform: translateX(100%); }
            }
        `;
        document.head.appendChild(style);
        
        setTimeout(() => {
            toast.remove();
            style.remove();
        }, 3000);
    }

    // Keyboard Shortcuts
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + Enter to send message
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                const messageInput = document.getElementById('message');
                const sendButton = document.getElementById('send');
                if (messageInput && messageInput.value.trim() && sendButton) {
                    sendButton.click();
                }
            }
            
            // Escape to cancel reply
            if (e.key === 'Escape') {
                const replyPreview = document.getElementById('reply-preview');
                if (replyPreview && replyPreview.style.display !== 'none') {
                    if (window.cancelReply) {
                        window.cancelReply();
                    }
                }
            }
            
            // Arrow keys for message navigation
            if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                const messageInput = document.getElementById('message');
                if (document.activeElement === messageInput && !messageInput.value) {
                    // Navigate through message history
                    this.navigateMessageHistory(e.key === 'ArrowUp');
                }
            }
        });
    }

    navigateMessageHistory(up) {
        // This would integrate with your existing chat history
        console.log('Navigate message history:', up ? 'up' : 'down');
    }

    // Responsive Handlers
    setupResponsiveHandlers() {
        this.handleResize();
    }

    handleResize() {
        // Adjust UI based on screen size
        const width = window.innerWidth;
        const chatContainer = document.getElementById('chat-container');
        
        if (chatContainer) {
            if (width < 768) {
                chatContainer.classList.add('mobile-layout');
            } else {
                chatContainer.classList.remove('mobile-layout');
            }
        }
        
        // Update chat window height on mobile
        if (width < 480) {
            const chatWindow = document.getElementById('chat-window');
            if (chatWindow) {
                const viewport = window.visualViewport || window;
                chatWindow.style.height = Math.min(viewport.height * 0.6, 400) + 'px';
            }
        }
    }

    // Utility Functions
    throttle(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Fireworks Effect (for special occasions)
    createFireworks() {
        const canvas = document.getElementById('fireworksCanvas');
        if (!canvas) return;
        
        canvas.style.display = 'block';
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const fireworks = [];
        
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                fireworks.push(this.createFirework(canvas.width, canvas.height));
            }, i * 500);
        }
        
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            fireworks.forEach((firework, index) => {
                if (firework.update(ctx)) {
                    fireworks.splice(index, 1);
                }
            });
            
            if (fireworks.length > 0) {
                requestAnimationFrame(animate);
            } else {
                canvas.style.display = 'none';
            }
        };
        
        animate();
    }

    createFirework(canvasWidth, canvasHeight) {
        return {
            x: Math.random() * canvasWidth,
            y: canvasHeight,
            targetY: Math.random() * canvasHeight * 0.5,
            particles: [],
            exploded: false,
            
            update(ctx) {
                if (!this.exploded) {
                    this.y -= 5;
                    ctx.fillStyle = '#90ee90';
                    ctx.fillRect(this.x, this.y, 3, 10);
                    
                    if (this.y <= this.targetY) {
                        this.explode();
                    }
                } else {
                    let allDead = true;
                    this.particles.forEach(particle => {
                        particle.update(ctx);
                        if (particle.life > 0) allDead = false;
                    });
                    return allDead;
                }
                return false;
            },
            
            explode() {
                this.exploded = true;
                for (let i = 0; i < 20; i++) {
                    this.particles.push({
                        x: this.x,
                        y: this.y,
                        vx: (Math.random() - 0.5) * 10,
                        vy: (Math.random() - 0.5) * 10,
                        life: 1,
                        color: `hsl(${Math.random() * 60 + 90}, 70%, 60%)`,
                        
                        update(ctx) {
                            this.x += this.vx;
                            this.y += this.vy;
                            this.vy += 0.1;
                            this.life -= 0.02;
                            
                            ctx.globalAlpha = this.life;
                            ctx.fillStyle = this.color;
                            ctx.fillRect(this.x, this.y, 3, 3);
                            ctx.globalAlpha = 1;
                        }
                    });
                }
            }
        };
    }

    // Special Effects
    addSparkleEffect(element) {
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.innerHTML = '✨';
                sparkle.style.cssText = `
                    position: absolute;
                    font-size: 16px;
                    pointer-events: none;
                    z-index: 1000;
                    animation: sparkle 1s ease-out forwards;
                `;
                
                const rect = element.getBoundingClientRect();
                sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
                sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
                
                document.body.appendChild(sparkle);
                
                // Add sparkle animation
                const style = document.createElement('style');
                style.textContent = `
                    @keyframes sparkle {
                        0% { 
                            transform: scale(0) rotate(0deg); 
                            opacity: 1; 
                        }
                        50% { 
                            transform: scale(1.2) rotate(180deg); 
                            opacity: 0.8; 
                        }
                        100% { 
                            transform: scale(0) rotate(360deg); 
                            opacity: 0; 
                        }
                    }
                `;
                document.head.appendChild(style);
                
                setTimeout(() => {
                    sparkle.remove();
                    style.remove();
                }, 1000);
            }, i * 100);
        }
    }
}

// Initialize Enhanced UI
document.addEventListener('DOMContentLoaded', () => {
    console.log("Initializing Enhanced Chat UI...");
    window.enhancedChatUI = new EnhancedChatUI();
    
    // Add some initial loading animation
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 500);
});

// Global functions for compatibility
window.showFireworks = () => {
    if (window.enhancedChatUI) {
        window.enhancedChatUI.createFireworks();
    }
};

window.showToast = (message, type) => {
    if (window.enhancedChatUI) {
        window.enhancedChatUI.showToast(message, type);
    }
};

// Add loaded class for CSS animations
const loadedStyle = document.createElement('style');
loadedStyle.textContent = `
    body:not(.loaded) * {
        animation-play-state: paused !important;
    }
    
    body.loaded * {
        animation-play-state: running !important;
    }
`;
document.head.appendChild(loadedStyle);