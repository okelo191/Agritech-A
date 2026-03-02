// State management
let currentScanMode = 'qr';
let currentStream = null;
let flashEnabled = false;
let scanHistory = [];
let html5QrCode = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadScanHistory();
    checkForUrlParams();
    initializeScanner();
});

// Load scan history from localStorage
function loadScanHistory() {
    const saved = localStorage.getItem('scanHistory');
    if (saved) {
        scanHistory = JSON.parse(saved);
        displayScanHistory();
    }
}

// Display scan history
function displayScanHistory() {
    const container = document.getElementById('historyList');
    if (!container) return;
    
    if (scanHistory.length === 0) {
        container.innerHTML = '<p class="no-history">No recent scans</p>';
        return;
    }
    
    container.innerHTML = scanHistory.slice(0, 5).map(item => `
        <div class="history-item" onclick="loadProductFromHistory('${item.code}')">
            <img src="${item.image || 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=150&q=80'}" alt="${item.name}">
            <div class="history-item-info">
                <h4>${item.name}</h4>
                <p>${item.date} • ${item.code}</p>
            </div>
            <span class="history-status ${item.verified ? 'verified' : 'fake'}">
                ${item.verified ? '✓ Verified' : '⚠ Fake'}
            </span>
        </div>
    `).join('');
}

// Check URL parameters
function checkForUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    
    if (code) {
        verifyProductCode(code);
    }
}

// Switch scan mode
function switchScanMode(mode) {
    currentScanMode = mode;
    
    // Update UI
    document.querySelectorAll('.scan-option-card').forEach(card => {
        card.classList.remove('active');
    });
    document.getElementById(mode + 'Option').classList.add('active');
    
    // Show/hide appropriate sections
    if (mode === 'manual') {
        document.getElementById('scannerSection').style.display = 'block';
        document.getElementById('cameraPreview').style.display = 'none';
        document.getElementById('manualEntry').style.display = 'block';
        stopScanner();
    } else {
        document.getElementById('cameraPreview').style.display = 'block';
        document.getElementById('manualEntry').style.display = 'none';
        startScanner(mode);
    }
}

// Initialize scanner
function initializeScanner() {
    // Check if browser supports camera
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert('Your browser does not support camera access. Please use manual entry mode.');
        switchScanMode('manual');
    }
}

// Start scanner
async function startScanner(mode) {
    try {
        stopScanner(); // Stop any existing stream
        
        currentStream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: 'environment' } 
        });
        
        const video = document.getElementById('scannerVideo');
        video.srcObject = currentStream;
        video.play();
        
        // Start QR/Barcode detection
        detectCode(mode);
        
    } catch (err) {
        console.error('Camera error:', err);
        alert('Could not access camera. Please use manual entry mode.');
        switchScanMode('manual');
    }
}

// Detect code from video stream
function detectCode(mode) {
    const video = document.getElementById('scannerVideo');
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    
    const detectInterval = setInterval(() => {
        if (!currentStream) {
            clearInterval(detectInterval);
            return;
        }
        
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Simulate code detection (in production, use a real QR/barcode library)
        simulateCodeDetection(mode);
        
    }, 1000); // Check every second
}

// Simulate code detection (for demo purposes)
function simulateCodeDetection(mode) {
    // This is just for demonstration - in production, use actual QR/barcode detection
    if (Math.random() > 0.95) { // 5% chance of detection
        const mockCodes = {
            'qr': 'AGRI-1234-5678',
            'barcode': '890123456789'
        };
        
        const detectedCode = mockCodes[mode];
        if (detectedCode) {
            stopScanner();
            verifyProductCode(detectedCode);
        }
    }
}

// Stop scanner
function stopScanner() {
    if (currentStream) {
        currentStream.getTracks().forEach(track => track.stop());
        currentStream = null;
    }
    
    const video = document.getElementById('scannerVideo');
    if (video) {
        video.srcObject = null;
    }
}

