// Medical Centers Data
const medicalCenters = [
    {
        id: 1,
        name: "Centro Médico Premium",
        type: "hospital",
        address: "Av. Principal 123, Centro",
        phone: "+1 555-0123",
        rating: 4.8,
        specialties: ["Cardiología", "Dermatología", "Pediatría"],
        image: "https://kimi-web-img.moonshot.cn/img/hmcarchitects.com/1abdd80698f1db39a17cac0f8982739c1babd9dd.jpg",
        hours: "Abierto 24/7",
        distance: "0.5 km",
        doctors: 45,
        description: "Centro médico de alta especialización con tecnología de vanguardia y el mejor equipo médico."
    },
    {
        id: 2,
        name: "Hospital San Rafael",
        type: "hospital",
        address: "Calle Salud 456, Norte",
        phone: "+1 555-0456",
        rating: 4.9,
        specialties: ["Cirugía", "Neurología", "Oncología"],
        image: "https://kimi-web-img.moonshot.cn/img/www.thescopeofpractice.com/475c6b1ea68c42695891f991c82c84b4a5091ad8.jpg",
        hours: "Abierto 24/7",
        distance: "1.2 km",
        doctors: 78,
        description: "Hospital general con más de 30 años de experiencia en atención médica integral."
    },
    {
        id: 3,
        name: "Clínica del Valle",
        type: "clinic",
        address: "Valle Verde 789, Sur",
        phone: "+1 555-0789",
        rating: 4.5,
        specialties: ["Ortopedia", "Ginecología", "Oftalmología"],
        image: "https://kimi-web-img.moonshot.cn/img/t4.ftcdn.net/f011cd67498d400dc18db5d561afd31027f44b99.webp",
        hours: "Lun-Vie 8:00-20:00",
        distance: "2.1 km",
        doctors: 23,
        description: "Clínica especializada en medicina familiar y atención preventiva."
    },
    {
        id: 4,
        name: "Consultorio Médico Familiar",
        type: "consultorio",
        address: "Residencial Las Flores 234",
        phone: "+1 555-0234",
        rating: 4.7,
        specialties: ["Medicina Familiar", "Pediatría"],
        image: "https://kimi-web-img.moonshot.cn/img/cdn.prod.website-files.com/e927e3e6fe355599e4c4cca8f7e532f0f99dd500.webp",
        hours: "Lun-Vie 9:00-18:00",
        distance: "0.8 km",
        doctors: 8,
        description: "Atención médica personalizada para toda la familia con enfoque preventivo."
    },
    {
        id: 5,
        name: "Centro de Urgencias Médicas",
        type: "urgencias",
        address: "Av. Emergencia 567",
        phone: "+1 555-0567",
        rating: 4.6,
        specialties: ["Urgencias", "Traumatología", "Medicina Interna"],
        image: "https://kimi-web-img.moonshot.cn/img/upload.wikimedia.org/af0d38d5ba8b563fe2724aec1c9b175ee4923756.jpg",
        hours: "Abierto 24/7",
        distance: "1.5 km",
        doctors: 34,
        description: "Servicio de urgencias médicas las 24 horas con equipo especializado."
    },
    {
        id: 6,
        name: "Instituto de Cardiología",
        type: "clinic",
        address: "Corazón Valley 890",
        phone: "+1 555-0890",
        rating: 4.9,
        specialties: ["Cardiología", "Cirugía Cardiovascular"],
        image: "https://kimi-web-img.moonshot.cn/img/shengenfab.com/1c9d6b4350f8e0a6114abcf975d00b4bd9334692.jpg",
        hours: "Lun-Vie 7:00-19:00",
        distance: "3.2 km",
        doctors: 15,
        description: "Centro especializado en enfermedades cardiovasculares con tecnología de punta."
    },
    {
        id: 7,
        name: "Centro Dermatológico",
        type: "consultorio",
        address: "Piel Saludable 345",
        phone: "+1 555-0345",
        rating: 4.8,
        specialties: ["Dermatología", "Cirugía Plástica"],
        image: "https://kimi-web-img.moonshot.cn/img/simourdesign.com/1f1a93ee112995027d0e414df55f747c3270ef18.jpg",
        hours: "Lun-Vie 10:00-18:00",
        distance: "1.8 km",
        doctors: 6,
        description: "Especialistas en dermatología clínica y estética con tratamientos avanzados."
    },
    {
        id: 8,
        name: "Hospital Pediátrico Infantil",
        type: "hospital",
        address: "Niños Felices 678",
        phone: "+1 555-0678",
        rating: 4.7,
        specialties: ["Pediatría", "Neonatología", "Genética"],
        image: "https://kimi-web-img.moonshot.cn/img/media.istockphoto.com/fb3dda7f75a0e608f5fd7db222f053833b31e537.jpg",
        hours: "Abierto 24/7",
        distance: "2.5 km",
        doctors: 52,
        description: "Hospital especializado en atención pediátrica con ambiente infantil."
    },
    {
        id: 9,
        name: "Centro de Rehabilitación",
        type: "clinic",
        address: "Recuperación 901",
        phone: "+1 555-0901",
        rating: 4.4,
        specialties: ["Fisioterapia", "Rehabilitación", "Terapia Ocupacional"],
        image: "https://kimi-web-img.moonshot.cn/img/media.istockphoto.com/3bfa11f910b0134a43f9cbfa704270e7706c06c1.jpg",
        hours: "Lun-Sáb 8:00-18:00",
        distance: "1.9 km",
        doctors: 12,
        description: "Centro integral de rehabilitación con equipos modernos y terapias especializadas."
    },
    {
        id: 10,
        name: "Consulta Psicológica Integral",
        type: "consultorio",
        address: "Mente Sana 246",
        phone: "+1 555-0246",
        rating: 4.6,
        specialties: ["Psicología", "Psiquiatría", "Terapia"],
        image: "https://kimi-web-img.moonshot.cn/img/cdn-ilagdnn.nitrocdn.com/450f21c14fe9648fa8cdeddbb89bba5f28cd5a28.jpg",
        hours: "Lun-Vie 9:00-20:00",
        distance: "1.1 km",
        doctors: 5,
        description: "Servicios de salud mental integral para individuos y familias."
    },
    {
        id: 11,
        name: "Centro de Nutrición",
        type: "consultorio",
        address: "Vida Saludable 357",
        phone: "+1 555-0357",
        rating: 4.5,
        specialties: ["Nutrición", "Dietética", "Endocrinología"],
        image: "https://kimi-web-img.moonshot.cn/img/t3.ftcdn.net/1dcb3996af7701c1b49b5a711f0b49d06ccb2c98.jpg",
        hours: "Lun-Vie 8:00-17:00",
        distance: "2.3 km",
        doctors: 4,
        description: "Asesoramiento nutricional personalizado y manejo de enfermedades metabólicas."
    },
    {
        id: 12,
        name: "Hospital Materno Infantil",
        type: "hospital",
        address: "Maternidad 468",
        phone: "+1 555-0468",
        rating: 4.8,
        specialties: ["Ginecología", "Obstetricia", "Neonatología"],
        image: "https://kimi-web-img.moonshot.cn/img/gumbomedical.com/5489aee8bd135907a9fe484a811ba4aad09ec9a5.jpg",
        hours: "Abierto 24/7",
        distance: "3.1 km",
        doctors: 67,
        description: "Hospital especializado en atención materna e infantil con servicios completos."
    },
    {
        id: 13,
        name: "Centro de Oftalmología",
        type: "clinic",
        address: "Visión Clara 579",
        phone: "+1 555-0579",
        rating: 4.7,
        specialties: ["Oftalmología", "Optometría", "Cirugía Ocular"],
        image: "https://kimi-web-img.moonshot.cn/img/www.rcsmith.com/d4ed548c9bd137022d4c9c9b936bfb273b447de7.jpg",
        hours: "Lun-Vie 9:00-18:00",
        distance: "1.7 km",
        doctors: 9,
        description: "Centro especializado en enfermedades oculares y cirugía refractiva."
    },
    {
        id: 14,
        name: "Clínica Dental Integral",
        type: "clinic",
        address: "Sonrisa Perfecta 680",
        phone: "+1 555-0680",
        rating: 4.6,
        specialties: ["Odontología", "Ortodoncia", "Implantología"],
        image: "https://kimi-web-img.moonshot.cn/img/www.korusgroup.com/7cbee33b3ede6fe0807aeeb4069f61d8b13091ea.jpg",
        hours: "Lun-Sáb 8:00-19:00",
        distance: "0.9 km",
        doctors: 11,
        description: "Servicios dentales completos con tecnología moderna y equipo especializado."
    },
    {
        id: 15,
        name: "Centro de Urología",
        type: "consultorio",
        address: "Salud Masculina 791",
        phone: "+1 555-0791",
        rating: 4.5,
        specialties: ["Urología", "Nefrología"],
        image: "https://kimi-web-img.moonshot.cn/img/hmcarchitects.com/330ebe1ab7a54be4f980dd5f09534ed69e4fe2b9.jpg",
        hours: "Lun-Vie 10:00-17:00",
        distance: "2.7 km",
        doctors: 7,
        description: "Especialistas en enfermedades del sistema urinario y masculino."
    }
];

