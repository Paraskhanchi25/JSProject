// ============================================================
// TradeSphere — Data Module
// Contains all stock data, news, leaderboard, and configuration
// ============================================================

const STOCKS_DATA = [
    { symbol: 'AAPL', name: 'Apple Inc.', sector: 'Technology', price: 189.50, basePrice: 189.50, volume: 54200000, change: 0, changePercent: 0, high: 191.20, low: 187.80, open: 188.90, history: [], candlesticks: [] },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', sector: 'Technology', price: 141.80, basePrice: 141.80, volume: 23100000, change: 0, changePercent: 0, high: 143.50, low: 140.20, open: 141.00, history: [], candlesticks: [] },
    { symbol: 'MSFT', name: 'Microsoft Corp.', sector: 'Technology', price: 378.90, basePrice: 378.90, volume: 19800000, change: 0, changePercent: 0, high: 381.40, low: 376.50, open: 377.80, history: [], candlesticks: [] },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', sector: 'Consumer', price: 178.25, basePrice: 178.25, volume: 42300000, change: 0, changePercent: 0, high: 180.10, low: 176.90, open: 177.50, history: [], candlesticks: [] },
    { symbol: 'TSLA', name: 'Tesla Inc.', sector: 'Automotive', price: 248.60, basePrice: 248.60, volume: 98700000, change: 0, changePercent: 0, high: 252.30, low: 245.10, open: 247.00, history: [], candlesticks: [] },
    { symbol: 'META', name: 'Meta Platforms', sector: 'Technology', price: 505.40, basePrice: 505.40, volume: 15600000, change: 0, changePercent: 0, high: 509.80, low: 502.10, open: 504.00, history: [], candlesticks: [] },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', sector: 'Technology', price: 875.30, basePrice: 875.30, volume: 38900000, change: 0, changePercent: 0, high: 882.50, low: 869.20, open: 872.00, history: [], candlesticks: [] },
    { symbol: 'JPM', name: 'JPMorgan Chase', sector: 'Finance', price: 198.70, basePrice: 198.70, volume: 8900000, change: 0, changePercent: 0, high: 200.40, low: 197.10, open: 198.00, history: [], candlesticks: [] },
    { symbol: 'V', name: 'Visa Inc.', sector: 'Finance', price: 279.50, basePrice: 279.50, volume: 6700000, change: 0, changePercent: 0, high: 281.90, low: 277.80, open: 278.60, history: [], candlesticks: [] },
    { symbol: 'WMT', name: 'Walmart Inc.', sector: 'Consumer', price: 165.30, basePrice: 165.30, volume: 7200000, change: 0, changePercent: 0, high: 167.00, low: 163.90, open: 164.50, history: [], candlesticks: [] },
    { symbol: 'DIS', name: 'Walt Disney Co.', sector: 'Entertainment', price: 112.40, basePrice: 112.40, volume: 11200000, change: 0, changePercent: 0, high: 114.10, low: 111.00, open: 111.80, history: [], candlesticks: [] },
    { symbol: 'NFLX', name: 'Netflix Inc.', sector: 'Entertainment', price: 628.90, basePrice: 628.90, volume: 5400000, change: 0, changePercent: 0, high: 633.20, low: 625.50, open: 627.00, history: [], candlesticks: [] },
    { symbol: 'BA', name: 'Boeing Co.', sector: 'Industrial', price: 187.20, basePrice: 187.20, volume: 4800000, change: 0, changePercent: 0, high: 189.50, low: 185.60, open: 186.40, history: [], candlesticks: [] },
    { symbol: 'AMD', name: 'AMD Inc.', sector: 'Technology', price: 162.80, basePrice: 162.80, volume: 52100000, change: 0, changePercent: 0, high: 165.30, low: 160.50, open: 161.90, history: [], candlesticks: [] },
    { symbol: 'PYPL', name: 'PayPal Holdings', sector: 'Finance', price: 68.40, basePrice: 68.40, volume: 13500000, change: 0, changePercent: 0, high: 69.80, low: 67.20, open: 67.90, history: [], candlesticks: [] },
    { symbol: 'INTC', name: 'Intel Corp.', sector: 'Technology', price: 31.20, basePrice: 31.20, volume: 32800000, change: 0, changePercent: 0, high: 31.90, low: 30.60, open: 30.80, history: [], candlesticks: [] },
    { symbol: 'CRM', name: 'Salesforce Inc.', sector: 'Technology', price: 272.50, basePrice: 272.50, volume: 5200000, change: 0, changePercent: 0, high: 275.80, low: 270.10, open: 271.30, history: [], candlesticks: [] },
    { symbol: 'UBER', name: 'Uber Technologies', sector: 'Technology', price: 72.30, basePrice: 72.30, volume: 18900000, change: 0, changePercent: 0, high: 73.80, low: 71.00, open: 71.60, history: [], candlesticks: [] },
    { symbol: 'SQ', name: 'Block Inc.', sector: 'Finance', price: 78.90, basePrice: 78.90, volume: 9400000, change: 0, changePercent: 0, high: 80.20, low: 77.50, open: 78.10, history: [], candlesticks: [] },
    { symbol: 'SPOT', name: 'Spotify Tech.', sector: 'Entertainment', price: 298.70, basePrice: 298.70, volume: 3100000, change: 0, changePercent: 0, high: 302.10, low: 295.80, open: 297.40, history: [], candlesticks: [] }
];

