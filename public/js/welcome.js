// Get preferred language from storage
const preferredLanguage = localStorage.getItem('preferredLanguage') || 'en';
updateLanguageDisplay(preferredLanguage);

function startTyping() {
    window.location.href = '/conversation?mode=text';
}

function startVoice() {
    // Show voice wave animation
    const voiceWave = document.getElementById('voiceWave');
    voiceWave.style.opacity = '1';
    
    // Check if browser supports speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        
        // Set language based on user's preference
        recognition.lang = getSpeechLanguage(preferredLanguage);
        recognition.continuous = false;
        recognition.interimResults = false;
        
        recognition.start();
        
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            // Store the voice input and redirect to conversation
            localStorage.setItem('voiceInput', transcript);
            window.location.href = '/conversation?mode=voice&input=' + encodeURIComponent(transcript);
        };
        
        recognition.onerror = (event) => {
            alert('Voice recognition error. Please try typing instead.');
            voiceWave.style.opacity = '0.5';
        };
        
        recognition.onend = () => {
            voiceWave.style.opacity = '0.5';
        };
    } else {
        alert('Your browser does not support voice recognition. Please use the typing option.');
    }
}

function changeLanguage() {
    // You can implement a language selector modal here
    const languages = {
        'en': 'English',
        'sw': 'Kiswahili',
        'yo': 'Yorùbá',
        'ha': 'Hausa',
        'am': 'አማርኛ',
        'zu': 'isiZulu',
        'rw': 'Kinyarwanda'
    };
    
    const newLang = prompt('Enter language code (en, sw, yo, ha, am, zu, rw):', preferredLanguage);
    if (newLang && languages[newLang]) {
        localStorage.setItem('preferredLanguage', newLang);
        updateLanguageDisplay(newLang);
    }
}

function updateLanguageDisplay(langCode) {
    const languages = {
        'en': 'English',
        'sw': 'Kiswahili',
        'yo': 'Yorùbá',
        'ha': 'Hausa',
        'am': 'አማርኛ',
        'zu': 'isiZulu',
        'rw': 'Kinyarwanda'
    };
    document.getElementById('currentLanguage').textContent = languages[langCode] || 'English';
}

function getSpeechLanguage(langCode) {
    // Map language codes to speech recognition codes
    const speechLangs = {
        'en': 'en-US',
        'sw': 'sw-TZ',
        'yo': 'yo-NG',
        'ha': 'ha-NG',
        'zu': 'zu-ZA',
        'rw': 'rw-RW'
    };
    return speechLangs[langCode] || 'en-US';
}

// Check if we have a voice input from previous session
const savedVoiceInput = localStorage.getItem('voiceInput');
if (savedVoiceInput) {
    // Clear it after use
    localStorage.removeItem('voiceInput');
}