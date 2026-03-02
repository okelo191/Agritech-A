// State management
let currentStream = null;
let recentDiagnoses = [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadRecentDiagnoses();
    checkForUrlParams();
});

// Load recent diagnoses from localStorage
function loadRecentDiagnoses() {
    const saved = localStorage.getItem('recentDiagnoses');
    if (saved) {
        recentDiagnoses = JSON.parse(saved);
        displayRecentDiagnoses();
    }
}

// Display recent diagnoses
function displayRecentDiagnoses() {
    const container = document.getElementById('recentDiagnoses');
    if (!container) return;
    
    if (recentDiagnoses.length === 0) {
        container.innerHTML = '<p class="no-history">No recent diagnoses</p>';
        return;
    }
    
    container.innerHTML = recentDiagnoses.slice(0, 3).map(diagnosis => `
        <div class="diagnosis-item" onclick="loadDiagnosis('${diagnosis.id}')">
            <img src="${diagnosis.image}" alt="${diagnosis.crop}">
            <div class="diagnosis-item-info">
                <h4>${diagnosis.disease}</h4>
                <p>${diagnosis.crop} • ${diagnosis.date}</p>
            </div>
        </div>
    `).join('');
}

// Check URL parameters
function checkForUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const crop = urlParams.get('crop');
    const issue = urlParams.get('issue');
    
    if (crop && issue) {
        // Simulate quick diagnosis from dashboard
        setTimeout(() => {
            showAnalysisResults(getMockDiagnosis(crop, issue));
        }, 1500);
    }
}

// Trigger file input
function triggerFileInput() {
    document.getElementById('fileInput').click();
}

// Open camera
function openCamera() {
    document.getElementById('cameraModal').classList.add('show');
    startCamera();
}

// Close camera
function closeCamera() {
    document.getElementById('cameraModal').classList.remove('show');
    stopCamera();
}

// Start camera stream
async function startCamera() {
    try {
        currentStream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: 'environment' } 
        });
        const video = document.getElementById('cameraStream');
        video.srcObject = currentStream;
    } catch (err) {
        console.error('Camera error:', err);
        alert('Could not access camera. Please check permissions.');
    }
}

// Stop camera stream
function stopCamera() {
    if (currentStream) {
        currentStream.getTracks().forEach(track => track.stop());
        currentStream = null;
    }
}

// Capture photo from camera
function capturePhoto() {
    const video = document.getElementById('cameraStream');
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    canvas.getContext('2d').drawImage(video, 0, 0);
    
    canvas.toBlob(blob => {
        const file = new File([blob], 'camera-photo.jpg', { type: 'image/jpeg' });
        handleImageUpload({ target: { files: [file] } });
    }, 'image/jpeg');
    
    closeCamera();
}

// Open gallery
function openGallery() {
    const input = document.getElementById('fileInput');
    input.accept = 'image/*';
    input.click();
}

// Handle image upload
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        // Show analysis section with preview
        document.getElementById('uploadSection').style.display = 'none';
        document.getElementById('analysisSection').style.display = 'block';
        document.getElementById('previewImage').src = e.target.result;
        
        // Start analysis
        analyzeImage(e.target.result);
    };
    reader.readAsDataURL(file);
}

// Analyze image (simulated AI)
function analyzeImage(imageData) {
    // Show loading state
    document.getElementById('analysisStatus').style.display = 'block';
    document.getElementById('diagnosisResults').style.display = 'none';
    
    // Simulate AI analysis delay
    setTimeout(() => {
        // Hide loading, show results
        document.getElementById('analysisStatus').style.display = 'none';
        document.getElementById('diagnosisResults').style.display = 'block';
        
        // Get random diagnosis for demo
        const diagnosis = getRandomDiagnosis();
        displayDiagnosisResults(diagnosis);
        
        // Save to history
        saveDiagnosisToHistory(diagnosis, imageData);
    }, 3000);
}

