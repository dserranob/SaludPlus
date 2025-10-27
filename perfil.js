// Global variables
let currentTab = 'overview';
let isEditMode = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize tab navigation
    initializeTabNavigation();
    
    // Initialize health chart
    initializeHealthChart();
    
    // Initialize mobile menu
    initializeMobileMenu();
    
    // Load user data
    loadUserData();
    
    // Animate initial content
    animateContent();
}

function initializeTabNavigation() {
    const tabButtons = document.querySelectorAll('[data-tab]');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            switchTab(tabName);
        });
    });
}

function switchTab(tabName) {
    // Remove active class from all tabs and content
    document.querySelectorAll('[data-tab]').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Add active class to selected tab and content
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(`${tabName}-tab`).classList.add('active');
    
    // Update current tab
    currentTab = tabName;
    
    // Animate content
    animateContent();
    
    // Initialize tab-specific functionality
    if (tabName === 'medical') {
        initializeMedicalHistory();
    } else if (tabName === 'medications') {
        initializeMedications();
    } else if (tabName === 'alerts') {
        initializeAlerts();
    } else if (tabName === 'documents') {
        initializeDocuments();
    }
}

function animateContent() {
    const activeContent = document.querySelector('.tab-content.active');
    if (activeContent) {
        anime({
            targets: activeContent,
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 400,
            easing: 'easeOutQuart'
        });
    }
}

