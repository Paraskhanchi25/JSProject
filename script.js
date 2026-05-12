// ============================================================
// TradeSphere — Main Application Controller
// ============================================================
class TradeSphere {
    constructor() {
        this.state = {
            user: null,
            balance: 100000,
            portfolio: {},
            watchlist: [],
            transactions: [],
            achievements: [],
            xp: 0,
            currentPage: 'dashboard',
            selectedStock: null,
            tradeAction: 'buy',
            marketOpen: true,
            theme: 'dark',
            dailyChallenge: null,
            challengeProgress: 0,
            portfolioHistory: [],
            sessionTrades: 0,
            dailyProfit: 0
        };
        this.stocks = JSON.parse(JSON.stringify(STOCKS_DATA));
        this.chartManager = new ChartManager();
        this.intervals = [];
        this.init();
    }

    async init() {
        this.loadState();
        this.initStockHistory();
        await this.showLoadingScreen();
        if (this.state.user) {
            this.showApp();
        } else {
            document.getElementById('authScreen').classList.remove('hidden');
        }
        this.bindEvents();
    }

    showLoadingScreen() {
        return new Promise(resolve => {
            const ls = document.getElementById('loadingScreen');
            const statuses = ['Connecting to market servers...','Loading stock data...','Initializing charts...','Preparing dashboard...','Ready!'];
            let i = 0;
            const si = setInterval(() => {
                if (i < statuses.length) {
                    document.querySelector('.loader-status').textContent = statuses[i];
                    i++;
                } else {
                    clearInterval(si);
                    ls.classList.add('fade-out');
                    setTimeout(() => { ls.style.display = 'none'; resolve(); }, 600);
                }
            }, 400);
        });
    }

    loadState() {
        const saved = Utils.loadFromStorage('state');
        if (saved) {
            Object.assign(this.state, saved);
            if (saved.stocks) this.stocks = saved.stocks;
        }
    }

    saveState() {
        const toSave = { ...this.state, stocks: this.stocks };
        Utils.saveToStorage('state', toSave);
    }