// Global variables
let currentFilter = 'all';
let currentSort = 'distance';
let filteredCenters = [...medicalCenters];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize animations
    initializeAnimations();
    
    // Initialize carousel
    initializeCarousel();
    
    // Initialize search functionality
    initializeSearch();
    
    // Initialize filters
    initializeFilters();
    
    // Initialize statistics
    initializeStatistics();
    
    // Initialize chart
    initializeChart();
    
    // Initialize mobile menu
    initializeMobileMenu();
    
    // Initialize particle background
    initializeParticles();
}

function initializeAnimations() {
    // Hero title animation
    anime({
        targets: '#hero-title',
        opacity: [0, 1],
        translateY: [50, 0],
        duration: 1000,
        delay: 500,
        easing: 'easeOutQuart'
    });
    
    // Hero subtitle animation
    anime({
        targets: '#hero-subtitle',
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        delay: 800,
        easing: 'easeOutQuart'
    });
    
    // Search container animation
    anime({
        targets: '#search-container',
        opacity: [0, 1],
        translateY: [40, 0],
        duration: 800,
        delay: 1100,
        easing: 'easeOutQuart'
    });
}

function initializeCarousel() {
    const splide = new Splide('#featured-carousel', {
        type: 'loop',
        perPage: 3,
        perMove: 1,
        gap: '2rem',
        autoplay: true,
        interval: 4000,
        pauseOnHover: true,
        breakpoints: {
            1024: {
                perPage: 2,
            },
            640: {
                perPage: 1,
            }
        }
    });
    
    splide.mount();
}

