const sidebar = document.getElementById("sidebar");
const menuToggleBtn = document.getElementById("menuToggleBtn");
const closeSidebarBtn = document.getElementById("closeSidebarBtn");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");

const openSidebar = () => {
    sidebar.classList.remove("-translate-x-full");
    sidebarBackdrop.classList.remove("hidden");
};

const closeSidebar = () => {
    sidebar.classList.add("-translate-x-full");
    sidebarBackdrop.classList.add("hidden");
};

if (menuToggleBtn) {
    menuToggleBtn.addEventListener("click", openSidebar);
}
if (closeSidebarBtn) {
    closeSidebarBtn.addEventListener("click", closeSidebar);
}
if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener("click", closeSidebar);
}


const navItems = document.querySelectorAll(".css-before");

navItems.forEach((item) => {
    item.addEventListener("click", () => {
        navItems.forEach((el) => {
            el.classList.remove("active");
        });
        item.classList.add("active");

        if (window.innerWidth < 768) {
            closeSidebar();
        }
    })
});

const loader = document.getElementById("loader");
document.body.classList.add("overflow-hidden");

window.addEventListener("load", () => {
    setTimeout(() => {
        loader.classList.add("opacity-0", "pointer-events-none");
        document.body.classList.remove("overflow-hidden");

        initChart();
    }, 3000);
});

const initChart = () => {
    Chart.defaults.font.family = 'Poppins, sans-serif';
    Chart.defaults.font.size = 12;
    Chart.defaults.color = '#64748b';

    new Chart(document.getElementById('riskChart'), {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                data: [36, 63, 45, 73, 53, 79, 86],
                borderColor: '#2aa6a0',
                borderWidth: 2.5,
                backgroundColor: (c) => {
                    const g = c.chart.ctx.createLinearGradient(0, 0, 0, c.chart.height);
                    g.addColorStop(0, 'rgba(42,166,160,0.35)');
                    g.addColorStop(1, 'rgba(42,166,160,0)');
                    return g;
                },
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#2aa6a0',
                pointRadius: [5, 5, 5, 5, 5, 7, 5]
            }]
        },
        options: {
            maintainAspectRatio: false,

            layout: { padding: { top: 4, right: 8 } },
            plugins: { legend: { display: false } },
            scales: {
                y: { min: 0, max: 100, ticks: { stepSize: 25 }, grid: { color: '#eef2f6' }, border: { display: false } },
                x: { grid: { display: false }, border: { display: false } }
            }
        }
    });
}
