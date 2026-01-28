
// Mock Data Generation
function getRandomArray(length, min, max) { return Array.from({length}, () => Math.floor(Math.random() * (max - min + 1)) + min); }
function getRandomValue(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

// Select Elements
const yearFilter = document.getElementById('yearFilter');
const monthFilter = document.getElementById('monthFilter');
const restFilter = document.getElementById('restFilter');

// Add Event Listeners
[yearFilter, monthFilter, restFilter].forEach(f => {
    if (f) f.addEventListener('change', updateCustDashboard);
});

function updateCustDashboard() {
    // 1. KPIs - Dramatic Change
    document.querySelectorAll('.kpi-data h3').forEach(k => {
        let currentVal = parseInt(k.textContent.replace(/,/g, '')) || 0;
        let newVal = getRandomValue(1000, 100000);
        animateValue(k, currentVal, newVal, 1000);
    });

    // 2. Charts - Random Data
    updateChartData(custTrendChart, getRandomArray(12, 1000, 5000));
    updateChartData(custGenderChart, getRandomArray(2, 40, 60));
    updateChartData(custTypeChart, getRandomArray(3, 20, 50));
    updateChartData(custCountryChart, getRandomArray(10, 500, 5000)); // 10 Countries
    updateChartData(custAgeChart, getRandomArray(5, 500, 2000));
}

function updateChartData(chart, newData) {
    chart.data.datasets.forEach(ds => ds.data = newData);
    chart.update();
}

// --- Init Charts ---

// 1. Monthly Customer Trend
const ctx1 = document.getElementById('custTrend').getContext('2d');
const custTrendChart = new Chart(ctx1, {
    type: 'bar',
    data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        datasets: [{
            label: 'Customers',
            data: getRandomArray(12, 1200, 2000),
            backgroundColor: '#ff6b00',
            borderRadius: 4
        }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#888' } }, y: { ticks: { color: '#888' } } } }
});

// 2. Gender
const ctx2 = document.getElementById('custGender').getContext('2d');
const custGenderChart = new Chart(ctx2, {
    type: 'doughnut',
    data: {
        labels: ['Male', 'Female'],
        datasets: [{
            data: [55, 45],
            backgroundColor: ['#ff6b00', '#ffffff'],
            borderWidth: 0
        }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: '#fff' } } } }
});

// 3. Type
const ctx3 = document.getElementById('custType').getContext('2d');
const custTypeChart = new Chart(ctx3, {
    type: 'pie',
    data: {
        labels: ['New', 'Returning', 'VIP'],
        datasets: [{
            data: [40, 50, 10],
            backgroundColor: ['#ff6b00', '#ffffff', '#333333'],
            borderWidth: 0
        }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: '#fff' } } } }
});

// 4. Country (10 Countries)
const ctx4 = document.getElementById('custCountry').getContext('2d');
const custCountryChart = new Chart(ctx4, {
    type: 'bar',
    indexAxis: 'y',
    data: {
        labels: ['Sri Lanka', 'USA', 'UK', 'Australia', 'Germany', 'France', 'Italy', 'Canada', 'Japan', 'China'],
        datasets: [{
            label: 'Customers',
            data: getRandomArray(10, 500, 5000),
            backgroundColor: '#ff6b00'
        }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#888' } }, y: { ticks: { color: '#888' } } } }
});

// 5. Age Group
const ctx6 = document.getElementById('custAge').getContext('2d');
const custAgeChart = new Chart(ctx6, {
    type: 'bar',
    data: {
        labels: ['18-25', '26-35', '36-45', '46-60', '60+'],
        datasets: [{
            label: 'Customers',
            data: getRandomArray(5, 500, 2500),
            backgroundColor: '#ff6b00'
        }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#888' } }, y: { ticks: { color: '#888' } } } }
});