// Toggle flashlight
function toggleFlashlight() {
    if (!currentStream) return;
    
    const track = currentStream.getVideoTracks()[0];
    const capabilities = track.getCapabilities();
    
    if (capabilities.torch) {
        flashEnabled = !flashEnabled;
        track.applyConstraints({
            advanced: [{ torch: flashEnabled }]
        });
        
        const btn = document.getElementById('flashBtn');
        btn.innerHTML = flashEnabled ? 
            '<span class="material-icons">flashlight_off</span> Flash' : 
            '<span class="material-icons">flashlight_on</span> Flash';
    } else {
        alert('Flashlight not available on this device');
    }
}

// Switch camera (front/back)
async function switchCamera() {
    if (!currentStream) return;
    
    const currentTrack = currentStream.getVideoTracks()[0];
    const facingMode = currentTrack.getSettings().facingMode === 'environment' ? 'user' : 'environment';
    
    stopScanner();
    
    try {
        currentStream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: facingMode } 
        });
        
        const video = document.getElementById('scannerVideo');
        video.srcObject = currentStream;
        video.play();
        
        detectCode(currentScanMode);
        
    } catch (err) {
        console.error('Camera switch error:', err);
    }
}

// Fill example code in manual entry
function fillExampleCode(code) {
    document.getElementById('productCode').value = code;
}

// Verify manual code
function verifyManualCode(event) {
    event.preventDefault();
    const code = document.getElementById('productCode').value.trim();
    if (code) {
        verifyProductCode(code);
    }
}

// Verify product code (simulated)
function verifyProductCode(code) {
    // Show loading
    document.getElementById('loadingModal').classList.add('show');
    
    // Simulate API call
    setTimeout(() => {
        document.getElementById('loadingModal').classList.remove('show');
        
        // Check if code is in our fake database
        const product = getProductFromCode(code);
        
        if (product) {
            showProductInfo(product);
            addToScanHistory(product, true);
        } else {
            showFakeProductAlert(code);
            addToScanHistory({ code: code, name: 'Unknown Product' }, false);
        }
    }, 2000);
}

// Get product from code (simulated database)
function getProductFromCode(code) {
    const products = {
        'AGRI-1234-5678': {
            code: 'AGRI-1234-5678',
            name: 'Organic Tomato Fertilizer',
            brand: 'GreenGro',
            image: 'https://images.unsplash.com/photo-1593529467222-7e6c9fa16433?auto=format&fit=crop&w=400&q=80',
            type: 'Organic Fertilizer',
            manufactureDate: '2024-01-15',
            expiryDate: '2025-01-15',
            batchNumber: 'BATCH-001-2024',
            npkRatio: '10-10-10',
            weight: '25 kg',
            application: 'Vegetables, Fruits',
            certification: 'Organic Certified, ISO 9001',
            rating: 4.5,
            reviews: 128,
            price: 24.99
        },
        'FERT-8765-4321': {
            code: 'FERT-8765-4321',
            name: 'Maize Booster Fertilizer',
            brand: 'AgroGrow',
            image: 'https://images.unsplash.com/photo-1602513213168-432e0b3b8470?auto=format&fit=crop&w=400&q=80',
            type: 'Chemical Fertilizer',
            manufactureDate: '2024-02-01',
            expiryDate: '2025-02-01',
            batchNumber: 'BATCH-002-2024',
            npkRatio: '23-10-5',
            weight: '50 kg',
            application: 'Maize, Cereals',
            certification: 'ISO 9001',
            rating: 4.2,
            reviews: 95,
            price: 32.50
        },
        'SEED-5555-9999': {
            code: 'SEED-5555-9999',
            name: 'Hybrid Tomato Seeds',
            brand: 'SeedMaster',
            image: 'https://images.unsplash.com/photo-1568041250862-3f23c289e97c?auto=format&fit=crop&w=400&q=80',
            type: 'Seeds',
            manufactureDate: '2024-01-10',
            expiryDate: '2025-06-10',
            batchNumber: 'SEED-2024-001',
            variety: 'Hybrid F1',
            weight: '100 g',
            application: 'Tomatoes',
            certification: 'Certified Seeds',
            rating: 4.8,
            reviews: 256,
            price: 15.99
        }
    };
    
    return products[code];
}

