
// Mock Data
function getRandomArray(length, min, max) { return Array.from({length}, () => Math.floor(Math.random() * (max - min + 1)) + min); }
function getRandomValue(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

const yearFilter = document.getElementById('yearFilter');
const monthFilter = document.getElementById('monthFilter');
const restFilter = document.getElementById('restFilter');

[yearFilter, monthFilter, restFilter].forEach(f => {
    if(f) f.addEventListener('change', updateFBModule);
});

function updateFBModule() {
    // 1. KPIs
    document.querySelectorAll('.kpi-data h3').forEach(k => {
        let currentVal = parseInt(k.textContent.replace(/,/g, '')) || 0;
        let newVal = getRandomValue(100, 5000000);
        animateValue(k, currentVal, newVal, 1000);
    });

    // 2. Charts
    updateChartData(foodSalesPie, getRandomArray(4, 5000, 30000));
    updateChartData(topOrderedChart, getRandomArray(5, 200, 1500));

    // 3. Tables
    updateTable('foodTableBody', ['Chicken Burger', 'Pasta Alfredo', 'Margherita Pizza', 'Caesar Salad', 'Tiramisu']);
    updateTable('beverageTableBody', ['Coke', 'Mojito', 'Iced Tea', 'Water', 'Coffee']);
}

function updateChartData(chart, newData) {
    chart.data.datasets.forEach(ds => ds.data = newData);
    chart.update();
}

function updateTable(id, items) {
    const tbody = document.getElementById(id);
    if (!tbody) return;
    tbody.innerHTML = '';
    items.forEach((item, i) => {
        let orders = getRandomValue(200, 2000);
        let rev = orders * getRandomValue(10, 25);
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>#${i+1}</td><td>${item}</td><td>${orders.toLocaleString()}</td><td>${rev.toLocaleString()}</td>`;
        tbody.appendChild(tr);
    });
}

// --- Charts ---

// 1. Food Type
const foodSalesPie = new Chart(document.getElementById('foodTypeChart'), {
    type: 'doughnut',
    data: {
        labels: ['Starters', 'Main Course', 'Desserts', 'Side Dishes'],
        datasets: [{
            data: [20, 50, 20, 10],
            backgroundColor: ['#ff6b00', '#ffffff', '#333333', '#888888'],
            borderWidth: 0
        }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: '#fff' } } } }
});

// 2. Top Ordered
const topOrderedChart = new Chart(document.getElementById('topOrderedChart'), {
    type: 'bar',
    indexAxis: 'y',
    data: {
        labels: ['Chicken Burger', 'Pasta Alfredo', 'Margherita Pizza', 'Coke', 'Fries'],
        datasets: [{
            label: 'Orders',
            data: [1200, 1000, 800, 1500, 900],
            backgroundColor: '#ff6b00'
        }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#888' } }, y: { ticks: { color: '#888' } } } }
});

// Init Tables
updateTable('foodTableBody', ['Chicken Burger', 'Pasta Alfredo', 'Margherita Pizza', 'Caesar Salad', 'Tiramisu']);
updateTable('beverageTableBody', ['Coke', 'Mojito', 'Iced Tea', 'Water', 'Coffee']);
