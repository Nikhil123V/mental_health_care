// Clinical Management System JavaScript

// Global variables
let patients = [];
let appointments = [];
let medicalRecords = [];
let currentDate = new Date();

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadSampleData();
    setupEventListeners();
    updateCalendar();
    loadPatients();
    loadAppointments();
    loadMedicalRecords();
});

// Initialize application
function initializeApp() {
    // Set current date
    currentDate = new Date();
    
    // Show dashboard by default
    showSection('dashboard');
    
    // Initialize navigation
    setupNavigation();
}

// Setup navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('href').substring(1);
            showSection(sectionId);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Show specific section
function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

// Setup event listeners
function setupEventListeners() {
    // Patient search
    const patientSearch = document.getElementById('patientSearch');
    if (patientSearch) {
        patientSearch.addEventListener('input', filterPatients);
    }
    
    // Record search
    const recordSearch = document.getElementById('recordSearch');
    if (recordSearch) {
        recordSearch.addEventListener('input', filterMedicalRecords);
    }
    
    // Patient form submission
    const patientForm = document.getElementById('patientForm');
    if (patientForm) {
        patientForm.addEventListener('submit', handlePatientSubmit);
    }
}

// Load sample data
function loadSampleData() {
    // Sample patients
    patients = [
        {
            id: 1,
            firstName: 'John',
            lastName: 'Doe',
            email: 'john.doe@email.com',
            phone: '+1-555-0123',
            dob: '1985-03-15',
            gender: 'male',
            address: '123 Main St, New York, NY 10001',
            medicalHistory: 'No known allergies. Previous surgery: Appendectomy (2010)',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
        },
        {
            id: 2,
            firstName: 'Sarah',
            lastName: 'Wilson',
            email: 'sarah.wilson@email.com',
            phone: '+1-555-0124',
            dob: '1990-07-22',
            gender: 'female',
            address: '456 Oak Ave, Los Angeles, CA 90210',
            medicalHistory: 'Allergic to penicillin. Diabetes type 2 (2018)',
            avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face'
        },
        {
            id: 3,
            firstName: 'Michael',
            lastName: 'Brown',
            email: 'michael.brown@email.com',
            phone: '+1-555-0125',
            dob: '1978-11-08',
            gender: 'male',
            address: '789 Pine St, Chicago, IL 60601',
            medicalHistory: 'Hypertension. Previous heart attack (2015)',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
        },
        {
            id: 4,
            firstName: 'Emily',
            lastName: 'Davis',
            email: 'emily.davis@email.com',
            phone: '+1-555-0126',
            dob: '1992-04-12',
            gender: 'female',
            address: '321 Elm St, Houston, TX 77001',
            medicalHistory: 'Asthma. No known allergies',
            avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
        }
    ];
    
    // Sample appointments
    appointments = [
        {
            id: 1,
            patientId: 1,
            patientName: 'John Doe',
            date: new Date(2024, 11, 15),
            time: '09:00',
            type: 'Consultation',
            status: 'scheduled'
        },
        {
            id: 2,
            patientId: 2,
            patientName: 'Sarah Wilson',
            date: new Date(2024, 11, 15),
            time: '10:30',
            type: 'Follow-up',
            status: 'completed'
        },
        {
            id: 3,
            patientId: 3,
            patientName: 'Michael Brown',
            date: new Date(2024, 11, 15),
            time: '14:00',
            type: 'Check-up',
            status: 'scheduled'
        },
        {
            id: 4,
            patientId: 4,
            patientName: 'Emily Davis',
            date: new Date(2024, 11, 16),
            time: '11:00',
            type: 'Consultation',
            status: 'scheduled'
        }
    ];
    
    // Sample medical records
    medicalRecords = [
        {
            id: 1,
            patientId: 1,
            patientName: 'John Doe',
            date: new Date(2024, 11, 10),
            title: 'Annual Physical Examination',
            description: 'Complete physical examination. Blood pressure: 120/80. Heart rate: 72 bpm. All vital signs normal. Recommended regular exercise and balanced diet.',
            type: 'Examination'
        },
        {
            id: 2,
            patientId: 2,
            patientName: 'Sarah Wilson',
            date: new Date(2024, 11, 12),
            title: 'Diabetes Management',
            description: 'Blood glucose levels checked. HbA1c: 6.8%. Adjusted medication dosage. Patient advised on dietary modifications and regular monitoring.',
            type: 'Treatment'
        },
        {
            id: 3,
            patientId: 3,
            patientName: 'Michael Brown',
            date: new Date(2024, 11, 8),
            title: 'Cardiac Follow-up',
            description: 'Post-heart attack follow-up. EKG normal. Cholesterol levels improved. Patient responding well to medication. Next appointment in 3 months.',
            type: 'Follow-up'
        }
    ];
}