// Show product information
function showProductInfo(product) {
    // Hide scanner section, show product info
    document.getElementById('scannerSection').style.display = 'none';
    document.getElementById('productInfoSection').style.display = 'block';
    document.getElementById('scanHistory').style.display = 'none';
    
    // Update product details
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productBrand').textContent = product.brand;
    document.getElementById('productImage').src = product.image;
    document.getElementById('productCode').textContent = product.code;
    document.getElementById('manufactureDate').textContent = new Date(product.manufactureDate).toLocaleDateString();
    document.getElementById('expiryDate').textContent = new Date(product.expiryDate).toLocaleDateString();
    document.getElementById('batchNumber').textContent = product.batchNumber;
    document.getElementById('productType').textContent = product.type;
    
    if (product.npkRatio) {
        document.getElementById('npkRatio').textContent = product.npkRatio;
    }
    if (product.weight) {
        document.getElementById('productWeight').textContent = product.weight;
    }
    document.getElementById('application').textContent = product.application;
    document.getElementById('certification').textContent = product.certification;
    
    // Update verification time
    document.getElementById('verificationTime').textContent = `Verified ${new Date().toLocaleTimeString()}`;
    
    // Load similar products
    loadSimilarProducts(product.type);
}

// Show fake product alert
function showFakeProductAlert(code) {
    document.getElementById('alertModal').classList.add('show');
    document.getElementById('alertMessage').textContent = 
        `Product code "${code}" is not registered in our system. This may be a counterfeit product.`;
}

// Close alert modal
function closeAlert() {
    document.getElementById('alertModal').classList.remove('show');
}

// Report fake product
function reportFakeProduct() {
    closeAlert();
    alert('Thank you for reporting. Our team will investigate this product.');
    // In production, send report to server
}

// Add to scan history
function addToScanHistory(product, verified) {
    const historyItem = {
        code: product.code,
        name: product.name,
        image: product.image || 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=150&q=80',
        date: new Date().toLocaleString(),
        verified: verified
    };
    
    scanHistory.unshift(historyItem);
    if (scanHistory.length > 20) {
        scanHistory.pop();
    }
    
    localStorage.setItem('scanHistory', JSON.stringify(scanHistory));
    displayScanHistory();
}

// Load product from history
function loadProductFromHistory(code) {
    const product = getProductFromCode(code);
    if (product) {
        showProductInfo(product);
    }
}

// Load similar products
function loadSimilarProducts(type) {
    const products = [
        {
            name: 'Organic Vegetable Fertilizer',
            price: '$22.99',
            image: 'https://images.unsplash.com/photo-1590166409290-7c4911ad5f9f?auto=format&fit=crop&w=400&q=80'
        },
        {
            name: 'Liquid Seaweed Extract',
            price: '$18.50',
            image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=400&q=80'
        },
        {
            name: 'Compost Starter',
            price: '$12.99',
            image: 'https://images.unsplash.com/photo-1586015550696-2fafd107d3b8?auto=format&fit=crop&w=400&q=80'
        }
    ];
    
    const container = document.getElementById('similarProducts');
    container.innerHTML = products.map(p => `
        <div class="similar-product-card" onclick="viewProduct('${p.name}')">
            <img src="${p.image}" alt="${p.name}">
            <h4>${p.name}</h4>
            <p class="price">${p.price}</p>
        </div>
    `).join('');
}

// Add to cart
function addToCart() {
    alert('Product added to cart!');
}

// Find nearby shops
function findNearbyShops() {
    alert('Finding shops near you...');
    // In production, use geolocation to find nearby shops
}

// Report issue with product
function reportIssue() {
    alert('Please describe the issue you found with this product.');
}

// View product details
function viewProduct(productName) {
    alert(`Viewing ${productName}`);
}

// View scan history
function viewHistory() {
    document.getElementById('scanHistory').style.display = 'block';
    document.getElementById('productInfoSection').style.display = 'none';
    document.getElementById('scannerSection').style.display = 'none';
}

// Reset to scanner
function resetToScanner() {
    document.getElementById('scannerSection').style.display = 'block';
    document.getElementById('productInfoSection').style.display = 'none';
    document.getElementById('scanHistory').style.display = 'block';
    
    if (currentScanMode !== 'manual') {
        startScanner(currentScanMode);
    }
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

// Clean up on page unload
window.addEventListener('beforeunload', function() {
    stopScanner();
});