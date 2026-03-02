// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    updateDate();
    initializeCharts();
    loadFarmData();
    checkForNewPlan();
});

// Update current date
function updateDate() {
    const dateElement = document.getElementById('currentDate');
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateElement.textContent = new Date().toLocaleDateString('en-US', options);
}

// Initialize charts
function initializeCharts() {
    // Growth Progress Chart
    const growthCtx = document.getElementById('growthChart').getContext('2d');
    new Chart(growthCtx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
            datasets: [{
                label: 'Expected Growth',
                data: [10, 25, 45, 60, 80, 95],
                borderColor: '#4CAF50',
                backgroundColor: 'rgba(76, 175, 80, 0.1)',
                tension: 0.4
            }, {
                label: 'Actual Growth',
                data: [10, 23, 42, 55, 70, 85],
                borderColor: '#2196F3',
                backgroundColor: 'rgba(33, 150, 243, 0.1)',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });

    // Weather Forecast Chart
    const weatherCtx = document.getElementById('weatherChart').getContext('2d');
    new Chart(weatherCtx, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Rainfall (mm)',
                data: [5, 10, 15, 8, 2, 0, 0],
                backgroundColor: '#2196F3',
                yAxisID: 'y'
            }, {
                label: 'Temperature (°C)',
                data: [26, 27, 25, 24, 26, 28, 29],
                type: 'line',
                borderColor: '#ff9800',
                backgroundColor: 'rgba(255, 152, 0, 0.1)',
                yAxisID: 'y1'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Rainfall (mm)'
                    }
                },
                y1: {
                    position: 'right',
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Temperature (°C)'
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
}

// Load farm data from localStorage (simulated)
function loadFarmData() {
    const savedPlan = localStorage.getItem('activeCropPlan');
    if (savedPlan) {
        const plan = JSON.parse(savedPlan);
        updateDashboardWithPlan(plan);
    }
}

// Update dashboard with crop plan
function updateDashboardWithPlan(plan) {
    document.querySelector('.active-crop-section h2').textContent = `My ${plan.crop} Plan`;
    // Update other elements based on plan
}

// Navigation
function navigateTo(section) {
    switch(section) {
        case 'crop-plan':
            startNewPlan();
            break;
        case 'diagnosis':
            window.location.href = '/crop-diagnosis';
            break;
        case 'marketplace':
            window.location.href = '/marketplace';
            break;
        case 'history':
            window.location.href = '/chat-history';
            break;
        case 'settings':
            window.location.href = '/settings';
            break;
        default:
            console.log('Navigating to:', section);
    }
}

// New Crop Plan Modal
function startNewPlan() {
    document.getElementById('newPlanModal').classList.add('show');
}

function closeModal() {
    document.getElementById('newPlanModal').classList.remove('show');
}

// Create crop plan
function createCropPlan(event) {
    event.preventDefault();
    
    const plan = {
        crop: document.getElementById('cropType').value,
        location: document.getElementById('location').value,
        farmSize: document.getElementById('farmSize').value,
        season: document.getElementById('season').value,
        soilType: document.getElementById('soilType').value,
        startDate: new Date().toISOString(),
        progress: 0
    };
    
    // Save to localStorage
    localStorage.setItem('activeCropPlan', JSON.stringify(plan));
    
    // Close modal
    closeModal();
    
    // Show success message
    alert('Crop plan created successfully! The AI will now generate your personalized farming schedule.');
    
    // Update dashboard with new plan
    updateDashboardWithPlan(plan);
}

// Mark task as complete
function markComplete(task) {
    const card = event.target.closest('.action-card');
    card.style.opacity = '0.5';
    event.target.textContent = 'Completed';
    event.target.disabled = true;
    
    // Update progress
    updateProgress();
}

// Update progress
function updateProgress() {
    const completedTasks = document.querySelectorAll('.action-btn:disabled').length;
    const totalTasks = document.querySelectorAll('.action-card').length;
    const progress = (completedTasks / totalTasks) * 100;
    
    const progressBar = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');
    
    progressBar.style.width = progress + '%';
    progressText.textContent = Math.round(progress) + '% Complete';
}

// Start diagnosis
function startDiagnosis() {
    window.location.href = '/crop-diagnosis?crop=tomato&issue=aphids';
}

// Set reminder
function setReminder(task) {
    alert(`Reminder set for ${task}! You'll be notified when it's time.`);
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('user');
        window.location.href = '/';
    }
}

// Check for new plan URL parameter
function checkForNewPlan() {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('new') === 'true') {
        startNewPlan();
    }
}

// Simulate weather update
setInterval(() => {
    const weatherTemp = document.getElementById('weatherTemp');
    const temp = Math.floor(Math.random() * 5) + 25; // Random temp between 25-30
    weatherTemp.textContent = temp + '°C';
}, 30000); // Update every 30 seconds

// Check for notifications
setInterval(() => {
    const badge = document.querySelector('.badge');
    const currentCount = parseInt(badge.textContent);
    
    // Simulate new notification
    if (Math.random() > 0.7) {
        badge.textContent = currentCount + 1;
        
        // Show notification popup (simple alert for demo)
        if (Notification.permission === 'granted') {
            new Notification('Agri-Assistant Reminder', {
                body: 'Time to check your tomato plants!',
                icon: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=80&q=80'
            });
        }
    }
}, 60000); // Check every minute

// Request notification permission
if (Notification.permission !== 'granted' && Notification.permission !== 'denied') {
    Notification.requestPermission();
}

// Click outside modal to close
window.addEventListener('click', function(event) {
    const modal = document.getElementById('newPlanModal');
    if (event.target === modal) {
        closeModal();
    }
});