// Load patients
function loadPatients() {
    const patientsGrid = document.getElementById('patientsGrid');
    if (!patientsGrid) return;
    
    patientsGrid.innerHTML = '';
    
    patients.forEach(patient => {
        const patientCard = createPatientCard(patient);
        patientsGrid.appendChild(patientCard);
    });
}

// Create patient card
function createPatientCard(patient) {
    const card = document.createElement('div');
    card.className = 'patient-card';
    
    const age = calculateAge(patient.dob);
    
    card.innerHTML = `
        <div class="patient-header">
            <img src="${patient.avatar}" alt="${patient.firstName} ${patient.lastName}" class="patient-avatar">
            <div class="patient-info">
                <h3>${patient.firstName} ${patient.lastName}</h3>
                <p>${patient.gender.charAt(0).toUpperCase() + patient.gender.slice(1)}, ${age} years</p>
            </div>
        </div>
        <div class="patient-details">
            <p><i class="fas fa-envelope"></i> ${patient.email}</p>
            <p><i class="fas fa-phone"></i> ${patient.phone}</p>
            <p><i class="fas fa-map-marker-alt"></i> ${patient.address}</p>
        </div>
        <div class="patient-actions">
            <button class="btn-view" onclick="viewPatient(${patient.id})">
                <i class="fas fa-eye"></i> View
            </button>
            <button class="btn-edit" onclick="editPatient(${patient.id})">
                <i class="fas fa-edit"></i> Edit
            </button>
            <button class="btn-delete" onclick="deletePatient(${patient.id})">
                <i class="fas fa-trash"></i> Delete
            </button>
        </div>
    `;
    
    return card;
}

// Calculate age
function calculateAge(dob) {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    return age;
}

