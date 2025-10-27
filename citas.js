// Doctors data
const doctors = [
    {
        id: 1,
        name: "Dr. Carlos Rodríguez",
        specialty: "Cardiología",
        experience: "15 años",
        rating: 4.9,
        image: "https://kimi-web-img.moonshot.cn/img/hmcarchitects.com/1abdd80698f1db39a17cac0f8982739c1babd9dd.jpg",
        availability: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
        consultationFee: 80,
        description: "Especialista en enfermedades cardiovasculares con amplia experiencia en cirugías cardíacas."
    },
    {
        id: 2,
        name: "Dra. María González",
        specialty: "Dermatología",
        experience: "12 años",
        rating: 4.8,
        image: "https://kimi-web-img.moonshot.cn/img/www.thescopeofpractice.com/475c6b1ea68c42695891f991c82c84b4a5091ad8.jpg",
        availability: ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00"],
        consultationFee: 70,
        description: "Dermatóloga clínica y estética, experta en tratamientos de piel y cáncer de piel."
    },
    {
        id: 3,
        name: "Dr. Juan Pérez",
        specialty: "Pediatría",
        experience: "20 años",
        rating: 4.9,
        image: "https://kimi-web-img.moonshot.cn/img/t4.ftcdn.net/f011cd67498d400dc18db5d561afd31027f44b99.webp",
        availability: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"],
        consultationFee: 60,
        description: "Pediatra con especialización en neonatología y desarrollo infantil."
    },
    {
        id: 4,
        name: "Dra. Ana Martínez",
        specialty: "Cirugía",
        experience: "18 años",
        rating: 4.7,
        image: "https://kimi-web-img.moonshot.cn/img/cdn.prod.website-files.com/e927e3e6fe355599e4c4cca8f7e532f0f99dd500.webp",
        availability: ["08:00", "09:00", "10:00", "14:00", "15:00"],
        consultationFee: 120,
        description: "Cirujana general especializada en cirugías laparoscópicas y procedimientos mínimamente invasivos."
    },
    {
        id: 5,
        name: "Dr. Luis Fernández",
        specialty: "Neurología",
        experience: "16 años",
        rating: 4.8,
        image: "https://kimi-web-img.moonshot.cn/img/upload.wikimedia.org/af0d38d5ba8b563fe2724aec1c9b175ee4923756.jpg",
        availability: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
        consultationFee: 90,
        description: "Neurólogo especializado en trastornos del sueño, epilepsia y enfermedades neurodegenerativas."
    },
    {
        id: 6,
        name: "Dra. Patricia López",
        specialty: "Ginecología",
        experience: "14 años",
        rating: 4.6,
        image: "https://kimi-web-img.moonshot.cn/img/shengenfab.com/1c9d6b4350f8e0a6114abcf975d00b4bd9334692.jpg",
        availability: ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
        consultationFee: 75,
        description: "Ginecóloga y obstetra con experiencia en embarazos de alto riesgo y cirugías ginecológicas."
    },
    {
        id: 7,
        name: "Dr. Roberto Sánchez",
        specialty: "Ortopedia",
        experience: "13 años",
        rating: 4.7,
        image: "https://kimi-web-img.moonshot.cn/img/simourdesign.com/1f1a93ee112995027d0e414df55f747c3270ef18.jpg",
        availability: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
        consultationFee: 85,
        description: "Ortopedista especializado en traumatología y cirugías de columna y articulaciones."
    },
    {
        id: 8,
        name: "Dra. Sandra Castillo",
        specialty: "Oftalmología",
        experience: "11 años",
        rating: 4.8,
        image: "https://kimi-web-img.moonshot.cn/img/media.istockphoto.com/fb3dda7f75a0e608f5fd7db222f053833b31e537.jpg",
        availability: ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00"],
        consultationFee: 65,
        description: "Oftalmóloga especializada en cirugía refractiva y enfermedades oculares."
    }
];

// Global variables
let currentStep = 1;
let selectedDoctor = null;
let selectedDate = null;
let selectedTime = null;
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let appointments = JSON.parse(localStorage.getItem('appointments') || '[]');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Check if there's a selected center from localStorage
    const selectedCenterId = localStorage.getItem('selectedCenter');
    if (selectedCenterId) {
        // Pre-select a doctor from the selected center
        selectedDoctor = doctors[0]; // For demo purposes
    }
    
    // Initialize step indicators
    updateStepIndicators();
    
    // Initialize form validation
    initializeFormValidation();
    
    // Initialize specialty filters
    initializeSpecialtyFilters();
    
    // Initialize calendar
    initializeCalendar();
    
    // Load doctors list
    loadDoctorsList();
    
    // Load existing appointments
    loadAppointments();
    
    // Initialize mobile menu
    initializeMobileMenu();
    
    // Animate initial step
    animateStep();
}

