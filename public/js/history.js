// State management
let currentTab = 'chats';
let selectedItems = [];
let chatHistory = [];
let diagnosisHistory = [];
let scanHistory = [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadHistoryData();
    renderCurrentTab();
});

// Load history data from localStorage
function loadHistoryData() {
    // Load chat history
    chatHistory = JSON.parse(localStorage.getItem('chatHistory')) || [];
    if (chatHistory.length === 0) {
        // Sample data for demonstration
        chatHistory = [
            {
                id: '1',
                title: 'Tomato Farming Advice',
                preview: 'How do I control aphids on my tomatoes?',
                messages: [
                    { sender: 'user', text: 'How do I control aphids on my tomatoes?', time: '10:30 AM' },
                    { sender: 'ai', text: 'You can control aphids by spraying neem oil or using insecticidal soap. Also, introducing ladybugs can help naturally control them.', time: '10:31 AM' }
                ],
                date: '2024-03-15',
                time: '10:30 AM'
            },
            {
                id: '2',
                title: 'Fertilizer Schedule',
                preview: 'When should I apply fertilizer to maize?',
                messages: [
                    { sender: 'user', text: 'When should I apply fertilizer to maize?', time: 'Yesterday' },
                    { sender: 'ai', text: 'Apply DAP at planting, then top dress with CAN when the maize is knee-high (about 3-4 weeks after planting).', time: 'Yesterday' }
                ],
                date: '2024-03-14',
                time: '3:45 PM'
            }
        ];
    }

    // Load diagnosis history
    diagnosisHistory = JSON.parse(localStorage.getItem('diagnosisHistory')) || [];
    if (diagnosisHistory.length === 0) {
        // Sample data
        diagnosisHistory = [
            {
                id: 'd1',
                disease: 'Early Blight',
                crop: 'Tomato',
                image: 'https://images.unsplash.com/photo-1587613756451-9d4f5e0f4f45?auto=format&fit=crop&w=400&q=80',
                confidence: 85,
                date: '2024-03-15'
            },
            {
                id: 'd2',
                disease: 'Fall Armyworm',
                crop: 'Maize',
                image: 'https://images.unsplash.com/photo-1525441794165-2b0f1d1cae5d?auto=format&fit=crop&w=400&q=80',
                confidence: 92,
                date: '2024-03-14'
            }
        ];
    }

    // Load scan history
    scanHistory = JSON.parse(localStorage.getItem('scanHistory')) || [];
    if (scanHistory.length === 0) {
        // Sample data
        scanHistory = [
            {
                id: 's1',
                product: 'Organic Tomato Fertilizer',
                code: 'AGRI-1234-5678',
                verified: true,
                date: '2024-03-15'
            },
            {
                id: 's2',
                product: 'Unknown Product',
                code: 'FAKE-9999-8888',
                verified: false,
                date: '2024-03-14'
            }
        ];
    }
}

// Switch history tab
function switchHistoryTab(tab) {
    currentTab = tab;
    
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
    
    // Update content
    document.querySelectorAll('.history-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tab === 'chats' ? 'chatHistory' : 
                          tab === 'diagnoses' ? 'diagnosisHistory' : 'scanHistory').classList.add('active');
    
    // Clear selection
    selectedItems = [];
    updateSelectionToolbar();
    
    // Render appropriate content
    renderCurrentTab();
}

// Render current tab
function renderCurrentTab() {
    switch(currentTab) {
        case 'chats':
            renderChatHistory();
            break;
        case 'diagnoses':
            renderDiagnosisHistory();
            break;
        case 'scans':
            renderScanHistory();
            break;
    }
}

// Render chat history
function renderChatHistory() {
    const container = document.getElementById('chatList');
    
    if (chatHistory.length === 0) {
        container.innerHTML = '<p class="empty-state">No chat history yet</p>';
        return;
    }
    
    container.innerHTML = chatHistory.map(chat => `
        <div class="chat-item" onclick="viewChatDetails('${chat.id}')">
            <div class="chat-checkbox ${selectedItems.includes(chat.id) ? 'checked' : ''}" 
                 onclick="event.stopPropagation(); toggleSelect('${chat.id}')"></div>
            <div class="chat-avatar">
                <span class="material-icons">chat</span>
            </div>
            <div class="chat-info">
                <div class="chat-title">${chat.title}</div>
                <div class="chat-preview">${chat.preview}</div>
                <div class="chat-time">${chat.date} • ${chat.time}</div>
            </div>
        </div>
    `).join('');
}

// Render diagnosis history
function renderDiagnosisHistory() {
    const container = document.getElementById('diagnosisList');
    
    if (diagnosisHistory.length === 0) {
        container.innerHTML = '<p class="empty-state">No diagnosis history yet</p>';
        return;
    }
    
    container.innerHTML = diagnosisHistory.map(diagnosis => `
        <div class="diagnosis-card" onclick="viewDiagnosisDetails('${diagnosis.id}')">
            <div class="diagnosis-checkbox ${selectedItems.includes(diagnosis.id) ? 'checked' : ''}" 
                 onclick="event.stopPropagation(); toggleSelect('${diagnosis.id}')"></div>
            <img src="${diagnosis.image}" alt="${diagnosis.disease}" class="diagnosis-image">
            <div class="diagnosis-title">${diagnosis.disease}</div>
            <div class="diagnosis-crop">${diagnosis.crop}</div>
            <div class="diagnosis-date">${diagnosis.date}</div>
        </div>
    `).join('');
}

