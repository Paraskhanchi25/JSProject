// ============================================================
// TradeSphere — Charts Module
// Handles all Chart.js chart creation and updates
// ============================================================

class ChartManager {
    constructor() {
        this.charts = {};
        this.chartColors = {
            green: '#00d2d3',
            red: '#ff6b6b',
            blue: '#6c5ce7',
            purple: '#a29bfe',
            orange: '#ffa502',
            yellow: '#ffeaa7',
            gridColor: 'rgba(255,255,255,0.06)',
            textColor: 'rgba(255,255,255,0.5)'
        };
    }

    getThemeColors() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        return {
            grid: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)',
            text: isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)',
            bg: isDark ? 'rgba(0,210,211,0.1)' : 'rgba(0,150,151,0.1)'
        };
    }

    defaultOptions(titleText = '') {
        const tc = this.getThemeColors();
        return {
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 800, easing: 'easeInOutQuart' },
            plugins: {
                legend: { display: false },
                title: { display: !!titleText, text: titleText, color: tc.text, font: { family: 'Inter', size: 14 } },
                tooltip: {
                    backgroundColor: 'rgba(15,20,35,0.95)',
                    titleColor: '#fff',
                    bodyColor: 'rgba(255,255,255,0.8)',
                    borderColor: 'rgba(0,210,211,0.3)',
                    borderWidth: 1,
                    cornerRadius: 8,
                    padding: 12,
                    titleFont: { family: 'Inter', weight: '600' },
                    bodyFont: { family: 'JetBrains Mono', size: 12 }
                }
            },
            scales: {
                x: { grid: { color: tc.grid, drawBorder: false }, ticks: { color: tc.text, font: { family: 'Inter', size: 10 } } },
                y: { grid: { color: tc.grid, drawBorder: false }, ticks: { color: tc.text, font: { family: 'JetBrains Mono', size: 10 } } }
            }
        };
    }

    createPortfolioChart(ctx, data) {
        if (this.charts.portfolio) this.charts.portfolio.destroy();
        const tc = this.getThemeColors();
        const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(0, 210, 211, 0.3)');
        gradient.addColorStop(1, 'rgba(0, 210, 211, 0.01)');

        this.charts.portfolio = new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels || [],
                datasets: [{
                    label: 'Portfolio Value',
                    data: data.values || [],
                    borderColor: '#00d2d3',
                    backgroundColor: gradient,
                    borderWidth: 2.5,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 6,
                    pointHoverBackgroundColor: '#00d2d3',
                    pointHoverBorderColor: '#fff',
                    pointHoverBorderWidth: 2
                }]
            },
            options: {
                ...this.defaultOptions(),
                interaction: { mode: 'index', intersect: false },
                scales: {
                    x: { grid: { color: tc.grid, drawBorder: false }, ticks: { color: tc.text, maxTicksLimit: 8, font: { family: 'Inter', size: 10 } } },
                    y: {
                        grid: { color: tc.grid, drawBorder: false },
                        ticks: {
                            color: tc.text,
                            font: { family: 'JetBrains Mono', size: 10 },
                            callback: (v) => '$' + (v / 1000).toFixed(0) + 'K'
                        }
                    }
                }
            }
        });
        return this.charts.portfolio;
    }

    updatePortfolioChart(data) {
        if (!this.charts.portfolio) return;
        this.charts.portfolio.data.labels = data.labels;
        this.charts.portfolio.data.datasets[0].data = data.values;
        this.charts.portfolio.update('none');
    }

    createSectorChart(ctx, data) {
        if (this.charts.sector) this.charts.sector.destroy();
        const colors = ['#00d2d3', '#6c5ce7', '#ffa502', '#ff6b6b', '#2ed573', '#a29bfe', '#fd79a8', '#fdcb6e'];
        this.charts.sector = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: data.labels || [],
                datasets: [{ data: data.values || [], backgroundColor: colors.slice(0, (data.labels || []).length), borderWidth: 0, hoverOffset: 8 }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                cutout: '65%',
                animation: { animateRotate: true, duration: 1000 },
                plugins: {
                    legend: { display: true, position: 'bottom', labels: { color: this.getThemeColors().text, font: { family: 'Inter', size: 11 }, padding: 12, usePointStyle: true, pointStyleWidth: 8 } },
                    tooltip: {
                        backgroundColor: 'rgba(15,20,35,0.95)', titleColor: '#fff', bodyColor: 'rgba(255,255,255,0.8)',
                        borderColor: 'rgba(0,210,211,0.3)', borderWidth: 1, cornerRadius: 8,
                        callbacks: { label: (ctx) => ` ${ctx.label}: ${Utils.formatCurrency(ctx.raw)}` }
                    }
                }
            }
        });
        return this.charts.sector;
    }

    createStockChart(ctx, data, symbol) {
        if (this.charts.stockModal) this.charts.stockModal.destroy();
        const isPositive = data.values.length > 1 ? data.values[data.values.length - 1] >= data.values[0] : true;
        const color = isPositive ? '#00d2d3' : '#ff6b6b';
        const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 250);
        gradient.addColorStop(0, isPositive ? 'rgba(0,210,211,0.25)' : 'rgba(255,107,107,0.25)');
        gradient.addColorStop(1, 'rgba(0,0,0,0)');

        this.charts.stockModal = new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels || [],
                datasets: [{
                    label: symbol, data: data.values || [], borderColor: color, backgroundColor: gradient,
                    borderWidth: 2, fill: true, tension: 0.3, pointRadius: 0,
                    pointHoverRadius: 5, pointHoverBackgroundColor: color
                }]
            },
            options: { ...this.defaultOptions(), interaction: { mode: 'index', intersect: false } }
        });
        return this.charts.stockModal;
    }

    createHoldingsChart(ctx, data) {
        if (this.charts.holdings) this.charts.holdings.destroy();
        const colors = ['#00d2d3', '#6c5ce7', '#ffa502', '#ff6b6b', '#2ed573', '#a29bfe', '#fd79a8', '#fdcb6e', '#74b9ff', '#55efc4'];
        this.charts.holdings = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: data.labels || [],
                datasets: [{ data: data.values || [], backgroundColor: colors.slice(0, (data.labels || []).length), borderWidth: 2, borderColor: 'rgba(15,20,35,0.8)' }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                animation: { animateRotate: true, duration: 1000 },
                plugins: {
                    legend: { display: true, position: 'right', labels: { color: this.getThemeColors().text, font: { family: 'Inter', size: 11 }, padding: 10, usePointStyle: true } },
                    tooltip: {
                        backgroundColor: 'rgba(15,20,35,0.95)', borderColor: 'rgba(0,210,211,0.3)', borderWidth: 1, cornerRadius: 8,
                        callbacks: { label: (ctx) => ` ${ctx.label}: ${Utils.formatCurrency(ctx.raw)} (${((ctx.raw / ctx.dataset.data.reduce((a, b) => a + b, 0)) * 100).toFixed(1)}%)` }
                    }
                }
            }
        });
        return this.charts.holdings;
    }

    updateAllChartThemes() {
        Object.values(this.charts).forEach(chart => {
            if (!chart) return;
            const tc = this.getThemeColors();
            if (chart.options.scales?.x) { chart.options.scales.x.grid.color = tc.grid; chart.options.scales.x.ticks.color = tc.text; }
            if (chart.options.scales?.y) { chart.options.scales.y.grid.color = tc.grid; chart.options.scales.y.ticks.color = tc.text; }
            if (chart.options.plugins?.legend?.labels) { chart.options.plugins.legend.labels.color = tc.text; }
            chart.update();
        });
    }

    destroyAll() {
        Object.entries(this.charts).forEach(([key, chart]) => { if (chart) { chart.destroy(); this.charts[key] = null; } });
    }
}