function updateStepIndicators() {
    for (let i = 1; i <= 4; i++) {
        const indicator = document.getElementById(`step-${i}-indicator`);
        if (i < currentStep) {
            indicator.className = 'step-indicator completed';
        } else if (i === currentStep) {
            indicator.className = 'step-indicator active';
        } else {
            indicator.className = 'step-indicator';
        }
    }
}

function initializeFormValidation() {
    const form = document.getElementById('personal-form');
    const inputs = form.querySelectorAll('input[required], select[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', validateField);
    });
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    
    // Remove existing error styling
    field.classList.remove('border-red-500', 'border-green-500');
    
    if (field.hasAttribute('required') && !value) {
        field.classList.add('border-red-500');
        return false;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            field.classList.add('border-red-500');
            return false;
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
            field.classList.add('border-red-500');
            return false;
        }
    }
    
    field.classList.add('border-green-500');
    return true;
}

function validateStep1() {
    const form = document.getElementById('personal-form');
    const requiredFields = form.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!validateField({ target: field })) {
            isValid = false;
        }
    });
    
    return isValid;
}

function initializeSpecialtyFilters() {
    const filterButtons = document.querySelectorAll('.specialty-filter');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => {
                btn.classList.remove('bg-blue-600', 'text-white');
                btn.classList.add('border-gray-300', 'text-gray-700');
            });
            
            // Add active class to clicked button
            this.classList.add('bg-blue-600', 'text-white');
            this.classList.remove('border-gray-300', 'text-gray-700');
            
            // Filter doctors
            const specialty = this.dataset.specialty;
            filterDoctors(specialty);
        });
    });
}

function filterDoctors(specialty) {
    const filteredDoctors = specialty === 'all' ? doctors : doctors.filter(doctor => 
        doctor.specialty === specialty
    );
    
    displayDoctors(filteredDoctors);
}

function loadDoctorsList() {
    displayDoctors(doctors);
}

