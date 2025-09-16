$(document).ready(function() {
    // Dados de exemplo. Posteriormente, esta parte será alimentada pela sua API
    const labels = ['1/8', '2/8', '3/8', '4/8', '5/8', '6/8', '7/8'];
    const data = [50, 45, 60, 30, 75, 55, 90];

    const ctx = $('#graficoVendas')[0].getContext('2d');

    new Chart(ctx, {
        type: 'line', // Tipo do gráfico: linha
        data: {
            labels: labels,
            datasets: [{
                label: 'Vendas',
                data: data,
                backgroundColor: 'rgba(31, 64, 97, 0.2)',
                borderColor: '#1F4061',
                borderWidth: 2,
                fill: true
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                    // Aqui você pode personalizar o eixo Y
                },
                x: {
                    // Aqui você pode personalizar o eixo X
                }
            }
        }
    });
});