
// Mock Data
function getRandomArray(length, min, max) { return Array.from({length}, () => Math.floor(Math.random() * (max - min + 1)) + min); }
function getRandomValue(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

// Select Elements
const yearFilter = document.getElementById('yearFilter');
const monthFilter = document.getElementById('monthFilter');
const restFilter = document.getElementById('restFilter');

[yearFilter, monthFilter, restFilter].forEach(f => {
    if(f) f.addEventListener('change', updatePerfDashboard);
});

// Table Data
const restaurants = [
    {name: 'The Kandy cafe', sales: 0, cust: 0},
    {name: 'The Colombo kitchen', sales: 0, cust: 0},
    {name: 'Spice Garden', sales: 0, cust: 0},
    {name: 'Ocean Blue', sales: 0, cust: 0},
    {name: 'Mountain View', sales: 0, cust: 0},
    {name: 'City Wok', sales: 0, cust: 0},
    {name: 'Burger Hub', sales: 0, cust: 0}
];

function updateTable() {
    const tbody = document.getElementById('restaurantTableBody');
    tbody.innerHTML = '';
    
    // Randomize and Sort
    const data = restaurants.map(r => ({
        name: r.name,
        sales: getRandomValue(50000, 200000),
        cust: getRandomValue(500, 2000)
    })).sort((a,b) => b.sales - a.sales);

    data.forEach((r, i) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>#${i+1}</td>
            <td>${r.name}</td>
            <td>${r.sales.toLocaleString()}</td>
            <td>${r.cust.toLocaleString()}</td>
            <td>${Math.floor(r.sales/r.cust).toFixed(2)}</td>
        `;
        tbody.appendChild(tr);
    });
}


function updatePerfDashboard() {
    // 1. KPIs
    document.querySelectorAll('.kpi-data h3').forEach(k => {
        let currentVal = parseInt(k.textContent.replace(/,/g, '')) || 0;
        let newVal = getRandomValue(100, 1000000);
        animateValue(k, currentVal, newVal, 1000);
    });

    // 2. Charts
    updateChartData(weeklySalesChart, getRandomArray(7, 10000, 50000));
    updateChartData(hourlySalesChart, getRandomArray(12, 1000, 10000));
    updateChartData(serviceTypeChart, getRandomArray(3, 20, 100));
    updateChartData(salesMenuChart, getRandomArray(5, 5000, 30000));

    // 3. Table
    updateTable();
}

function updateChartData(chart, newData) {
    chart.data.datasets.forEach(ds => ds.data = newData);
    chart.update();
}

// --- Init Charts ---

// 1. Weekly Sales
const weeklySalesChart = new Chart(document.getElementById('weeklySales'), {
    type: 'bar',
    data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
            label: 'Sales',
            data: getRandomArray(7, 10000, 40000),
            backgroundColor: '#ff6b00',
            borderRadius: 4
        }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#888' } }, y: { ticks: { color: '#888' } } } }
});

// 2. Hourly Sales
const hourlySalesChart = new Chart(document.getElementById('hourlySales'), {
    type: 'line',
    data: {
        labels: ['10am', '11am', '12pm', '1pm', '2pm', '3pm', '4pm', '5pm', '6pm', '7pm', '8pm', '9pm'],
        datasets: [{
            label: 'Sales',
            data: getRandomArray(12, 2000, 8000),
            borderColor: '#ff6b00',
            backgroundColor: 'rgba(255, 107, 0, 0.2)',
            fill: true,
            tension: 0.4
        }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#888' } }, y: { ticks: { color: '#888' } } } }
});

// 3. Service Type
const serviceTypeChart = new Chart(document.getElementById('serviceType'), {
    type: 'doughnut',
    data: {
        labels: ['Dine-in', 'Takeaway', 'Delivery'],
        datasets: [{
            data: [50, 30, 20],
            backgroundColor: ['#ff6b00', '#ffffff', '#333333'],
            borderWidth: 0
        }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: '#fff' } } } }
});

// 4. Menu Sales
const salesMenuChart = new Chart(document.getElementById('salesMenu'), {
    type: 'bar',
    indexAxis: 'y',
    data: {
        labels: ['Burgers', 'Pizza', 'Pasta', 'Drinks', 'Dessert'],
        datasets: [{
            label: 'Sales',
            data: getRandomArray(5, 5000, 25000),
            backgroundColor: '#ff6b00'
        }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#888' } }, y: { ticks: { color: '#888' } } } }
});

updateTable();