function displayDoctors(doctorsList) {
    const container = document.getElementById('doctors-list');
    
    container.innerHTML = doctorsList.map(doctor => `
        <div class="doctor-card border border-gray-200 rounded-lg p-4 cursor-pointer hover:bg-blue-50 transition-colors" 
             data-doctor-id="${doctor.id}">
            <div class="flex items-start space-x-4">
                <img src="${doctor.image}" alt="${doctor.name}" 
                     class="w-16 h-16 rounded-full object-cover">
                <div class="flex-1">
                    <div class="flex justify-between items-start mb-2">
                        <h3 class="text-lg font-semibold text-gray-900">${doctor.name}</h3>
                        <div class="flex items-center">
                            <span class="text-yellow-400">★</span>
                            <span class="text-sm text-gray-600 ml-1">${doctor.rating}</span>
                        </div>
                    </div>
                    <p class="text-blue-600 font-medium mb-1">${doctor.specialty}</p>
                    <p class="text-sm text-gray-600 mb-2">${doctor.experience} de experiencia</p>
                    <p class="text-sm text-gray-700 mb-3">${doctor.description}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-lg font-semibold text-gray-900">$${doctor.consultationFee}</span>
                        <span class="text-sm text-gray-500">Consulta</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add click handlers to doctor cards
    const doctorCards = document.querySelectorAll('.doctor-card');
    doctorCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove selection from other cards
            doctorCards.forEach(c => c.classList.remove('bg-blue-100', 'border-blue-500'));
            
            // Select this card
            this.classList.add('bg-blue-100', 'border-blue-500');
            
            // Store selected doctor
            selectedDoctor = doctors.find(d => d.id === parseInt(this.dataset.doctorId));
            
            // Enable continue button
            document.getElementById('continue-step-2').disabled = false;
            
            // Update selected doctor name in step 3
            document.getElementById('selected-doctor-name').textContent = selectedDoctor.name;
        });
    });
    
    // Animate doctor cards
    anime({
        targets: '.doctor-card',
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 400,
        delay: anime.stagger(100),
        easing: 'easeOutQuart'
    });
}

function initializeCalendar() {
    updateCalendar();
    
    // Calendar navigation
    document.getElementById('prev-month').addEventListener('click', function() {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        updateCalendar();
    });
    
    document.getElementById('next-month').addEventListener('click', function() {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        updateCalendar();
    });
}

function updateCalendar() {
    const monthNames = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    
    document.getElementById('current-month').textContent = `${monthNames[currentMonth]} ${currentYear}`;
    
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const today = new Date();
    
    const calendarGrid = document.getElementById('calendar-grid');
    calendarGrid.innerHTML = '';
    
    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        calendarGrid.appendChild(emptyDay);
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        
        const currentDate = new Date(currentYear, currentMonth, day);
        
        // Disable past dates
        if (currentDate < today) {
            dayElement.classList.add('disabled');
        } else {
            dayElement.addEventListener('click', function() {
                // Remove selection from other days
                document.querySelectorAll('.calendar-day').forEach(d => {
                    d.classList.remove('selected');
                });
                
                // Select this day
                this.classList.add('selected');
                
                // Store selected date
                selectedDate = new Date(currentYear, currentMonth, day);
                
                // Load time slots for this date
                loadTimeSlots();
                
                // Enable continue button if time is also selected
                updateStep3ContinueButton();
            });
        }
        
        calendarGrid.appendChild(dayElement);
    }
}

function loadTimeSlots() {
    const timeSlotsContainer = document.getElementById('time-slots');
    
    if (!selectedDoctor || !selectedDate) {
        timeSlotsContainer.innerHTML = '<p class="text-gray-500 col-span-2">Selecciona una fecha para ver los horarios disponibles.</p>';
        return;
    }
    
    const timeSlots = selectedDoctor.availability;
    
    timeSlotsContainer.innerHTML = timeSlots.map(time => {
        const isUnavailable = Math.random() < 0.3; // 30% chance of being unavailable for demo
        
        return `
            <div class="time-slot ${isUnavailable ? 'unavailable' : ''}" 
                 ${!isUnavailable ? `data-time="${time}"` : ''}>
                ${time}
            </div>
        `;
    }).join('');
    
    // Add click handlers to available time slots
    document.querySelectorAll('.time-slot:not(.unavailable)').forEach(slot => {
        slot.addEventListener('click', function() {
            // Remove selection from other slots
            document.querySelectorAll('.time-slot').forEach(s => {
                s.classList.remove('selected');
            });
            
            // Select this slot
            this.classList.add('selected');
            
            // Store selected time
            selectedTime = this.dataset.time;
            
            // Enable continue button
            updateStep3ContinueButton();
        });
    });
}

function updateStep3ContinueButton() {
    const continueBtn = document.getElementById('continue-step-3');
    continueBtn.disabled = !(selectedDate && selectedTime);
}

function nextStep(step) {
    // Validate current step before proceeding
    if (step === 2 && !validateStep1()) {
        alert('Por favor, completa todos los campos requeridos correctamente.');
        return;
    }
    
    if (step === 3 && !selectedDoctor) {
        alert('Por favor, selecciona un médico.');
        return;
    }
    
    if (step === 4 && (!selectedDate || !selectedTime)) {
        alert('Por favor, selecciona fecha y hora.');
        return;
    }
    
    // Hide current step
    document.getElementById(`step-${currentStep}`).classList.add('hidden');
    
    // Show next step
    currentStep = step;
    document.getElementById(`step-${currentStep}`).classList.remove('hidden');
    
    // Update step indicators
    updateStepIndicators();
    
    // Update summary if on step 4
    if (step === 4) {
        updateAppointmentSummary();
    }
    
    // Animate step transition
    animateStep();
}

function previousStep(step) {
    // Hide current step
    document.getElementById(`step-${currentStep}`).classList.add('hidden');
    
    // Show previous step
    currentStep = step;
    document.getElementById(`step-${currentStep}`).classList.remove('hidden');
    
    // Update step indicators
    updateStepIndicators();
    
    // Animate step transition
    animateStep();
}

function animateStep() {
    anime({
        targets: `#step-${currentStep}`,
        opacity: [0, 1],
        translateX: [50, 0],
        duration: 400,
        easing: 'easeOutQuart'
    });
}

function updateAppointmentSummary() {
    // Patient information
    document.getElementById('summary-patient-name').textContent = document.getElementById('patient-name').value;
    document.getElementById('summary-patient-phone').textContent = document.getElementById('patient-phone').value;
    document.getElementById('summary-patient-email').textContent = document.getElementById('patient-email').value;
    
    // Appointment details
    document.getElementById('summary-doctor').textContent = selectedDoctor.name;
    document.getElementById('summary-date').textContent = selectedDate.toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    document.getElementById('summary-time').textContent = selectedTime;
}

function confirmAppointment() {
    const appointment = {
        id: Date.now(),
        patient: {
            name: document.getElementById('patient-name').value,
            birthdate: document.getElementById('patient-birthdate').value,
            phone: document.getElementById('patient-phone').value,
            email: document.getElementById('patient-email').value,
            idType: document.getElementById('patient-id-type').value,
            idNumber: document.getElementById('patient-id-number').value,
            address: document.getElementById('patient-address').value,
            allergies: document.getElementById('patient-allergies').value
        },
        doctor: selectedDoctor,
        date: selectedDate,
        time: selectedTime,
        reason: document.getElementById('appointment-reason').value,
        status: 'confirmed',
        createdAt: new Date()
    };
    
    // Add to appointments array
    appointments.push(appointment);
    
    // Save to localStorage
    localStorage.setItem('appointments', JSON.stringify(appointments));
    
    // Show success message
    showSuccessMessage();
    
    // Reset form
    resetForm();
    
    // Reload appointments
    loadAppointments();
}