function initializeSearch() {
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('main-search');
    const sortSelect = document.getElementById('sort-select');
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    sortSelect.addEventListener('change', function() {
        currentSort = this.value;
        if (document.getElementById('results-section').style.display !== 'none') {
            performSearch();
        }
    });
}

function initializeFilters() {
    const filterChips = document.querySelectorAll('.filter-chip');
    
    filterChips.forEach(chip => {
        chip.addEventListener('click', function() {
            // Remove active class from all chips
            filterChips.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked chip
            this.classList.add('active');
            
            // Update current filter
            currentFilter = this.dataset.filter;
            
            // Update search results if visible
            if (document.getElementById('results-section').style.display !== 'none') {
                performSearch();
            }
        });
    });
}

function performSearch() {
    const searchTerm = document.getElementById('main-search').value.toLowerCase();
    
    // Filter centers based on search term and filter
    filteredCenters = medicalCenters.filter(center => {
        const matchesSearch = !searchTerm || 
            center.name.toLowerCase().includes(searchTerm) ||
            center.address.toLowerCase().includes(searchTerm) ||
            center.specialties.some(specialty => 
                specialty.toLowerCase().includes(searchTerm)
            );
        
        const matchesFilter = currentFilter === 'all' || center.type === currentFilter;
        
        return matchesSearch && matchesFilter;
    });
    
    // Sort results
    sortResults();
    
    // Display results
    displayResults();
    
    // Show results section
    document.getElementById('results-section').style.display = 'block';
    
    // Smooth scroll to results
    document.getElementById('results-section').scrollIntoView({
        behavior: 'smooth'
    });
}

