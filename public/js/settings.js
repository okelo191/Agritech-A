// State management
let currentSettingsSection = 'account';

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadUserData();
    loadSettings();
    checkUrlParams();
});

// Load user data from localStorage
function loadUserData() {
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    
    // Update profile display
    document.getElementById('displayName').textContent = userData.fullName || 'John Farmer';
    document.getElementById('displayEmail').textContent = userData.email || 'john.farmer@example.com';
    document.getElementById('displayPhone').textContent = userData.phone || '+254 712 345 678';
    
    // Update form fields
    if (userData.fullName) document.getElementById('fullName').value = userData.fullName;
    if (userData.email) document.getElementById('email').value = userData.email;
    if (userData.phone) document.getElementById('phone').value = userData.phone;
    if (userData.location) document.getElementById('location').value = userData.location;
    if (userData.address) document.getElementById('address').value = userData.address;
}

// Load settings from localStorage
function loadSettings() {
    // Load language preference
    const language = localStorage.getItem('preferredLanguage') || 'en';
    document.getElementById('appLanguage').value = language;
    
    // Load notification settings
    const notifications = JSON.parse(localStorage.getItem('notificationSettings') || '{}');
    if (notifications.waterReminders) document.getElementById('waterReminders').checked = notifications.waterReminders;
    if (notifications.fertilizerReminders) document.getElementById('fertilizerReminders').checked = notifications.fertilizerReminders;
    if (notifications.pestAlerts) document.getElementById('pestAlerts').checked = notifications.pestAlerts;
    if (notifications.priceAlerts) document.getElementById('priceAlerts').checked = notifications.priceAlerts;
}

// Check URL parameters
function checkUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const section = urlParams.get('section');
    if (section) {
        showSettingsSection(section);
    }
}

// Show settings section
function showSettingsSection(section) {
    currentSettingsSection = section;
    
    // Update navigation buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`nav${section.charAt(0).toUpperCase() + section.slice(1)}`).classList.add('active');
    
    // Update content panels
    document.querySelectorAll('.settings-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    document.getElementById(`${section}Settings`).classList.add('active');
}

// Save account settings
function saveAccountSettings(event) {
    event.preventDefault();
    
    const userData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        location: document.getElementById('location').value,
        address: document.getElementById('address').value
    };
    
    localStorage.setItem('userData', JSON.stringify(userData));
    
    // Update profile display
    document.getElementById('displayName').textContent = userData.fullName;
    document.getElementById('displayEmail').textContent = userData.email;
    document.getElementById('displayPhone').textContent = userData.phone;
    
    showNotification('Account settings saved successfully!');
}

// Save farm details
function saveFarmDetails(event) {
    event.preventDefault();
    
    const farmData = {
        farmName: document.getElementById('farmName').value,
        farmSize: document.getElementById('farmSize').value,
        soilType: document.getElementById('soilType').value,
        waterSource: document.getElementById('waterSource').value,
        crops: getSelectedCrops(),
        equipment: getSelectedEquipment()
    };
    
    localStorage.setItem('farmData', JSON.stringify(farmData));
    showNotification('Farm details saved successfully!');
}

// Get selected crops
function getSelectedCrops() {
    const crops = [];
    document.querySelectorAll('.crop-tag').forEach(tag => {
        crops.push(tag.textContent.slice(0, -1)); // Remove the × symbol
    });
    return crops;
}

// Get selected equipment
function getSelectedEquipment() {
    const equipment = [];
    document.querySelectorAll('.checkbox-group input:checked').forEach(cb => {
        equipment.push(cb.value);
    });
    return equipment;
}

// Add crop
function addCrop() {
    const input = document.getElementById('newCrop');
    const crop = input.value.trim();
    
    if (crop) {
        const tags = document.getElementById('cropTags');
        const tag = document.createElement('span');
        tag.className = 'crop-tag';
        tag.innerHTML = `${crop} <span class="remove" onclick="removeCrop('${crop}')">×</span>`;
        tags.appendChild(tag);
        input.value = '';
    }
}

// Remove crop
function removeCrop(crop) {
    const tags = document.getElementById('cropTags');
    const tag = Array.from(tags.children).find(t => t.textContent.includes(crop));
    if (tag) {
        tag.remove();
    }
}

// Save notification settings
function saveNotificationSettings(event) {
    event.preventDefault();
    
    const notificationSettings = {
        waterReminders: document.getElementById('waterReminders').checked,
        fertilizerReminders: document.getElementById('fertilizerReminders').checked,
        pestAlerts: document.getElementById('pestAlerts').checked,
        harvestReminders: document.getElementById('harvestReminders').checked,
        weatherWarnings: document.getElementById('weatherWarnings').checked,
        dailyForecast: document.getElementById('dailyForecast').checked,
        rainfallAlerts: document.getElementById('rainfallAlerts').checked,
        priceAlerts: document.getElementById('priceAlerts').checked,
        newProducts: document.getElementById('newProducts').checked,
        dealAlerts: document.getElementById('dealAlerts').checked,
        pushNotifications: document.getElementById('pushNotifications').checked,
        emailNotifications: document.getElementById('emailNotifications').checked,
        smsNotifications: document.getElementById('smsNotifications').checked
    };
    
    localStorage.setItem('notificationSettings', JSON.stringify(notificationSettings));
    showNotification('Notification preferences saved!');
}

// Save language settings
function saveLanguageSettings(event) {
    event.preventDefault();
    
    const language = document.getElementById('appLanguage').value;
    const voiceLanguage = document.getElementById('voiceLanguage').value;
    const region = document.getElementById('region').value;
    const currency = document.getElementById('currency').value;
    
    localStorage.setItem('preferredLanguage', language);
    localStorage.setItem('voiceLanguage', voiceLanguage);
    localStorage.setItem('region', region);
    localStorage.setItem('currency', currency);
    
    showNotification('Language settings saved!');
}