// Get random diagnosis (simulated AI response)
function getRandomDiagnosis() {
    const diagnoses = [
        {
            disease: 'Early Blight',
            crop: 'Tomato',
            confidence: 85,
            description: 'Fungal disease caused by Alternaria solani. Common in warm, humid conditions.',
            organicTreatment: 'Apply neem oil spray every 7-10 days. Remove infected leaves. Use copper fungicide for severe cases.',
            chemicalTreatment: 'Apply chlorothalonil or mancozeb-based fungicides. Follow label instructions for application rates.',
            preventionTips: 'Practice crop rotation. Ensure good air circulation. Water at base of plants. Mulch to prevent soil splash.',
            products: [
                { name: 'Organic Neem Oil', price: '$8.99', image: '/images/neem-oil.jpg' },
                { name: 'Copper Fungicide', price: '$12.99', image: 'https://images.unsplash.com/photo-1561484939-866634274dad?auto=format&fit=crop&w=200&q=80' }
            ]
        },
        {
            disease: 'Fall Armyworm',
            crop: 'Maize',
            confidence: 92,
            description: 'Destructive pest causing significant damage to maize crops. Larvae feed on leaves and ears.',
            organicTreatment: 'Use neem-based pesticides. Introduce natural predators like parasitic wasps. Handpick and destroy larvae.',
            chemicalTreatment: 'Apply emamectin benzoate or spinetoram. Rotate insecticides to prevent resistance.',
            preventionTips: 'Monitor fields regularly. Use pheromone traps. Plant early to avoid peak pest pressure.',
            products: [
                { name: 'Neem Extract', price: '$15.99', image: 'https://images.unsplash.com/photo-1593536546768-0dd9ea8a88d8?auto=format&fit=crop&w=200&q=80' },
                { name: 'Pheromone Traps', price: '$25.00', image: 'https://images.unsplash.com/photo-1587556524249-8d77d2485e15?auto=format&fit=crop&w=200&q=80' }
            ]
        },
        {
            disease: 'Powdery Mildew',
            crop: 'Cucurbits',
            confidence: 78,
            description: 'Fungal disease appearing as white powdery spots on leaves. Reduces photosynthesis and yield.',
            organicTreatment: 'Spray with milk solution (1:9 ratio). Apply sulfur-based fungicides. Use baking soda spray.',
            chemicalTreatment: 'Apply myclobutanil or trifloxystrobin. Ensure thorough coverage of leaves.',
            preventionTips: 'Plant resistant varieties. Ensure good air circulation. Avoid overhead irrigation.',
            products: [
                { name: 'Sulfur Spray', price: '$10.99', image: 'https://images.unsplash.com/photo-1589953532775-88d2c0d22b11?auto=format&fit=crop&w=200&q=80' },
                { name: 'Wettable Sulfur', price: '$9.99', image: 'https://images.unsplash.com/photo-1584237954174-b71861e7e01c?auto=format&fit=crop&w=200&q=80' }
            ]
        },
        {
            disease: 'Aphid Infestation',
            crop: 'Various',
            confidence: 95,
            description: 'Small sap-sucking insects causing stunted growth and sooty mold. Can transmit viruses.',
            organicTreatment: 'Spray with insecticidal soap. Introduce ladybugs. Use strong water spray to dislodge aphids.',
            chemicalTreatment: 'Apply imidacloprid or pyrethroids. Target undersides of leaves.',
            preventionTips: 'Monitor regularly. Use reflective mulches. Avoid excessive nitrogen fertilization.',
            products: [
                { name: 'Insecticidal Soap', price: '$7.99', image: 'https://images.unsplash.com/photo-1583165734269-9a2d90d4a5c1?auto=format&fit=crop&w=200&q=80' },
                { name: 'Ladybugs (live)', price: '$12.99', image: 'https://images.unsplash.com/photo-1564188054841-ca5f56e1f7bb?auto=format&fit=crop&w=200&q=80' }
            ]
        }
    ];
    
    return diagnoses[Math.floor(Math.random() * diagnoses.length)];
}

// Get mock diagnosis for specific crop/issue
function getMockDiagnosis(crop, issue) {
    const diagnoses = {
        'tomato-aphids': {
            disease: 'Aphid Infestation',
            crop: 'Tomato',
            confidence: 94,
            description: 'Aphids detected on tomato plants. These pests suck sap and can transmit diseases.',
            organicTreatment: 'Spray with neem oil solution. Introduce beneficial insects like ladybugs. Use reflective mulch.',
            chemicalTreatment: 'Apply imidacloprid or pyrethroids as directed. Focus on undersides of leaves.',
            preventionTips: 'Monitor plants regularly. Avoid over-fertilizing. Plant companion plants like marigolds.',
            products: [
                { name: 'Organic Neem Oil', price: '$8.99', image: '/images/neem-oil.jpg' },
                { name: 'Insecticidal Soap', price: '$7.99', image: 'https://images.unsplash.com/photo-1583165734269-9a2d90d4a5c1?auto=format&fit=crop&w=200&q=80' }
            ]
        }
    };
    
    return diagnoses[`${crop}-${issue}`] || getRandomDiagnosis();
}

