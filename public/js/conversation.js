// State management
let isListening = false;
let recognition = null;
let currentLanguage = localStorage.getItem('preferredLanguage') || 'en';

// Language names mapping
const languages = {
    'en': 'English',
    'sw': 'Kiswahili',
    'yo': 'Yorùbá',
    'ha': 'Hausa',
    'am': 'አማርኛ',
    'zu': 'isiZulu',
    'rw': 'Kinyarwanda'
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateLanguageDisplay();
    checkForVoiceInput();
    initializeSpeechRecognition();
    scrollToBottom();
});

// Update language display
function updateLanguageDisplay() {
    document.getElementById('currentLangDisplay').textContent = languages[currentLanguage] || 'English';
}

// Check if we have voice input from welcome screen
function checkForVoiceInput() {
    const urlParams = new URLSearchParams(window.location.search);
    const mode = urlParams.get('mode');
    const voiceInput = urlParams.get('input');
    
    if (mode === 'voice' && voiceInput) {
        addMessage(voiceInput, 'user');
        // Simulate AI response after voice input
        setTimeout(() => {
            processUserInput(voiceInput);
        }, 1000);
    }
}

// Initialize speech recognition
function initializeSpeechRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        
        // Set language based on user preference
        recognition.lang = getSpeechLanguage(currentLanguage);
        recognition.continuous = false;
        recognition.interimResults = true;
        
        recognition.onstart = function() {
            isListening = true;
            document.getElementById('voiceBtn').classList.add('listening');
            document.getElementById('voiceModal').classList.add('show');
            document.getElementById('voiceStatus').textContent = 'Listening... Speak now';
        };
        
        recognition.onresult = function(event) {
            const transcript = Array.from(event.results)
                .map(result => result[0].transcript)
                .join('');
            
            document.getElementById('voiceStatus').textContent = `"${transcript}"`;
            
            // If this is the final result
            if (event.results[0].isFinal) {
                document.getElementById('messageInput').value = transcript;
                stopVoiceInput();
                sendMessage();
            }
        };
        
        recognition.onerror = function(event) {
            console.error('Speech recognition error', event.error);
            document.getElementById('voiceStatus').textContent = 'Error: ' + event.error;
            setTimeout(() => {
                closeVoiceModal();
            }, 2000);
        };
        
        recognition.onend = function() {
            isListening = false;
            document.getElementById('voiceBtn').classList.remove('listening');
        };
    } else {
        console.log('Speech recognition not supported');
        document.getElementById('voiceBtn').style.display = 'none';
    }
}

// Get speech recognition language code
function getSpeechLanguage(langCode) {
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

// Toggle voice input
function toggleVoiceInput() {
    if (!recognition) {
        alert('Voice recognition is not supported in your browser');
        return;
    }
    
    if (isListening) {
        stopVoiceInput();
    } else {
        startVoiceInput();
    }
}

function startVoiceInput() {
    try {
        recognition.start();
    } catch (error) {
        console.error('Failed to start recognition:', error);
    }
}

function stopVoiceInput() {
    if (recognition && isListening) {
        recognition.stop();
    }
    closeVoiceModal();
}

function closeVoiceModal() {
    document.getElementById('voiceModal').classList.remove('show');
    document.getElementById('voiceBtn').classList.remove('listening');
}

// Send message
function sendMessage() {
    const input = document.getElementById('messageInput');
    const message = input.value.trim();
    
    if (message) {
        // Add user message to chat
        addMessage(message, 'user');
        
        // Clear input
        input.value = '';
        
        // Show typing indicator
        showTypingIndicator();
        
        // Process the message and get AI response
        setTimeout(() => {
            removeTypingIndicator();
            processUserInput(message);
        }, 1500);
    }
}

// Add message to chat
function addMessage(text, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <span class="material-icons">${sender === 'user' ? 'person' : 'agriculture'}</span>
        </div>
        <div class="message-content">
            <p>${text}</p>
        </div>
        <div class="message-time">${time}</div>
    `;
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Show typing indicator
function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    const indicator = document.createElement('div');
    indicator.className = 'message ai-message typing-indicator-container';
    indicator.id = 'typingIndicator';
    indicator.innerHTML = `
        <div class="message-avatar">
            <span class="material-icons">agriculture</span>
        </div>
        <div class="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    chatMessages.appendChild(indicator);
    scrollToBottom();
}

// Remove typing indicator
function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
}

// Process user input and generate AI response
function processUserInput(input) {
    input = input.toLowerCase();
    let response = '';
    
    // Simple AI response logic (to be replaced with actual AI)
    if (input.includes('tomato') || input.includes('tomatoes')) {
        response = getTomatoAdvice();
    } else if (input.includes('maize') || input.includes('corn')) {
        response = getMaizeAdvice();
    } else if (input.includes('pest') || input.includes('bugs') || input.includes('disease')) {
        response = getPestAdvice();
    } else if (input.includes('weather') || input.includes('rain')) {
        response = getWeatherAdvice();
    } else if (input.includes('fertilizer') || input.includes('manure')) {
        response = getFertilizerAdvice();
    } else if (input.includes('price') || input.includes('market') || input.includes('sell')) {
        response = getMarketAdvice();
    } else {
        response = `I understand you're asking about "${input}". As your AI farming assistant, I can help you with specific crops like tomatoes, maize, or beans. Could you please be more specific about what you'd like to know?`;
    }
    
    // Add AI response to chat
    addMessage(response, 'ai');
}