const NEWS_HEADLINES = [
    { text: "Fed signals potential rate cuts in Q3 — markets rally on optimism", sentiment: "bullish" },
    { text: "NVIDIA beats earnings expectations, AI chip demand surges 340%", sentiment: "bullish" },
    { text: "Tesla announces breakthrough in battery technology, stock surges", sentiment: "bullish" },
    { text: "Apple Vision Pro sales exceed analyst forecasts by 200%", sentiment: "bullish" },
    { text: "Global semiconductor shortage easing — tech stocks recover", sentiment: "bullish" },
    { text: "Amazon Web Services reports record cloud revenue growth", sentiment: "bullish" },
    { text: "Meta's AI division achieves profitability ahead of schedule", sentiment: "bullish" },
    { text: "JPMorgan raises S&P 500 target amid strong economic data", sentiment: "bullish" },
    { text: "Breaking: Major tech merger announced — $45B deal confirmed", sentiment: "bullish" },
    { text: "Retail investor participation hits all-time high in US markets", sentiment: "bullish" },
    { text: "Inflation concerns grow as CPI data exceeds expectations", sentiment: "bearish" },
    { text: "China's economic slowdown sends shockwaves through global markets", sentiment: "bearish" },
    { text: "Boeing faces new regulatory scrutiny — shares drop 4%", sentiment: "bearish" },
    { text: "Crypto market crash triggers broader sell-off in risk assets", sentiment: "bearish" },
    { text: "Oil prices surge 8% on Middle East tensions — energy costs spike", sentiment: "bearish" },
    { text: "Intel reports disappointing quarterly guidance, restructuring planned", sentiment: "bearish" },
    { text: "Trade tensions escalate — new tariffs announced on tech imports", sentiment: "bearish" },
    { text: "Bond yields hit 16-year high, pressure on growth stocks intensifies", sentiment: "bearish" },
    { text: "Major hedge fund liquidates $2B tech position — sector wobbles", sentiment: "bearish" },
    { text: "PayPal loses market share to emerging fintech competitors", sentiment: "bearish" },
    { text: "Markets consolidate as investors await key employment data", sentiment: "neutral" },
    { text: "SEC proposes new framework for AI-driven trading systems", sentiment: "neutral" },
    { text: "Global supply chains show mixed signals in latest PMI report", sentiment: "neutral" },
    { text: "Analysts divided on market direction heading into Q4 earnings", sentiment: "neutral" },
    { text: "Dollar index holds steady amid central bank policy uncertainty", sentiment: "neutral" },
    { text: "European markets flat as ECB maintains hawkish stance", sentiment: "neutral" },
    { text: "Visa reports in-line quarterly results, maintains full-year outlook", sentiment: "neutral" },
    { text: "Spotify user growth meets expectations — premium tier mixed", sentiment: "neutral" },
    { text: "Walmart's automation investments show early efficiency gains", sentiment: "neutral" },
    { text: "Disney+ subscriber growth stabilizes — content strategy pivots", sentiment: "neutral" }
];