function initializeHealthChart() {
    const chartDom = document.getElementById('health-chart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    
    const option = {
        title: {
            text: 'Métricas de Salud - Últimos 6 Meses',
            left: 'center',
            textStyle: {
                fontSize: 16,
                fontWeight: 'bold'
            }
        },
        tooltip: {
            trigger: 'axis'
        },
        legend: {
            data: ['Presión Sistólica', 'Presión Diastólica', 'Pulso'],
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
            data: ['Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
        },
        yAxis: {
            type: 'value',
            name: 'Valores',
            min: 60,
            max: 160
        },
        series: [
            {
                name: 'Presión Sistólica',
                type: 'line',
                smooth: true,
                data: [125, 122, 120, 118, 120, 120],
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
                name: 'Presión Diastólica',
                type: 'line',
                smooth: true,
                data: [85, 82, 80, 78, 80, 80],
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
                name: 'Pulso',
                type: 'line',
                smooth: true,
                data: [75, 73, 72, 70, 71, 72],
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

function loadUserData() {
    // Load user data from localStorage or API
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    
    // Populate form fields if data exists
    if (userData && Object.keys(userData).length > 0) {
        Object.keys(userData).forEach(key => {
            const field = document.getElementById(key);
            if (field) {
                field.value = userData[key];
            }
        });
    }
}

function toggleEditMode(section) {
    const form = document.getElementById(`${section}-form`);
    const inputs = form.querySelectorAll('input, select, textarea');
    const editButton = document.getElementById(`edit-${section}-btn`);
    
    if (!isEditMode) {
        // Enable edit mode
        inputs.forEach(input => {
            input.removeAttribute('readonly');
            input.removeAttribute('disabled');
            input.classList.add('edit-mode');
        });
        
        editButton.textContent = 'Guardar';
        editButton.classList.remove('bg-blue-600', 'hover:bg-blue-700');
        editButton.classList.add('bg-green-600', 'hover:bg-green-700');
        
        isEditMode = true;
    } else {
        // Save changes
        if (validateForm(form)) {
            saveUserData();
            
            // Disable edit mode
            inputs.forEach(input => {
                input.setAttribute('readonly', 'true');
                if (input.tagName === 'SELECT') {
                    input.setAttribute('disabled', 'true');
                }
                input.classList.remove('edit-mode');
            });
            
            editButton.textContent = 'Editar';
            editButton.classList.remove('bg-green-600', 'hover:bg-green-700');
            editButton.classList.add('bg-blue-600', 'hover:bg-blue-700');
            
            isEditMode = false;
            
            // Show success message
            showSuccessMessage('Datos guardados correctamente');
        }
    }
}

function validateForm(form) {
    const requiredFields = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('border-red-500');
            isValid = false;
        } else {
            field.classList.remove('border-red-500');
        }
    });
    
    if (!isValid) {
        showErrorMessage('Por favor, completa todos los campos requeridos');
    }
    
    return isValid;
}

function saveUserData() {
    const formData = {};
    const inputs = document.querySelectorAll('#personal-form input, #personal-form select, #personal-form textarea');
    
    inputs.forEach(input => {
        formData[input.id] = input.value;
    });
    
    // Save to localStorage
    localStorage.setItem('userData', JSON.stringify(formData));
    
    // Update display name if changed
    const nameDisplay = document.getElementById('patient-name-display');
    if (nameDisplay && formData['full-name']) {
        nameDisplay.textContent = formData['full-name'];
    }
}

function initializeMedicalHistory() {
    // This would typically load from an API
    console.log('Medical history initialized');
}

function initializeMedications() {
    // Add any medication-specific functionality here
    console.log('Medications initialized');
}

function initializeAlerts() {
    // Add any alert-specific functionality here
    console.log('Alerts initialized');
}

function initializeDocuments() {
    // Add any document-specific functionality here
    console.log('Documents initialized');
}

function addMedication() {
    showModal('Agregar Medicamento', `
        <form id="medication-form" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Nombre del Medicamento</label>
                <input type="text" id="med-name" required
                       class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Dosis</label>
                    <input type="text" id="med-dose" required
                           class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Frecuencia</label>
                    <select id="med-frequency" required
                            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="">Seleccionar</option>
                        <option value="once">Una vez al día</option>
                        <option value="twice">Dos veces al día</option>
                        <option value="three">Tres veces al día</option>
                        <option value="four">Cuatro veces al día</option>
                        <option value="as-needed">Según necesidad</option>
                    </select>
                </div>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Indicación</label>
                <textarea id="med-indication" rows="2"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
            </div>
        </form>
    `, () => {
        // Handle form submission
        const form = document.getElementById('medication-form');
        if (validateForm(form)) {
            // Add medication logic here
            showSuccessMessage('Medicamento agregado correctamente');
            return true;
        }
        return false;
    });
}

function uploadDocument() {
    showModal('Subir Documento', `
        <form id="document-form" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Tipo de Documento</label>
                <select id="doc-type" required
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Seleccionar</option>
                    <option value="lab-results">Resultados de Laboratorio</option>
                    <option value="prescription">Receta Médica</option>
                    <option value="medical-history">Historia Clínica</option>
                    <option value="imaging">Estudios de Imagen</option>
                    <option value="other">Otro</option>
                </select>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Título del Documento</label>
                <input type="text" id="doc-title" required
                       class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Descripción</label>
                <textarea id="doc-description" rows="2"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Archivo</label>
                <input type="file" id="doc-file" accept=".pdf,.jpg,.jpeg,.png" required
                       class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            </div>
        </form>
    `, () => {
        // Handle form submission
        const form = document.getElementById('document-form');
        if (validateForm(form)) {
            // Upload document logic here
            showSuccessMessage('Documento subido correctamente');
            return true;
        }
        return false;
    });
}

function showModal(title, content, onConfirm) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div class="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
                <h2 class="text-xl font-bold text-gray-900">${title}</h2>
                <button class="text-gray-500 hover:text-gray-700" onclick="this.closest('.fixed').remove()">
                    <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <div class="p-6">
                ${content}
            </div>
            <div class="border-t border-gray-200 p-4 flex justify-end space-x-3">
                <button onclick="this.closest('.fixed').remove()" 
                        class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                    Cancelar
                </button>
                <button onclick="handleModalConfirm(this, ${onConfirm.toString()})" 
                        class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Guardar
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animate modal
    anime({
        targets: modal,
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuart'
    });
    
    anime({
        targets: modal.querySelector('.bg-white'),
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 300,
        delay: 100,
        easing: 'easeOutQuart'
    });
}

function handleModalConfirm(button, onConfirm) {
    const result = onConfirm();
    if (result) {
        button.closest('.fixed').remove();
    }
}

function showSuccessMessage(message) {
    const toast = document.createElement('div');
    toast.className = 'fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    toast.innerHTML = `
        <div class="flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
            ${message}
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Animate toast
    anime({
        targets: toast,
        translateX: [300, 0],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuart'
    });
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        anime({
            targets: toast,
            translateX: [0, 300],
            opacity: [1, 0],
            duration: 300,
            easing: 'easeOutQuart',
            complete: () => toast.remove()
        });
    }, 3000);
}

function showErrorMessage(message) {
    const toast = document.createElement('div');
    toast.className = 'fixed top-4 right-4 bg-red-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    toast.innerHTML = `
        <div class="flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            ${message}
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Animate toast
    anime({
        targets: toast,
        translateX: [300, 0],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuart'
    });
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        anime({
            targets: toast,
            translateX: [0, 300],
            opacity: [1, 0],
            duration: 300,
            easing: 'easeOutQuart',
            complete: () => toast.remove()
        });
    }, 3000);
}

function initializeMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    
    return age;
}

// Add smooth scrolling for anchor links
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

// Error handling
window.addEventListener('error', function(e) {
    console.error('Error:', e.error);
});

// Performance monitoring
window.addEventListener('load', function() {
    console.log('Profile page loaded successfully');
});