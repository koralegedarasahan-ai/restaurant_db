
// Mock Data Generation
function getRandomArray(length, min, max) { return Array.from({length}, () => Math.floor(Math.random() * (max - min + 1)) + min); }
function getRandomValue(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

// Select Elements
const yearFilter = document.getElementById('yearFilter');
const monthFilter = document.getElementById('monthFilter');
const restFilter = document.getElementById('restFilter');

[yearFilter, monthFilter, restFilter].forEach(f => {
    if(f) f.addEventListener('change', updateSalesDashboard);
});

function updateSalesDashboard() {
    // 1. KPIs
    document.querySelectorAll('.kpi-data h3').forEach(k => {
        let currentVal = parseInt(k.textContent.replace(/,/g, '')) || 0;
        let newVal = getRandomValue(1000, 5000000);
        animateValue(k, currentVal, newVal, 1000);
    });

    // 2. Charts
    updateChartData(monthlySalesChart, getRandomArray(12, 100000, 900000));
    updateChartData(ordersChart, getRandomArray(12, 1000, 10000));
    updateChartData(topRestChart, getRandomArray(5, 50000, 300000));
    updateChartData(paymentChart, getRandomArray(3, 10000, 80000));
    updateChartData(cuisineChart, getRandomArray(5, 10000, 50000));
}

function updateChartData(chart, newData) {
    chart.data.datasets.forEach(ds => ds.data = newData);
    chart.update();
}

// --- Init Charts ---

// 1. Monthly Sales
const monthlySalesChart = new Chart(document.getElementById('monthlySalesStart'), {
    type: 'line',
    data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        datasets: [{
            label: 'Sales',
            data: getRandomArray(12, 200000, 800000),
            borderColor: '#ff6b00',
            backgroundColor: 'rgba(255, 107, 0, 0.2)',
            fill: true,
            tension: 0.4
        }]
    },
    options: { responsible: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#888' } }, y: { ticks: { color: '#888' } } } }
});

// 2. Orders
const ordersChart = new Chart(document.getElementById('ordersByMonth'), {
    type: 'bar',
    data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        datasets: [{
            label: 'Orders',
            data: getRandomArray(12, 2000, 8000),
            backgroundColor: '#ff6b00'
        }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#888' } }, y: { ticks: { color: '#888' } } } }
});

// 3. Top Restaurants
const topRestChart = new Chart(document.getElementById('topRestaurants'), {
    type: 'bar',
    indexAxis: 'y',
    data: {
        labels: ['The Kandy cafe', 'The Colombo kitchen', 'Spice Garden', 'Ocean Blue', 'Mountain View'],
        datasets: [{
            label: 'Sales',
            data: getRandomArray(5, 100000, 400000),
            backgroundColor: ['#ff6b00', '#e65100', '#ff9e40', '#ffb74d', '#ffe0b2']
        }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#888' } }, y: { ticks: { color: '#888' } } } }
});

// 4. Payment
const paymentChart = new Chart(document.getElementById('paymentMethod'), {
    type: 'doughnut',
    data: {
        labels: ['Card', 'Cash', 'Online'],
        datasets: [{
            data: [60, 30, 10],
            backgroundColor: ['#ff6b00', '#ffffff', '#333333'],
            borderWidth: 0
        }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: '#fff' } } } }
});

// 5. Cuisines
const cuisineChart = new Chart(document.getElementById('salesCuisine'), {
    type: 'bar',
    indexAxis: 'y',
    data: {
        labels: ['Italian', 'Chinese', 'Sri Lankan', 'Indian', 'Thai'],
        datasets: [{
            label: 'Sales',
            data: getRandomArray(5, 20000, 80000),
            backgroundColor: '#ff6b00'
        }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#888' } }, y: { ticks: { color: '#888' } } } }
});