const LEADERBOARD_DATA = [
    { name: 'AlphaTrader_X', profit: 284500, trades: 342, winRate: 78, level: 'Legend Investor', avatar: '🏆' },
    { name: 'WallStWolf', profit: 198200, trades: 256, winRate: 72, level: 'Legend Investor', avatar: '🐺' },
    { name: 'QuantMaster', profit: 156800, trades: 189, winRate: 81, level: 'Pro', avatar: '🧠' },
    { name: 'BullRunner99', profit: 134500, trades: 312, winRate: 65, level: 'Pro', avatar: '🐂' },
    { name: 'TechInvestor', profit: 112300, trades: 145, winRate: 74, level: 'Pro', avatar: '💻' },
    { name: 'DividendKing', profit: 98700, trades: 98, winRate: 82, level: 'Pro', avatar: '👑' },
    { name: 'SwingTrader_Pro', profit: 87400, trades: 267, winRate: 61, level: 'Intermediate', avatar: '📊' },
    { name: 'CryptoNova', profit: 76200, trades: 423, winRate: 58, level: 'Intermediate', avatar: '🚀' },
    { name: 'ValueHunter', profit: 65800, trades: 87, winRate: 76, level: 'Intermediate', avatar: '🎯' },
    { name: 'MarketSage', profit: 54300, trades: 134, winRate: 69, level: 'Intermediate', avatar: '🔮' }
];

const AI_RESPONSES = {
    greetings: [
        "Welcome to TradeSphere AI! I'm your personal trading assistant. How can I help you today?",
        "Hello, trader! Ready to analyze the markets? Ask me anything about stocks, portfolio strategy, or market trends.",
        "Hey there! I'm TradeSphere AI. I can help with buy/sell suggestions, risk analysis, and market insights."
    ],
    buyAdvice: [
        "Based on current momentum indicators, {stock} shows strong buying signals. The RSI is below 30, suggesting it may be oversold. Consider a position with a 2-3% stop loss.",
        "{stock} has formed a bullish engulfing pattern on the daily chart. Volume is increasing, which confirms the uptrend. This could be a good entry point.",
        "Technical analysis for {stock}: Moving averages are converging upward. MACD crossover detected. Recommendation: BUY with a target of +5-8% from current levels.",
        "{stock} is trading near its support level with strong buying pressure. Accumulation phase detected. Consider dollar-cost averaging into this position."
    ],
    sellAdvice: [
        "{stock} is approaching resistance at the current price level. Consider taking partial profits. The RSI is above 70, indicating overbought conditions.",
        "Warning: {stock} shows bearish divergence on the momentum indicators. Consider setting a trailing stop loss at 3% below current price.",
        "{stock} has broken below its 50-day moving average. This is typically a bearish signal. Consider reducing your position size.",
        "Technical weakness detected in {stock}. Volume is declining during the uptrend, suggesting fading momentum. Scale out recommendation."
    ],
    riskAnalysis: [
        "Your portfolio risk assessment: Concentration risk is {risk_level}. Consider diversifying across sectors. Current sector exposure: Tech {tech}%, Finance {finance}%, Consumer {consumer}%.",
        "Portfolio beta is {beta}. This means your portfolio is {volatility} than the market. Consider {action} to balance risk-reward.",
        "Maximum drawdown scenario: In a 10% market correction, your portfolio could lose approximately ${loss}. Ensure you have adequate stop losses in place."
    ],
    marketTrend: [
        "Current market trend: {trend}. Key support at {support}, resistance at {resistance}. Volume is {volume_trend}. Overall sentiment: {sentiment}.",
        "Market analysis: The broader market is showing {pattern} formation. Sector rotation favoring {sector}. Keep an eye on {catalyst} for potential movement.",
        "Today's market pulse: VIX is at {vix} suggesting {vol_level} volatility. Breadth indicators show {breadth}. Recommended strategy: {strategy}."
    ],
    general: [
        "That's a great question! Based on current market conditions, I'd recommend focusing on quality stocks with strong fundamentals.",
        "Remember: successful trading is about risk management, not just picking winners. Always use stop losses and proper position sizing.",
        "The market is always evolving. Stay disciplined with your strategy and avoid emotional trading decisions.",
        "Tip: Consider using the 1% rule — never risk more than 1% of your portfolio on a single trade."
    ]
};