    initStockHistory() {
        this.stocks.forEach(stock => {
            if (!stock.history || stock.history.length === 0) {
                stock.history = [];
                let p = stock.basePrice;
                for (let i = 0; i < 50; i++) {
                    p = Utils.generatePriceMovement(p, 0.015);
                    stock.history.push({ price: p, time: new Date(Date.now() - (50 - i) * 60000).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) });
                }
                stock.price = p;
                stock.candlesticks = this.generateCandlesticks(stock);
            }
        });
    }

    generateCandlesticks(stock) {
        const candles = [];
        const h = stock.history;
        for (let i = 0; i < h.length; i += 5) {
            const slice = h.slice(i, i + 5);
            if (slice.length === 0) continue;
            const prices = slice.map(s => s.price);
            candles.push({ open: prices[0], close: prices[prices.length-1], high: Math.max(...prices), low: Math.min(...prices), time: slice[0].time });
        }
        return candles;
    }

    // ---- AUTH ----
    bindAuthEvents() {
        document.getElementById('loginForm').addEventListener('submit', e => { e.preventDefault(); this.handleLogin(); });
        document.getElementById('signupForm').addEventListener('submit', e => { e.preventDefault(); this.handleSignup(); });
        document.getElementById('showSignup').addEventListener('click', e => { e.preventDefault(); document.getElementById('loginForm').classList.add('hidden'); document.getElementById('signupForm').classList.remove('hidden'); });
        document.getElementById('showLogin').addEventListener('click', e => { e.preventDefault(); document.getElementById('signupForm').classList.add('hidden'); document.getElementById('loginForm').classList.remove('hidden'); });
        ['loginPassToggle','signupPassToggle'].forEach(id => {
            document.getElementById(id).addEventListener('click', function() {
                const inp = this.previousElementSibling;
                inp.type = inp.type === 'password' ? 'text' : 'password';
                this.textContent = inp.type === 'password' ? '\uD83D\uDC41' : '\uD83D\uDE48';
            });
        });
        document.getElementById('signupPassword').addEventListener('input', e => {
            const s = Utils.getPasswordStrength(e.target.value);
            const fill = document.querySelector('.strength-fill');
            fill.style.width = s.percent + '%';
            fill.style.background = s.color;
            document.querySelector('.strength-label').textContent = s.label;
        });
    }

    handleLogin() {
        const email = document.getElementById('loginEmail').value;
        const pass = document.getElementById('loginPassword').value;
        if (!email || !pass) { Utils.showToast('Please fill all fields', 'error'); return; }
        if (pass.length < 6) { Utils.showToast('Invalid credentials', 'error'); return; }
        this.state.user = { email, name: email.split('@')[0], joinDate: new Date().toISOString() };
        if (document.getElementById('rememberMe').checked) this.saveState();
        Utils.showToast('Welcome back, ' + this.state.user.name + '!', 'success');
        document.getElementById('authScreen').classList.add('hidden');
        this.showApp();
    }

    handleSignup() {
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const pass = document.getElementById('signupPassword').value;
        if (!name || !email || !pass) { Utils.showToast('Please fill all fields', 'error'); return; }
        if (pass.length < 8) { Utils.showToast('Password must be at least 8 characters', 'error'); return; }
        this.state.user = { name, email, joinDate: new Date().toISOString() };
        this.saveState();
        Utils.showToast('Account created! Welcome, ' + name + '!', 'success');
        document.getElementById('authScreen').classList.add('hidden');
        this.showApp();
    }

    // ---- NAVIGATION ----
    navigateTo(page) {
        this.state.currentPage = page;
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        const pageEl = document.getElementById('page' + page.charAt(0).toUpperCase() + page.slice(1));
        const navEl = document.querySelector('[data-page="' + page + '"]');
        if (pageEl) pageEl.classList.add('active');
        if (navEl) navEl.classList.add('active');
        // Close sidebar on mobile
        document.getElementById('sidebar').classList.remove('open');
        this.renderPage(page);
    }

    renderPage(page) {
        switch(page) {
            case 'dashboard': this.renderDashboard(); break;
            case 'market': this.renderMarket(); break;
            case 'portfolio': this.renderPortfolio(); break;
            case 'watchlist': this.renderWatchlist(); break;
            case 'history': this.renderHistory(); break;
            case 'leaderboard': this.renderLeaderboard(); break;
            case 'achievements': this.renderAchievements(); break;
        }
    }

    // ---- THEME ----
    toggleTheme() {
        this.state.theme = this.state.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', this.state.theme);
        document.querySelector('.theme-icon').textContent = this.state.theme === 'dark' ? '\uD83C\uDF19' : '\u2600\uFE0F';
        this.chartManager.updateAllChartThemes();
        this.checkAchievement('dark_mode');
        this.saveState();
    }

    // ---- SHOW APP ----
    showApp() {
        document.getElementById('mainApp').classList.remove('hidden');
        document.documentElement.setAttribute('data-theme', this.state.theme);
        document.querySelector('.theme-icon').textContent = this.state.theme === 'dark' ? '\uD83C\uDF19' : '\u2600\uFE0F';
        if (this.state.user) {
            document.getElementById('userName').textContent = this.state.user.name;
            document.getElementById('userAvatar').textContent = this.state.user.name.charAt(0).toUpperCase();
        }
        this.initDailyChallenge();
        this.startMarketSimulation();
        this.startClock();
        this.renderNewsTicker();
        this.renderTopTicker();
        this.navigateTo('dashboard');
    }

    // ---- CLOCK & MARKET STATUS ----
    startClock() {
        const update = () => {
            const now = new Date();
            document.getElementById('liveClock').textContent = Utils.formatTime(now);
            const h = now.getHours();
            this.state.marketOpen = (h >= 9 && h < 16);
            const ind = document.getElementById('marketIndicator');
            document.getElementById('marketStatusText').textContent = this.state.marketOpen ? 'Market Open' : 'After Hours';
            if (!this.state.marketOpen) ind.classList.add('closed'); else ind.classList.remove('closed');
        };
        update();
        this.intervals.push(setInterval(update, 1000));
    }

    // ---- NEWS TICKER ----
    renderNewsTicker() {
        const ticker = document.getElementById('newsTicker');
        const items = [...NEWS_HEADLINES, ...NEWS_HEADLINES];
        ticker.innerHTML = items.map(n => '<span class="news-item"><span class="sentiment ' + n.sentiment + '">' + n.sentiment + '</span> ' + n.text + '</span>').join('');
    }

    renderTopTicker() {
        const el = document.getElementById('topTicker');
        const top5 = this.stocks.slice(0, 5);
        el.innerHTML = top5.map(s => {
            const cls = s.changePercent >= 0 ? 'up' : 'down';
            const arrow = s.changePercent >= 0 ? '\u25B2' : '\u25BC';
            return '<span class="ticker-item ' + cls + '"><span class="symbol">' + s.symbol + '</span> $' + s.price.toFixed(2) + ' ' + arrow + ' ' + Math.abs(s.changePercent).toFixed(2) + '%</span>';
        }).join('');
    }

    // ---- MARKET SIMULATION ----
    startMarketSimulation() {
        const simulate = () => {
            this.stocks.forEach(stock => {
                const vol = stock.symbol === 'TSLA' || stock.symbol === 'NVDA' ? 0.025 : 0.015;
                const newPrice = Utils.generatePriceMovement(stock.price, vol);
                stock.change = newPrice - stock.basePrice;
                stock.changePercent = (stock.change / stock.basePrice) * 100;
                stock.high = Math.max(stock.high, newPrice);
                stock.low = Math.min(stock.low, newPrice);
                stock.volume += Utils.randomInt(1000, 50000);
                stock.price = newPrice;
                stock.history.push({ price: newPrice, time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) });
                if (stock.history.length > 100) stock.history.shift();
                stock.candlesticks = this.generateCandlesticks(stock);
            });
            this.renderTopTicker();
            if (this.state.currentPage === 'dashboard') this.updateDashboardLive();
            if (this.state.currentPage === 'market') this.renderMarket();
            if (this.state.currentPage === 'portfolio') this.renderPortfolio();
            if (this.state.currentPage === 'watchlist') this.renderWatchlist();
            this.updatePortfolioHistory();
            this.saveState();
        };
        this.intervals.push(setInterval(simulate, 3000));
    }

    updatePortfolioHistory() {
        const totalVal = this.state.balance + this.getPortfolioValue();
        this.state.portfolioHistory.push({ value: totalVal, time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) });
        if (this.state.portfolioHistory.length > 100) this.state.portfolioHistory.shift();
    }

    getPortfolioValue() {
        let val = 0;
        Object.entries(this.state.portfolio).forEach(([sym, hold]) => {
            const stock = this.stocks.find(s => s.symbol === sym);
            if (stock) val += stock.price * hold.qty;
        });
        return val;
    }

    getTotalInvested() {
        let inv = 0;
        Object.values(this.state.portfolio).forEach(h => { inv += h.avgPrice * h.qty; });
        return inv;
    }

    // ---- DASHBOARD ----
    renderDashboard() {
        const portVal = this.getPortfolioValue();
        const invested = this.getTotalInvested();
        const pnl = portVal - invested;
        document.getElementById('walletBalance').textContent = Utils.formatCurrency(this.state.balance);
        document.getElementById('statBalanceVal').textContent = Utils.formatCurrency(this.state.balance);
        document.getElementById('statInvestedVal').textContent = Utils.formatCurrency(invested);
        const pnlEl = document.getElementById('statPnlVal');
        pnlEl.textContent = Utils.formatCurrency(pnl);
        pnlEl.className = 'stat-value ' + (pnl >= 0 ? 'profit' : 'loss');
        document.getElementById('statTradesVal').textContent = this.state.transactions.length;

        // Portfolio chart
        const pCtx = document.getElementById('portfolioChart');
        if (this.state.portfolioHistory.length > 1) {
            const labels = this.state.portfolioHistory.map(p => p.time);
            const values = this.state.portfolioHistory.map(p => p.value);
            this.chartManager.createPortfolioChart(pCtx, { labels, values });
        } else {
            const labels = Array.from({length:20}, (_,i) => i+'m');
            const values = Array.from({length:20}, () => 100000 + Utils.randomInRange(-500, 500));
            this.chartManager.createPortfolioChart(pCtx, { labels, values });
        }

        // Sector chart
        const sectors = {};
        Object.entries(this.state.portfolio).forEach(([sym, h]) => {
            const stock = this.stocks.find(s => s.symbol === sym);
            if (stock) { sectors[stock.sector] = (sectors[stock.sector] || 0) + stock.price * h.qty; }
        });
        if (Object.keys(sectors).length > 0) {
            this.chartManager.createSectorChart(document.getElementById('sectorChart'), { labels: Object.keys(sectors), values: Object.values(sectors) });
        } else {
            this.chartManager.createSectorChart(document.getElementById('sectorChart'), { labels: ['No Holdings'], values: [1] });
        }

        // Top movers
        const sorted = [...this.stocks].sort((a,b) => b.changePercent - a.changePercent);
        document.getElementById('topMovers').innerHTML = sorted.slice(0,4).map(s => this.moverItemHTML(s)).join('');
        document.getElementById('topLosers').innerHTML = sorted.slice(-4).reverse().map(s => this.moverItemHTML(s)).join('');

        // Sentiment
        const avgChange = this.stocks.reduce((a,s) => a + s.changePercent, 0) / this.stocks.length;
        const angle = Math.max(-90, Math.min(90, avgChange * 30));
        document.getElementById('sentimentNeedle').style.transform = 'rotate(' + angle + 'deg)';
        const sentText = avgChange > 0.5 ? 'Bullish' : avgChange < -0.5 ? 'Bearish' : 'Neutral';
        document.getElementById('sentimentValue').textContent = sentText;

        // Challenge
        this.renderDailyChallenge();
    }

    updateDashboardLive() {
        const portVal = this.getPortfolioValue();
        const invested = this.getTotalInvested();
        const pnl = portVal - invested;
        document.getElementById('walletBalance').textContent = Utils.formatCurrency(this.state.balance);
        document.getElementById('statBalanceVal').textContent = Utils.formatCurrency(this.state.balance);
        document.getElementById('statInvestedVal').textContent = Utils.formatCurrency(invested);
        const pnlEl = document.getElementById('statPnlVal');
        pnlEl.textContent = Utils.formatCurrency(pnl);
        pnlEl.className = 'stat-value ' + (pnl >= 0 ? 'profit' : 'loss');
        if (this.state.portfolioHistory.length > 1) {
            this.chartManager.updatePortfolioChart({ labels: this.state.portfolioHistory.map(p => p.time), values: this.state.portfolioHistory.map(p => p.value) });
        }
        const sorted = [...this.stocks].sort((a,b) => b.changePercent - a.changePercent);
        document.getElementById('topMovers').innerHTML = sorted.slice(0,4).map(s => this.moverItemHTML(s)).join('');
        document.getElementById('topLosers').innerHTML = sorted.slice(-4).reverse().map(s => this.moverItemHTML(s)).join('');
        const avgChange = this.stocks.reduce((a,s) => a + s.changePercent, 0) / this.stocks.length;
        document.getElementById('sentimentNeedle').style.transform = 'rotate(' + Math.max(-90, Math.min(90, avgChange * 30)) + 'deg)';
        document.getElementById('sentimentValue').textContent = avgChange > 0.5 ? 'Bullish' : avgChange < -0.5 ? 'Bearish' : 'Neutral';
    }

    moverItemHTML(s) {
        const cls = s.changePercent >= 0 ? 'up' : 'down';
        return '<div class="mover-item" onclick="app.openStockModal(\'' + s.symbol + '\')"><div class="mover-left"><span class="mover-symbol">' + s.symbol + '</span><span class="mover-name">' + s.name + '</span></div><span class="mover-change ' + cls + '">' + Utils.formatPercent(s.changePercent) + '</span></div>';
    }

    // ---- MARKET PAGE ----
    renderMarket() {
        const grid = document.getElementById('marketGrid');
        const sector = document.getElementById('sectorFilter').value;
        const sort = document.getElementById('sortFilter').value;
        let filtered = sector === 'all' ? [...this.stocks] : this.stocks.filter(s => s.sector === sector);
        switch(sort) {
            case 'price-asc': filtered.sort((a,b) => a.price - b.price); break;
            case 'price-desc': filtered.sort((a,b) => b.price - a.price); break;
            case 'change-asc': filtered.sort((a,b) => a.changePercent - b.changePercent); break;
            case 'change-desc': filtered.sort((a,b) => b.changePercent - a.changePercent); break;
            case 'volume': filtered.sort((a,b) => b.volume - a.volume); break;
        }
        grid.innerHTML = filtered.map(s => {
            const cls = s.changePercent >= 0 ? 'up' : 'down';
            const arrow = s.changePercent >= 0 ? '\u25B2' : '\u25BC';
            const isWatched = this.state.watchlist.includes(s.symbol);
            return '<div class="stock-card" onclick="app.openStockModal(\'' + s.symbol + '\')">' +
                '<div class="stock-card-header"><span class="stock-symbol">' + s.symbol + '</span><span class="stock-sector">' + s.sector + '</span></div>' +
                '<div class="stock-price">$' + s.price.toFixed(2) + '</div>' +
                '<div class="stock-change ' + cls + '">' + arrow + ' $' + Math.abs(s.change).toFixed(2) + ' (' + Utils.formatPercent(s.changePercent) + ')</div>' +
                '<div class="stock-name">' + s.name + '</div>' +
                '<div class="stock-meta"><span>Vol: ' + Utils.formatNumber(s.volume) + '</span><span>H: $' + s.high.toFixed(2) + '</span><span>L: $' + s.low.toFixed(2) + '</span></div>' +
                '<div class="stock-actions">' +
                '<button class="btn-buy" onclick="event.stopPropagation();app.quickTrade(\'' + s.symbol + '\',\'buy\')">Buy</button>' +
                '<button class="btn-sell" onclick="event.stopPropagation();app.quickTrade(\'' + s.symbol + '\',\'sell\')">Sell</button>' +
                '<button class="btn-watch" onclick="event.stopPropagation();app.toggleWatchlist(\'' + s.symbol + '\')">' + (isWatched ? '\u2605' : '\u2606') + '</button>' +
                '</div></div>';
        }).join('');
    }