function sortResults() {
    switch (currentSort) {
        case 'rating':
            filteredCenters.sort((a, b) => b.rating - a.rating);
            break;
        case 'name':
            filteredCenters.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'distance':
        default:
            filteredCenters.sort((a, b) => {
                const distA = parseFloat(a.distance);
                const distB = parseFloat(b.distance);
                return distA - distB;
            });
            break;
    }
}

function displayResults() {
    const container = document.getElementById('results-container');
    
    if (filteredCenters.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12">
                <div class="text-gray-400 text-6xl mb-4">🔍</div>
                <h3 class="text-xl font-semibold text-gray-900 mb-2">No se encontraron resultados</h3>
                <p class="text-gray-600">Intenta con otros términos de búsqueda o ajusta los filtros.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filteredCenters.map(center => `
        <div class="medical-center-card mb-6">
            <div class="flex flex-col md:flex-row gap-6">
                <div class="md:w-1/3">
                    <img src="${center.image}" alt="${center.name}" 
                         class="w-full h-48 object-cover rounded-lg">
                </div>
                <div class="md:w-2/3">
                    <div class="flex justify-between items-start mb-3">
                        <h3 class="text-2xl font-semibold text-gray-900">${center.name}</h3>
                        <div class="flex items-center">
                            <span class="rating-stars">${'★'.repeat(Math.floor(center.rating))}${'☆'.repeat(5-Math.floor(center.rating))}</span>
                            <span class="text-sm text-gray-600 ml-1">${center.rating}</span>
                        </div>
                    </div>
                    
                    <div class="flex items-center text-gray-600 mb-2">
                        <svg class="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        ${center.address}
                    </div>
                    
                    <div class="flex items-center text-gray-600 mb-3">
                        <svg class="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        ${center.phone}
                    </div>
                    
                    <div class="flex flex-wrap gap-2 mb-3">
                        ${center.specialties.map(specialty => 
                            `<span class="specialty-badge">${specialty}</span>`
                        ).join('')}
                    </div>
                    
                    <div class="flex justify-between items-center mb-4">
                        <div class="text-sm text-gray-500">
                            <span class="bg-green-100 text-green-800 px-2 py-1 rounded-full mr-2">${center.hours}</span>
                            <span>📍 ${center.distance}</span>
                        </div>
                        <div class="text-sm text-gray-600">
                            👨‍⚕️ ${center.doctors} médicos
                        </div>
                    </div>
                    
                    <p class="text-gray-600 mb-4">${center.description}</p>
                    
                    <div class="flex gap-3">
                        <button onclick="viewDetails(${center.id})" 
                                class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                            Ver Detalles
                        </button>
                        <button onclick="scheduleAppointment(${center.id})" 
                                class="border border-blue-600 text-blue-600 px-6 py-2 rounded-lg hover:bg-blue-50 transition-colors">
                            Agendar Cita
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Animate results
    anime({
        targets: '.medical-center-card',
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 600,
        delay: anime.stagger(100),
        easing: 'easeOutQuart'
    });
}

function initializeStatistics() {
    // Animate statistics counters
    const stats = [
        { id: 'stat-centers', target: 156, suffix: '' },
        { id: 'stat-doctors', target: 2340, suffix: '' },
        { id: 'stat-appointments', target: 12850, suffix: '' },
        { id: 'stat-satisfaction', target: 96, suffix: '' }
    ];
    
    stats.forEach(stat => {
        animateCounter(stat.id, stat.target, stat.suffix);
    });
}

function animateCounter(elementId, target, suffix) {
    const element = document.getElementById(elementId);
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + suffix;
    }, 20);
}

function initializeChart() {
    const chartDom = document.getElementById('health-chart');
    const myChart = echarts.init(chartDom);
    
    const option = {
        title: {
            text: 'Estadísticas de Atención Médica por Mes',
            left: 'center',
            textStyle: {
                fontSize: 18,
                fontWeight: 'bold'
            }
        },
        tooltip: {
            trigger: 'axis'
        },
        legend: {
            data: ['Citas Agendadas', 'Pacientes Atendidos', 'Centros Disponibles'],
            bottom: 10
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '15%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
        },
        yAxis: {
            type: 'value'
        },
        series: [
            {
                name: 'Citas Agendadas',
                type: 'line',
                stack: 'Total',
                smooth: true,
                data: [1200, 1350, 1100, 1400, 1600, 1800, 2000, 1900, 2100, 2200, 2000, 1800],
                itemStyle: {
                    color: '#2563EB'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(37, 99, 235, 0.3)'
                        }, {
                            offset: 1, color: 'rgba(37, 99, 235, 0.05)'
                        }]
                    }
                }
            },
            {
                name: 'Pacientes Atendidos',
                type: 'line',
                stack: 'Total',
                smooth: true,
                data: [1000, 1200, 950, 1250, 1400, 1600, 1750, 1650, 1850, 1900, 1750, 1600],
                itemStyle: {
                    color: '#059669'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(5, 150, 105, 0.3)'
                        }, {
                            offset: 1, color: 'rgba(5, 150, 105, 0.05)'
                        }]
                    }
                }
            },
            {
                name: 'Centros Disponibles',
                type: 'line',
                stack: 'Total',
                smooth: true,
                data: [145, 150, 148, 152, 155, 158, 160, 162, 165, 168, 170, 172],
                itemStyle: {
                    color: '#DC2626'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(220, 38, 38, 0.3)'
                        }, {
                            offset: 1, color: 'rgba(220, 38, 38, 0.05)'
                        }]
                    }
                }
            }
        ]
    };
    
    myChart.setOption(option);
    
    // Make chart responsive
    window.addEventListener('resize', function() {
        myChart.resize();
    });
}

function initializeMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuButton.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
    });
}

function initializeParticles() {
    // Simple particle system using p5.js
    let particles = [];
    let particleCount = 50;
    
    function setup() {
        const canvas = createCanvas(windowWidth, 500);
        canvas.parent('particle-container');
        canvas.style('position', 'absolute');
        canvas.style('top', '0');
        canvas.style('left', '0');
        canvas.style('z-index', '1');
        
        // Initialize particles
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: random(width),
                y: random(height),
                vx: random(-0.5, 0.5),
                vy: random(-0.5, 0.5),
                size: random(2, 6),
                alpha: random(0.1, 0.3)
            });
        }
    }
    
    function draw() {
        clear();
        
        // Update and draw particles
        for (let particle of particles) {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around edges
            if (particle.x < 0) particle.x = width;
            if (particle.x > width) particle.x = 0;
            if (particle.y < 0) particle.y = height;
            if (particle.y > height) particle.y = 0;
            
            // Draw particle
            fill(255, 255, 255, particle.alpha * 255);
            noStroke();
            ellipse(particle.x, particle.y, particle.size);
        }
        
        // Draw connections
        stroke(255, 255, 255, 50);
        strokeWeight(1);
        
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                let d = dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                if (d < 100) {
                    line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                }
            }
        }
    }
    
    function windowResized() {
        resizeCanvas(windowWidth, 500);
    }
    
    // Make functions global for p5.js
    window.setup = setup;
    window.draw = draw;
    window.windowResized = windowResized;
}

// Utility functions
function viewDetails(centerId) {
    const center = medicalCenters.find(c => c.id === centerId);
    if (center) {
        alert(`Detalles del centro: ${center.name}\n\nDirección: ${center.address}\nTeléfono: ${center.phone}\nHorario: ${center.hours}\nEspecialidades: ${center.specialties.join(', ')}\n\n${center.description}`);
    }
}

function scheduleAppointment(centerId) {
    // Store the selected center in localStorage
    localStorage.setItem('selectedCenter', centerId);
    
    // Redirect to appointments page
    window.location.href = 'citas.html';
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add loading states
function showLoading() {
    // Add loading spinner or overlay
    const loadingDiv = document.createElement('div');
    loadingDiv.id = 'loading-overlay';
    loadingDiv.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    loadingDiv.innerHTML = `
        <div class="bg-white rounded-lg p-6 flex items-center">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mr-4"></div>
            <span class="text-gray-700">Buscando centros médicos...</span>
        </div>
    `;
    document.body.appendChild(loadingDiv);
}

function hideLoading() {
    const loadingDiv = document.getElementById('loading-overlay');
    if (loadingDiv) {
        loadingDiv.remove();
    }
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('Error:', e.error);
    // You could show a user-friendly error message here
});

// Performance monitoring
window.addEventListener('load', function() {
    console.log('Page loaded successfully');
    // You could track page load time here
});