const ACHIEVEMENTS = [
    { id: 'first_trade', name: 'First Blood', description: 'Execute your first trade', icon: '⚔️', xp: 50 },
    { id: 'profit_100', name: 'Green Day', description: 'Earn $100 in profit', icon: '💚', xp: 100 },
    { id: 'profit_1000', name: 'Money Maker', description: 'Earn $1,000 in profit', icon: '💰', xp: 250 },
    { id: 'profit_10000', name: 'Big Player', description: 'Earn $10,000 in profit', icon: '🏦', xp: 500 },
    { id: 'trades_10', name: 'Active Trader', description: 'Complete 10 trades', icon: '📈', xp: 150 },
    { id: 'trades_50', name: 'Trading Machine', description: 'Complete 50 trades', icon: '🤖', xp: 300 },
    { id: 'diversified', name: 'Diversified', description: 'Hold 5 different stocks', icon: '🌐', xp: 200 },
    { id: 'watchlist_5', name: 'Watchful Eye', description: 'Add 5 stocks to watchlist', icon: '👁️', xp: 100 },
    { id: 'dark_mode', name: 'Night Owl', description: 'Switch to dark mode', icon: '🦉', xp: 25 },
    { id: 'ai_chat', name: 'AI Curious', description: 'Chat with AI assistant', icon: '🤖', xp: 75 }
];

const KEYBOARD_SHORTCUTS = [
    { key: 'B', action: 'Buy selected stock', description: 'Open buy dialog' },
    { key: 'S', action: 'Sell selected stock', description: 'Open sell dialog' },
    { key: 'W', action: 'Add to watchlist', description: 'Toggle watchlist' },
    { key: 'D', action: 'Toggle dark mode', description: 'Switch theme' },
    { key: 'Esc', action: 'Close modal', description: 'Close any open modal' },
    { key: '/', action: 'Search stocks', description: 'Focus search bar' },
    { key: '?', action: 'Show shortcuts', description: 'Display this help' }
];

const DAILY_CHALLENGES = [
    { id: 1, title: 'Day Trader', description: 'Make 3 profitable trades today', target: 3, reward: 200, type: 'profitable_trades' },
    { id: 2, title: 'Volume King', description: 'Execute trades worth $10,000+', target: 10000, reward: 150, type: 'trade_volume' },
    { id: 3, title: 'Diversifier', description: 'Buy shares in 3 different sectors', target: 3, reward: 175, type: 'sector_diversity' },
    { id: 4, title: 'Profit Hunter', description: 'Achieve $500 in daily profit', target: 500, reward: 300, type: 'daily_profit' },
    { id: 5, title: 'Quick Fingers', description: 'Complete 5 trades in one session', target: 5, reward: 100, type: 'total_trades' }
];
