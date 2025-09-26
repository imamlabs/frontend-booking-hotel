document.addEventListener('DOMContentLoaded', function () {
    // Inisialisasi AOS (Animate on Scroll)
    AOS.init({ duration: 800, once: true });

    // Logika Sidebar Toggle untuk dashboard operasional
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const overlay = document.querySelector('.sidebar-overlay');
    
    const toggleSidebar = () => {
        document.body.classList.toggle('sidebar-toggled');
    };

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }
    if (overlay) {
        overlay.addEventListener('click', toggleSidebar);
    }

    // Grafik Occupancy (Donut Chart)
    const occupancyCtx = document.getElementById('occupancyChart');
    if(occupancyCtx) {
        new Chart(occupancyCtx, {
            type: 'doughnut',
            data: {
                labels: ['Occupied', 'Available'],
                datasets: [{
                    data: [7, 93], // 7% occupied
                    backgroundColor: ['#ffffff', 'rgba(0,0,0,0.2)'],
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: { display: false },
                    tooltip: { enabled: false }
                }
            }
        });
    }
});