// Filter patients
function filterPatients() {
    const searchTerm = document.getElementById('patientSearch').value.toLowerCase();
    const patientCards = document.querySelectorAll('.patient-card');
    
    patientCards.forEach(card => {
        const patientName = card.querySelector('h3').textContent.toLowerCase();
        const patientEmail = card.querySelector('.patient-details p').textContent.toLowerCase();
        
        if (patientName.includes(searchTerm) || patientEmail.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Open patient modal
function openPatientModal() {
    const modal = document.getElementById('patientModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close patient modal
function closePatientModal() {
    const modal = document.getElementById('patientModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Reset form
    document.getElementById('patientForm').reset();
}

// Handle patient form submission
function handlePatientSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const newPatient = {
        id: patients.length + 1,
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        dob: formData.get('dob'),
        gender: formData.get('gender'),
        address: formData.get('address'),
        medicalHistory: formData.get('medicalHistory'),
        avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.random() * 1000000000}?w=100&h=100&fit=crop&crop=face`
    };
    
    patients.push(newPatient);
    loadPatients();
    closePatientModal();
    
    // Show success message
    showNotification('Patient added successfully!', 'success');
}

// View patient
function viewPatient(patientId) {
    const patient = patients.find(p => p.id === patientId);
    if (patient) {
        alert(`Patient Details:\n\nName: ${patient.firstName} ${patient.lastName}\nEmail: ${patient.email}\nPhone: ${patient.phone}\nDOB: ${patient.dob}\nGender: ${patient.gender}\nAddress: ${patient.address}\nMedical History: ${patient.medicalHistory}`);
    }
}

// Edit patient
function editPatient(patientId) {
    const patient = patients.find(p => p.id === patientId);
    if (patient) {
        // Pre-fill form with patient data
        document.getElementById('firstName').value = patient.firstName;
        document.getElementById('lastName').value = patient.lastName;
        document.getElementById('email').value = patient.email;
        document.getElementById('phone').value = patient.phone;
        document.getElementById('dob').value = patient.dob;
        document.getElementById('gender').value = patient.gender;
        document.getElementById('address').value = patient.address;
        document.getElementById('medicalHistory').value = patient.medicalHistory;
        
        openPatientModal();
    }
}

// Delete patient
function deletePatient(patientId) {
    if (confirm('Are you sure you want to delete this patient?')) {
        patients = patients.filter(p => p.id !== patientId);
        loadPatients();
        showNotification('Patient deleted successfully!', 'success');
    }
}

// Load appointments
function loadAppointments() {
    const appointmentItems = document.getElementById('appointmentItems');
    if (!appointmentItems) return;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayAppointments = appointments.filter(apt => {
        const aptDate = new Date(apt.date);
        aptDate.setHours(0, 0, 0, 0);
        return aptDate.getTime() === today.getTime();
    });
    
    appointmentItems.innerHTML = '';
    
    todayAppointments.forEach(appointment => {
        const appointmentItem = document.createElement('div');
        appointmentItem.className = 'appointment-item';
        
        appointmentItem.innerHTML = `
            <div class="appointment-time">${appointment.time}</div>
            <div class="appointment-details">
                <h4>${appointment.patientName}</h4>
                <p>${appointment.type}</p>
            </div>
        `;
        
        appointmentItems.appendChild(appointmentItem);
    });
}

// Update calendar
function updateCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    if (!calendarGrid) return;
    
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    // Update month display
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    document.getElementById('currentMonth').textContent = `${monthNames[month]} ${year}`;
    
    // Clear calendar
    calendarGrid.innerHTML = '';
    
    // Add day headers
    const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayHeaders.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-day-header';
        dayHeader.textContent = day;
        dayHeader.style.fontWeight = '600';
        dayHeader.style.color = '#6b7280';
        calendarGrid.appendChild(dayHeader);
    });
    
    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    // Add empty cells for days before month starts
    for (let i = 0; i < startingDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day';
        calendarGrid.appendChild(emptyDay);
    }
    
    // Add days of month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        
        // Check if today
        const today = new Date();
        if (year === today.getFullYear() && month === today.getMonth() && day === today.getDate()) {
            dayElement.classList.add('today');
        }
        
        // Check if has appointment
        const dayDate = new Date(year, month, day);
        const hasAppointment = appointments.some(apt => {
            const aptDate = new Date(apt.date);
            return aptDate.getFullYear() === year && 
                   aptDate.getMonth() === month && 
                   aptDate.getDate() === day;
        });
        
        if (hasAppointment) {
            dayElement.classList.add('has-appointment');
        }
        
        calendarGrid.appendChild(dayElement);
    }
}

// Previous month
function previousMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    updateCalendar();
}

// Next month
function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    updateCalendar();
}

// Load medical records
function loadMedicalRecords() {
    const patientList = document.getElementById('patientList');
    const medicalRecordsContainer = document.getElementById('medicalRecords');
    
    if (!patientList || !medicalRecordsContainer) return;
    
    // Load patient list
    patientList.innerHTML = '';
    patients.forEach(patient => {
        const patientItem = document.createElement('div');
        patientItem.className = 'patient-item';
        patientItem.innerHTML = `
            <h4>${patient.firstName} ${patient.lastName}</h4>
            <p>ID: ${patient.id}</p>
        `;
        patientItem.addEventListener('click', () => loadPatientRecords(patient.id));
        patientList.appendChild(patientItem);
    });
    
    // Load medical records for first patient
    if (patients.length > 0) {
        loadPatientRecords(patients[0].id);
    }
}

// Load patient records
function loadPatientRecords(patientId) {
    const medicalRecordsContainer = document.getElementById('medicalRecords');
    const patient = patients.find(p => p.id === patientId);
    
    if (!medicalRecordsContainer || !patient) return;
    
    // Update active patient
    document.querySelectorAll('.patient-item').forEach(item => {
        item.classList.remove('active');
    });
    event.target.closest('.patient-item').classList.add('active');
    
    // Filter records for this patient
    const patientRecords = medicalRecords.filter(record => record.patientId === patientId);
    
    medicalRecordsContainer.innerHTML = '';
    
    if (patientRecords.length === 0) {
        medicalRecordsContainer.innerHTML = '<p>No medical records found for this patient.</p>';
        return;
    }
    
    patientRecords.forEach(record => {
        const recordElement = document.createElement('div');
        recordElement.className = 'medical-record';
        
        const recordDate = new Date(record.date);
        const formattedDate = recordDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        recordElement.innerHTML = `
            <div class="record-date">${formattedDate}</div>
            <div class="record-title">${record.title}</div>
            <div class="record-description">${record.description}</div>
        `;
        
        medicalRecordsContainer.appendChild(recordElement);
    });
}

// Filter medical records
function filterMedicalRecords() {
    const searchTerm = document.getElementById('recordSearch').value.toLowerCase();
    const patientItems = document.querySelectorAll('.patient-item');
    
    patientItems.forEach(item => {
        const patientName = item.querySelector('h4').textContent.toLowerCase();
        if (patientName.includes(searchTerm)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Add medical record
function addMedicalRecord() {
    const patientId = document.querySelector('.patient-item.active')?.getAttribute('data-patient-id');
    if (!patientId) {
        alert('Please select a patient first.');
        return;
    }
    
    const title = prompt('Enter record title:');
    const description = prompt('Enter record description:');
    
    if (title && description) {
        const newRecord = {
            id: medicalRecords.length + 1,
            patientId: parseInt(patientId),
            patientName: patients.find(p => p.id === parseInt(patientId)).firstName + ' ' + patients.find(p => p.id === parseInt(patientId)).lastName,
            date: new Date(),
            title: title,
            description: description,
            type: 'General'
        };
        
        medicalRecords.push(newRecord);
        loadPatientRecords(parseInt(patientId));
        showNotification('Medical record added successfully!', 'success');
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#4f46e5'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.textContent = message;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.remove();
        style.remove();
    }, 3000);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('patientModal');
    if (event.target === modal) {
        closePatientModal();
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Escape key to close modal
    if (e.key === 'Escape') {
        closePatientModal();
    }
    
    // Ctrl + N to add new patient
    if (e.ctrlKey && e.key === 'n') {
        e.preventDefault();
        openPatientModal();
    }
});