// Specific advice functions
function getTomatoAdvice() {
    return `🌱 **Tomato Farming Guide**

Based on your query, here's what you should know:

1. **Planting Time**: Best planted at the start of rainy season or with irrigation
2. **Soil Requirements**: Well-drained loamy soil with pH 6.0-6.8
3. **Spacing**: 60cm between plants, 100cm between rows
4. **Watering**: Regular watering, avoid waterlogging
5. **Common Pests**: 
   - Aphids: Use neem oil spray
   - Tomato hornworm: Handpick or use Bt
6. **Diseases to watch**: 
   - Early blight: Ensure good air circulation
   - Blossom end rot: Maintain consistent watering

Would you like specific advice about pest control, fertilizers, or harvesting?`;
}

function getMaizeAdvice() {
    return `🌽 **Maize (Corn) Farming Guide**

Here are key tips for successful maize farming:

1. **Planting**: Plant 2-3 seeds per hole, 5cm deep
2. **Spacing**: 75cm between rows, 30cm between plants
3. **Fertilizer**: Apply DAP at planting, top-dress with CAN at knee height
4. **Weeding**: Weed at 3 weeks and 6 weeks after planting
5. **Pests**: Watch for stalk borers - use recommended pesticides
6. **Harvest**: When husks are dry and kernels are hard

Need specific information about your region or current season?`;
}

function getPestAdvice() {
    return `🐛 **Pest and Disease Management**

General pest control tips:

1. **Prevention**: 
   - Use certified seeds
   - Practice crop rotation
   - Maintain field hygiene

2. **Common Pests**:
   - Aphids: Spray with soapy water or neem oil
   - Fall armyworm: Use pheromone traps
   - Cutworms: Place collars around seedlings

3. **Diseases**:
   - Powdery mildew: Ensure good air circulation
   - Root rot: Avoid overwatering
   - Leaf spots: Remove infected leaves

4. **Organic Options**:
   - Neem spray
   - Companion planting
   - Beneficial insects

Which crop are you concerned about? I can give more specific advice!`;
}

function getWeatherAdvice() {
    return `⛈️ **Weather-Based Farming Tips**

Based on current conditions:

1. **Rainy Season**:
   - Prepare drainage channels
   - Plant at start of rains
   - Watch for fungal diseases

2. **Dry Season**:
   - Mulch to retain moisture
   - Water early morning or evening
   - Consider drought-resistant varieties

3. **Upcoming Weather**:
   - Check local forecasts daily
   - Adjust planting accordingly
   - Protect young plants from extreme weather

Would you like me to check specific weather forecasts for your area?`;
}

function getFertilizerAdvice() {
    return `🌿 **Fertilizer Recommendations**

General fertilizer guidelines:

1. **Organic Options**:
   - Compost manure: Apply 5-10 tons/acre
   - Green manure: Plant cover crops
   - Vermicompost: 2-3 tons/acre

2. **Inorganic Fertilizers**:
   - NPK 15:15:15 at planting
   - Urea for top dressing
   - DAP for phosphorus needs

3. **Application Tips**:
   - Soil test before applying
   - Apply during cool hours
   - Water after application

What crop are you growing? I can provide a specific fertilizer schedule.`;
}

function getMarketAdvice() {
    return `💰 **Market Information**

Current market tips:

1. **Best Selling Times**:
   - Prices often peak during off-season
   - Avoid glut periods
   - Consider storage for better prices

2. **Price Trends**:
   - Tomatoes: Highest during dry season
   - Maize: Best prices before harvest
   - Vegetables: Weekly market variations

3. **Market Links**:
   - Check local market prices
   - Consider cooperatives for better rates
   - Explore export opportunities for quality produce

Would you like to find verified buyers in your area?`;
}

// Handle quick actions
function quickAction(action) {
    let message = '';
    switch(action) {
        case 'tomato':
            message = 'Tell me about tomato farming';
            break;
        case 'maize':
            message = 'Tell me about maize farming';
            break;
        case 'pest':
            message = 'How do I control pests?';
            break;
        case 'weather':
            message = 'What is the weather forecast?';
            break;
    }
    
    document.getElementById('messageInput').value = message;
    sendMessage();
}

// Handle Enter key
function handleKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

// Scroll to bottom of chat
function scrollToBottom() {
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Navigation and menu functions
function goBack() {
    window.location.href = '/welcome';
}

function toggleMenu() {
    document.getElementById('menuDropdown').classList.toggle('show');
}

function newChat() {
    if (confirm('Start a new chat? Current chat will be cleared.')) {
        document.getElementById('chatMessages').innerHTML = `
            <div class="message ai-message">
                <div class="message-avatar">
                    <span class="material-icons">agriculture</span>
                </div>
                <div class="message-content">
                    <p>👋 Hello! I'm your AI Farming Assistant. How can I help you today?</p>
                </div>
                <div class="message-time">Just now</div>
            </div>
        `;
        toggleMenu();
    }
}

function viewHistory() {
    alert('Chat history feature coming soon!');
    toggleMenu();
}

function clearChat() {
    newChat();
}

function switchLanguage() {
    const newLang = prompt('Enter language code (en, sw, yo, ha, am, zu, rw):', currentLanguage);
    if (newLang && languages[newLang]) {
        currentLanguage = newLang;
        localStorage.setItem('preferredLanguage', currentLanguage);
        updateLanguageDisplay();
        
        // Update speech recognition language
        if (recognition) {
            recognition.lang = getSpeechLanguage(currentLanguage);
        }
        
        addMessage(`Language switched to ${languages[currentLanguage]}`, 'ai');
    }
}

function attachFile() {
    alert('File attachment feature coming soon! You will be able to upload images of crops for disease diagnosis.');
}

// Close menu when clicking outside
document.addEventListener('click', function(event) {
    const menu = document.getElementById('menuDropdown');
    const menuBtn = document.querySelector('.menu-btn');
    
    if (menu.classList.contains('show') && 
        !menu.contains(event.target) && 
        !menuBtn.contains(event.target)) {
        menu.classList.remove('show');
    }
});