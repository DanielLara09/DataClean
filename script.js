// Gráfico de barras
const barCtx = document.getElementById('barChart').getContext('2d');
new Chart(barCtx, {
    type: 'bar',
    data: {
        labels: ['Label 1', 'Label 2', 'Label 3', 'Label 4'],
        datasets: [
            {
                label: 'Category 1',
                data: [45, 25, 55, 35],
                backgroundColor: '#2f6ba0'
            },
            {
                label: 'Category 2',
                data: [35, 20, 40, 30],
                backgroundColor: '#4aa6d5'
            },
            {
                label: 'Category 3',
                data: [25, 15, 30, 20],
                backgroundColor: '#6cd3e1'
            }
        ]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

// Gráfico de pastel
const pieCtx = document.getElementById('pieChart').getContext('2d');
new Chart(pieCtx, {
    type: 'pie',
    data: {
        labels: ['Label 1', 'Label 2', 'Label 3', 'Label 4', 'Label 5'],
        datasets: [{
            data: [10, 20, 30, 25, 15],
            backgroundColor: ['#2f6ba0', '#4aa6d5', '#6cd3e1', '#78e1c1', '#9af3d1']
        }]
    },
    options: {
        responsive: true
    }
});