// Display diagnosis results
function displayDiagnosisResults(diagnosis) {
    // Update confidence
    document.getElementById('confidenceText').textContent = diagnosis.confidence + '%';
    document.getElementById('confidenceCircle').setAttribute('stroke-dasharray', diagnosis.confidence + ', 100');
    
    // Update disease info
    document.getElementById('diseaseName').textContent = diagnosis.disease;
    document.getElementById('cropName').textContent = diagnosis.crop;
    document.getElementById('diseaseDescription').textContent = diagnosis.description;
    document.getElementById('organicTreatment').textContent = diagnosis.organicTreatment;
    document.getElementById('chemicalTreatment').textContent = diagnosis.chemicalTreatment;
    document.getElementById('preventionTips').textContent = diagnosis.preventionTips;
    
    // Update products
    const productsContainer = document.getElementById('recommendedProducts');
    productsContainer.innerHTML = diagnosis.products.map(product => `
        <div class="product-item">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h4>${product.name}</h4>
                <p class="price">${product.price}</p>
                <span class="verified">✓ Verified</span>
            </div>
            <button class="buy-btn" onclick="viewProduct('${product.name.toLowerCase().replace(/\s+/g, '-')}')">View</button>
        </div>
    `).join('');
}

// Save diagnosis to history
function saveDiagnosisToHistory(diagnosis, imageData) {
    const newDiagnosis = {
        id: Date.now().toString(),
        disease: diagnosis.disease,
        crop: diagnosis.crop,
        date: new Date().toLocaleDateString(),
        image: imageData,
        details: diagnosis
    };
    
    recentDiagnoses.unshift(newDiagnosis);
    if (recentDiagnoses.length > 10) {
        recentDiagnoses.pop();
    }
    
    localStorage.setItem('recentDiagnoses', JSON.stringify(recentDiagnoses));
    displayRecentDiagnoses();
}

// Load previous diagnosis
function loadDiagnosis(id) {
    const diagnosis = recentDiagnoses.find(d => d.id === id);
    if (diagnosis) {
        document.getElementById('uploadSection').style.display = 'none';
        document.getElementById('analysisSection').style.display = 'block';
        document.getElementById('previewImage').src = diagnosis.image;
        
        document.getElementById('analysisStatus').style.display = 'none';
        document.getElementById('diagnosisResults').style.display = 'block';
        
        displayDiagnosisResults(diagnosis.details);
    }
}

// Reset to upload section
function resetToUpload() {
    document.getElementById('uploadSection').style.display = 'block';
    document.getElementById('analysisSection').style.display = 'none';
    document.getElementById('fileInput').value = '';
}

// Save current diagnosis
function saveDiagnosis() {
    alert('Diagnosis saved to your history!');
}

// Ask AI assistant about this diagnosis
function askAIAssistant() {
    const disease = document.getElementById('diseaseName').textContent;
    const crop = document.getElementById('cropName').textContent;
    
    // Store context for AI assistant
    localStorage.setItem('aiContext', JSON.stringify({
        type: 'diagnosis',
        disease: disease,
        crop: crop,
        timestamp: new Date().toISOString()
    }));
    
    window.location.href = '/conversation?context=diagnosis';
}

// View product
function viewProduct(productId) {
    window.location.href = `/marketplace?product=${productId}`;
}

// View diagnosis history
function viewHistory() {
    alert('Full diagnosis history feature coming soon!');
}

// Navigation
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
    
    if (menu.classList.contains('show') && 
        !menu.contains(event.target) && 
        !menuBtn.contains(event.target)) {
        menu.classList.remove('show');
    }
});

// Clean up camera when modal closes
window.addEventListener('load', function() {
    const modal = document.getElementById('cameraModal');
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeCamera();
        }
    });
});