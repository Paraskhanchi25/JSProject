// ============================================================
// TradeSphere — Utility Functions
// ============================================================

class Utils {
    static formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
    }

    static formatNumber(num) {
        if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
        if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
        if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K';
        return num.toLocaleString();
    }

    static formatPercent(val) {
        const sign = val >= 0 ? '+' : '';
        return `${sign}${val.toFixed(2)}%`;
    }

    static formatTime(date) {
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }

    static formatDate(date) {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }

    static formatDateTime(date) {
        return `${this.formatDate(date)} ${this.formatTime(date)}`;
    }

    static randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    static randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    // Generates realistic stock price movement using geometric Brownian motion approximation
    static generatePriceMovement(currentPrice, volatility = 0.02) {
        const drift = 0.0001;
        const randomShock = (Math.random() - 0.5) * 2;
        const change = currentPrice * (drift + volatility * randomShock);
        return Math.max(currentPrice + change, 0.01);
    }

    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => { clearTimeout(timeout); func(...args); };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    static throttle(func, limit) {
        let inThrottle;
        return function (...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    static getPasswordStrength(password) {
        let score = 0;
        if (password.length >= 8) score++;
        if (password.length >= 12) score++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
        if (/\d/.test(password)) score++;
        if (/[^a-zA-Z\d]/.test(password)) score++;
        const labels = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'];
        const colors = ['#ff4757', '#ff6b6b', '#ffa502', '#2ed573', '#00d2d3'];
        return { score, label: labels[Math.min(score, 4)], color: colors[Math.min(score, 4)], percent: Math.min(score * 25, 100) };
    }

    static showToast(message, type = 'info', duration = 3000) {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span class="toast-msg">${message}</span><button class="toast-close" onclick="this.parentElement.remove()">✕</button>`;
        container.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, duration);
    }

    static playSound(type) {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            gain.gain.value = 0.05;
            if (type === 'buy') { osc.frequency.value = 800; osc.type = 'sine'; }
            else if (type === 'sell') { osc.frequency.value = 400; osc.type = 'sine'; }
            else if (type === 'success') { osc.frequency.value = 1200; osc.type = 'sine'; }
            else if (type === 'error') { osc.frequency.value = 200; osc.type = 'sawtooth'; }
            else { osc.frequency.value = 600; osc.type = 'sine'; }
            osc.start();
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
            osc.stop(ctx.currentTime + 0.3);
        } catch (e) { /* silently fail if audio context not available */ }
    }

    static triggerConfetti() {
        if (typeof confetti === 'function') {
            confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors: ['#00d2d3', '#2ed573', '#ffa502', '#ff6b6b'] });
        }
    }

    static createSkeletonLoader(count = 3) {
        let html = '';
        for (let i = 0; i < count; i++) {
            html += `<div class="skeleton-item"><div class="skeleton-line w-40"></div><div class="skeleton-line w-60"></div><div class="skeleton-line w-80"></div></div>`;
        }
        return html;
    }

    static saveToStorage(key, data) {
        try { localStorage.setItem(`tradesphere_${key}`, JSON.stringify(data)); } catch (e) { console.warn('Storage save failed:', e); }
    }

    static loadFromStorage(key) {
        try { const data = localStorage.getItem(`tradesphere_${key}`); return data ? JSON.parse(data) : null; } catch (e) { return null; }
    }

    static removeFromStorage(key) {
        try { localStorage.removeItem(`tradesphere_${key}`); } catch (e) { /* ignore */ }
    }

    static getInvestorLevel(xp) {
        if (xp >= 2000) return { level: 'Legend Investor', icon: '🏆', next: Infinity, color: '#ffd700' };
        if (xp >= 1000) return { level: 'Pro', icon: '💎', next: 2000, color: '#00d2d3' };
        if (xp >= 400) return { level: 'Intermediate', icon: '📊', next: 1000, color: '#2ed573' };
        return { level: 'Beginner', icon: '🌱', next: 400, color: '#a4b0be' };
    }
}
