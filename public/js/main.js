// Handle login form submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const language = document.getElementById('languageSelect').value;
    
    // For now, just simulate login
    if (username && password) {
        // Store user preference
        localStorage.setItem('preferredLanguage', language);
        
        // Redirect to welcome screen (we'll create this next)
        window.location.href = '/welcome';
    } else {
        alert('Please enter username and password');
    }
});

// Check if user is already logged in (for demo purposes)
window.addEventListener('load', function() {
    const preferredLanguage = localStorage.getItem('preferredLanguage');
    if (preferredLanguage) {
        document.getElementById('languageSelect').value = preferredLanguage;
    }
});