// Render scan history
function renderScanHistory() {
    const container = document.getElementById('scanList');
    
    if (scanHistory.length === 0) {
        container.innerHTML = '<p class="empty-state">No scan history yet</p>';
        return;
    }
    
    container.innerHTML = scanHistory.map(scan => `
        <div class="scan-item">
            <div class="chat-checkbox ${selectedItems.includes(scan.id) ? 'checked' : ''}" 
                 onclick="event.stopPropagation(); toggleSelect('${scan.id}')"></div>
            <img src="https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=150&q=80" alt="${scan.product}" class="scan-image">
            <div class="scan-info">
                <div class="scan-product">${scan.product}</div>
                <div class="scan-code">Code: ${scan.code}</div>
                <span class="scan-result ${scan.verified ? 'result-verified' : 'result-fake'}">
                    ${scan.verified ? '✓ Verified' : '⚠ Fake Product'}
                </span>
            </div>
            <div class="scan-date">${scan.date}</div>
        </div>
    `).join('');
}

// Toggle item selection
function toggleSelect(id) {
    const index = selectedItems.indexOf(id);
    if (index === -1) {
        selectedItems.push(id);
    } else {
        selectedItems.splice(index, 1);
    }
    
    updateSelectionToolbar();
    renderCurrentTab();
}

// Select all items
function selectAll() {
    let allIds = [];
    switch(currentTab) {
        case 'chats':
            allIds = chatHistory.map(item => item.id);
            break;
        case 'diagnoses':
            allIds = diagnosisHistory.map(item => item.id);
            break;
        case 'scans':
            allIds = scanHistory.map(item => item.id);
            break;
    }
    
    if (selectedItems.length === allIds.length) {
        selectedItems = [];
    } else {
        selectedItems = [...allIds];
    }
    
    updateSelectionToolbar();
    renderCurrentTab();
}

// Update selection toolbar
function updateSelectionToolbar() {
    const toolbar = document.getElementById('selectionToolbar');
    const countSpan = document.getElementById('selectedCount');
    
    if (selectedItems.length > 0) {
        toolbar.classList.add('show');
        countSpan.textContent = `${selectedItems.length} selected`;
    } else {
        toolbar.classList.remove('show');
    }
}

// Delete selected items
function deleteSelected() {
    const modal = document.getElementById('deleteModal');
    const message = document.getElementById('deleteMessage');
    
    message.textContent = `Delete ${selectedItems.length} selected item(s)?`;
    modal.classList.add('show');
}

// Confirm delete
function confirmDelete() {
    // Remove selected items from appropriate arrays
    switch(currentTab) {
        case 'chats':
            chatHistory = chatHistory.filter(item => !selectedItems.includes(item.id));
            localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
            break;
        case 'diagnoses':
            diagnosisHistory = diagnosisHistory.filter(item => !selectedItems.includes(item.id));
            localStorage.setItem('diagnosisHistory', JSON.stringify(diagnosisHistory));
            break;
        case 'scans':
            scanHistory = scanHistory.filter(item => !selectedItems.includes(item.id));
            localStorage.setItem('scanHistory', JSON.stringify(scanHistory));
            break;
    }
    
    // Clear selection and close modal
    selectedItems = [];
    closeDeleteModal();
    updateSelectionToolbar();
    renderCurrentTab();
}

// Close delete modal
function closeDeleteModal() {
    document.getElementById('deleteModal').classList.remove('show');
}

// View chat details
function viewChatDetails(chatId) {
    const chat = chatHistory.find(c => c.id === chatId);
    if (!chat) return;
    
    const modal = document.getElementById('chatModal');
    const details = document.getElementById('chatDetails');
    
    details.innerHTML = `
        <h2>${chat.title}</h2>
        <p class="chat-date">${chat.date} • ${chat.time}</p>
        <div class="chat-messages-list">
            ${chat.messages.map(msg => `
                <div class="chat-message-item message-${msg.sender}">
                    <div class="message-bubble">${msg.text}</div>
                    <div class="message-time-small">${msg.time}</div>
                </div>
            `).join('')}
        </div>
    `;
    
    modal.classList.add('show');
}

// Close chat modal
function closeChatModal() {
    document.getElementById('chatModal').classList.remove('show');
}

// View diagnosis details
function viewDiagnosisDetails(diagnosisId) {
    const diagnosis = diagnosisHistory.find(d => d.id === diagnosisId);
    if (!diagnosis) return;
    
    const modal = document.getElementById('diagnosisModal');
    const details = document.getElementById('diagnosisDetails');
    
    details.innerHTML = `
        <h2>${diagnosis.disease}</h2>
        <p class="diagnosis-crop">Crop: ${diagnosis.crop}</p>
        <p class="diagnosis-date">Date: ${diagnosis.date}</p>
        <img src="${diagnosis.image}" alt="${diagnosis.disease}" style="width:100%; border-radius:10px; margin:15px 0;">
        <p class="diagnosis-confidence">Confidence: ${diagnosis.confidence}%</p>
        <p class="diagnosis-treatment">Recommended Treatment: ${diagnosis.treatment || 'Apply neem oil and remove affected leaves'}</p>
    `;
    
    modal.classList.add('show');
}

// Close diagnosis modal
function closeDiagnosisModal() {
    document.getElementById('diagnosisModal').classList.remove('show');
}

// Navigation
function goBack() {
    window.history.back();
}

function toggleMenu() {
    // Add menu toggle functionality if needed
}

// Close modals when clicking outside
document.getElementById('deleteModal')?.addEventListener('click', function(e) {
    if (e.target === this) closeDeleteModal();
});

document.getElementById('chatModal')?.addEventListener('click', function(e) {
    if (e.target === this) closeChatModal();
});

document.getElementById('diagnosisModal')?.addEventListener('click', function(e) {
    if (e.target === this) closeDiagnosisModal();
});