// Save privacy settings
function savePrivacySettings(event) {
    event.preventDefault();
    
    const privacySettings = {
        dataSharing: document.querySelector('input[name="dataSharing"]:checked').value,
        twoFactor: document.getElementById('enable2FA').checked
    };
    
    localStorage.setItem('privacySettings', JSON.stringify(privacySettings));
    showNotification('Privacy settings saved!');
}

// Change password
function changePassword() {
    document.getElementById('passwordModal').classList.add('show');
    document.getElementById('overlay').classList.add('show');
}

// Update password
function updatePassword(event) {
    event.preventDefault();
    
    const current = document.getElementById('currentPassword').value;
    const newPass = document.getElementById('newPassword').value;
    const confirm = document.getElementById('confirmPassword').value;
    
    // Simple validation
    if (newPass !== confirm) {
        alert('New passwords do not match!');
        return;
    }
    
    if (newPass.length < 8) {
        alert('Password must be at least 8 characters long!');
        return;
    }
    
    // In production, this would make an API call
    showNotification('Password updated successfully!');
    closePasswordModal();
}

// Close password modal
function closePasswordModal() {
    document.getElementById('passwordModal').classList.remove('show');
    document.getElementById('overlay').classList.remove('show');
    document.getElementById('passwordForm').reset();
}

// Add payment method
function addPaymentMethod() {
    document.getElementById('paymentModal').classList.add('show');
    document.getElementById('overlay').classList.add('show');
}

// Close payment modal
function closePaymentModal() {
    document.getElementById('paymentModal').classList.remove('show');
    document.getElementById('overlay').classList.remove('show');
}

// Select payment method
function selectPaymentMethod(method) {
    closePaymentModal();
    
    if (method === 'mpesa') {
        const phone = prompt('Enter your M-PESA phone number:');
        if (phone) {
            showNotification('M-PESA payment method added!');
        }
    } else {
        showNotification(`${method} payment method coming soon!`);
    }
}

// Edit card
function editCard(cardId) {
    alert(`Edit card ${cardId} functionality coming soon!`);
}

// Delete account
function deleteAccount() {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
        localStorage.clear();
        window.location.href = '/';
    }
}

// Download data
function downloadData() {
    const userData = {
        profile: JSON.parse(localStorage.getItem('userData') || '{}'),
        farm: JSON.parse(localStorage.getItem('farmData') || '{}'),
        settings: {
            notifications: JSON.parse(localStorage.getItem('notificationSettings') || '{}'),
            privacy: JSON.parse(localStorage.getItem('privacySettings') || '{}'),
            language: localStorage.getItem('preferredLanguage') || 'en'
        },
        activity: {
            diagnoses: JSON.parse(localStorage.getItem('recentDiagnoses') || '[]'),
            scans: JSON.parse(localStorage.getItem('scanHistory') || '[]')
        }
    };
    
    const dataStr = JSON.stringify(userData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'agri-assistant-data.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    showNotification('Your data has been downloaded!');
}

// Change photo
function changePhoto() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.onchange = function(e) {
        const file = e.target.files[0];
        const reader = new FileReader();
        
        reader.onload = function(e) {
            document.getElementById('profileImage').src = e.target.result;
            localStorage.setItem('profileImage', e.target.result);
            showNotification('Profile photo updated!');
        };
        
        reader.readAsDataURL(file);
    };
    
    input.click();
}

// Show terms
function showTerms() {
    alert('Terms of Service - In production, this would show the full terms document.');
}

// Show privacy policy
function showPrivacy() {
    alert('Privacy Policy - In production, this would show the full privacy policy document.');
}

// Show help
function showHelp() {
    alert('Help & Support - Contact us at support@agri-assistant.com');
}

// View all transactions
function viewAllTransactions() {
    alert('Full transaction history coming soon!');
}

// View all logins
function viewAllLogins() {
    alert('Login history feature coming soon!');
}

// Check password requirements
document.getElementById('newPassword')?.addEventListener('input', function(e) {
    const password = e.target.value;
    
    document.getElementById('req-length').classList.toggle('valid', password.length >= 8);
    document.getElementById('req-uppercase').classList.toggle('valid', /[A-Z]/.test(password));
    document.getElementById('req-number').classList.toggle('valid', /\d/.test(password));
    document.getElementById('req-special').classList.toggle('valid', /[!@#$%^&*]/.test(password));
});

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #4CAF50;
        color: white;
        padding: 12px 24px;
        border-radius: 30px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: slideUp 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Navigation functions
function goBack() {
    window.history.back();
}

function toggleMenu() {
    document.getElementById('menuDropdown').classList.toggle('show');
}

// Close menu when clicking outside
document.addEventListener('click', function(event) {
    const menu = document.getElementById('menuDropdown');
    const menuBtn = document.querySelector('.menu-btn');
    
    if (menu && menu.classList.contains('show') && 
        !menu.contains(event.target) && 
        !menuBtn.contains(event.target)) {
        menu.classList.remove('show');
    }
});

// Close modals when clicking overlay
document.getElementById('overlay')?.addEventListener('click', function() {
    closePasswordModal();
    closePaymentModal();
    closeAllModals();
});

function closeAllModals() {
    document.getElementById('passwordModal')?.classList.remove('show');
    document.getElementById('paymentModal')?.classList.remove('show');
    document.getElementById('menuDropdown')?.classList.remove('show');
    document.getElementById('overlay')?.classList.remove('show');
}

// Add notification animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translate(-50%, 20px);
        }
        to {
            opacity: 1;
            transform: translate(-50%, 0);
        }
    }
    
    .notification {
        box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
    }
`;
document.head.appendChild(style);