function showSuccessMessage() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-md mx-4">
            <div class="text-center">
                <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg class="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h3 class="text-xl font-semibold text-gray-900 mb-2">¡Cita Agendada!</h3>
                <p class="text-gray-600 mb-6">Tu cita médica ha sido confirmada exitosamente. Recibirás un recordatorio por email.</p>
                <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                        class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    Aceptar
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (modal.parentElement) {
            modal.remove();
        }
    }, 5000);
}

function resetForm() {
    // Reset to step 1
    document.getElementById(`step-${currentStep}`).classList.add('hidden');
    currentStep = 1;
    document.getElementById(`step-${currentStep}`).classList.remove('hidden');
    
    // Reset form fields
    document.getElementById('personal-form').reset();
    
    // Reset selections
    selectedDoctor = null;
    selectedDate = null;
    selectedTime = null;
    
    // Reset UI
    document.querySelectorAll('.doctor-card').forEach(card => {
        card.classList.remove('bg-blue-100', 'border-blue-500');
    });
    
    document.getElementById('continue-step-2').disabled = true;
    document.getElementById('continue-step-3').disabled = true;
    
    updateStepIndicators();
}

function loadAppointments() {
    const now = new Date();
    const upcomingAppointments = appointments.filter(apt => new Date(apt.date) >= now);
    const pastAppointments = appointments.filter(apt => new Date(apt.date) < now);
    
    displayAppointments('upcoming-appointments', upcomingAppointments, 'No tienes citas próximas.');
    displayAppointments('past-appointments', pastAppointments, 'No tienes citas anteriores.');
}

function displayAppointments(containerId, appointments, emptyMessage) {
    const container = document.getElementById(containerId);
    
    if (appointments.length === 0) {
        container.innerHTML = `
            <div class="text-center py-8">
                <p class="text-gray-500">${emptyMessage}</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = appointments.map(appointment => `
        <div class="appointment-card">
            <div class="flex justify-between items-start mb-3">
                <h3 class="text-lg font-semibold text-gray-900">${appointment.doctor.name}</h3>
                <span class="px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(appointment.status)}">
                    ${getStatusText(appointment.status)}
                </span>
            </div>
            
            <div class="flex items-center text-gray-600 mb-2">
                <svg class="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                ${appointment.doctor.specialty}
            </div>
            
            <div class="flex items-center text-gray-600 mb-2">
                <svg class="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                ${new Date(appointment.date).toLocaleDateString('es-ES')} a las ${appointment.time}
            </div>
            
            ${appointment.reason ? `
                <div class="text-sm text-gray-600 mb-3">
                    <span class="font-medium">Motivo:</span> ${appointment.reason}
                </div>
            ` : ''}
            
            <div class="flex justify-between items-center">
                <span class="text-sm text-gray-500">
                    Agendada el ${new Date(appointment.createdAt).toLocaleDateString('es-ES')}
                </span>
                <div class="flex space-x-2">
                    <button onclick="rescheduleAppointment(${appointment.id})" 
                            class="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        Reprogramar
                    </button>
                    <button onclick="cancelAppointment(${appointment.id})" 
                            class="text-red-600 hover:text-red-800 text-sm font-medium">
                        Cancelar
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function getStatusColor(status) {
    switch (status) {
        case 'confirmed':
            return 'bg-green-100 text-green-800';
        case 'pending':
            return 'bg-yellow-100 text-yellow-800';
        case 'cancelled':
            return 'bg-red-100 text-red-800';
        case 'completed':
            return 'bg-blue-100 text-blue-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
}

function getStatusText(status) {
    switch (status) {
        case 'confirmed':
            return 'Confirmada';
        case 'pending':
            return 'Pendiente';
        case 'cancelled':
            return 'Cancelada';
        case 'completed':
            return 'Completada';
        default:
            return status;
    }
}

function rescheduleAppointment(appointmentId) {
    alert('Función de reprogramación disponible próximamente. Por favor, cancela esta cita y agenda una nueva.');
}

function cancelAppointment(appointmentId) {
    if (confirm('¿Estás seguro de que deseas cancelar esta cita?')) {
        // Find and update appointment status
        const appointmentIndex = appointments.findIndex(apt => apt.id === appointmentId);
        if (appointmentIndex !== -1) {
            appointments[appointmentIndex].status = 'cancelled';
            localStorage.setItem('appointments', JSON.stringify(appointments));
            loadAppointments();
        }
    }
}

function initializeMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuButton.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
    });
}