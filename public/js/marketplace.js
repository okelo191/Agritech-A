// State management
let currentTab = 'buy';
let cart = [];
let currentProduct = null;
let suppliers = [];
let products = [];
let userListings = [];
let buyers = [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Marketplace loaded');
    loadData();
    initializeLocation();
    renderCurrentTab();
    updateCartCount();
});

// Load all data
function loadData() {
    console.log('Loading data...');
    
    // Load suppliers
    suppliers = [
        {
            id: 1,
            name: "GreenGro Agro Supply",
            logo: "🌱",
            distance: "2.5 km",
            rating: 4.8,
            verified: true,
            website: "https://greengro.co.ke",
            phone: "+254 712 345 678",
            address: "Nairobi, Kenya",
            products: ["seeds", "fertilizers", "tools"],
            categories: ["seeds", "fertilizers"]
        },
        {
            id: 2,
            name: "SeedMaster Ltd",
            logo: "🌽",
            distance: "3.8 km",
            rating: 4.6,
            verified: true,
            website: "https://seedmaster.co.ke",
            phone: "+254 723 456 789",
            address: "Kiambu, Kenya",
            products: ["seeds", "pesticides"],
            categories: ["seeds", "pesticides"]
        },
        {
            id: 3,
            name: "EcoGrow Solutions",
            logo: "🌿",
            distance: "5.2 km",
            rating: 4.9,
            verified: true,
            website: "https://ecogrow.co.ke",
            phone: "+254 734 567 890",
            address: "Nairobi, Kenya",
            products: ["fertilizers", "pesticides", "organic"],
            categories: ["fertilizers", "pesticides"]
        },
        {
            id: 4,
            name: "Farmers Choice Ltd",
            logo: "🚜",
            distance: "1.8 km",
            rating: 4.7,
            verified: true,
            website: "https://farmerschoice.co.ke",
            phone: "+254 745 678 901",
            address: "Nairobi, Kenya",
            products: ["tools", "equipment", "seeds"],
            categories: ["tools", "seeds"]
        }
    ];

    // Load products
    products = [
        {
            id: 1,
            name: "Organic Tomato Fertilizer",
            price: 24.99,
            supplier: "GreenGro Agro Supply",
            supplierId: 1,
            category: "fertilizers",
            rating: 4.5,
            image: "🌱",
            description: "Premium organic fertilizer for tomatoes"
        },
        {
            id: 2,
            name: "Hybrid Tomato Seeds",
            price: 15.99,
            supplier: "SeedMaster Ltd",
            supplierId: 2,
            category: "seeds",
            rating: 4.8,
            image: "🌽",
            description: "High-yield hybrid tomato seeds"
        },
        {
            id: 3,
            name: "Neem Oil Pesticide",
            price: 12.99,
            supplier: "EcoGrow Solutions",
            supplierId: 3,
            category: "pesticides",
            rating: 4.3,
            image: "🌿",
            description: "Organic neem oil for pest control"
        },
        {
            id: 4,
            name: "Garden Tool Set",
            price: 45.99,
            supplier: "Farmers Choice Ltd",
            supplierId: 4,
            category: "tools",
            rating: 4.7,
            image: "🔧",
            description: "Complete garden tool set"
        },
        {
            id: 5,
            name: "DAP Fertilizer",
            price: 32.50,
            supplier: "GreenGro Agro Supply",
            supplierId: 1,
            category: "fertilizers",
            rating: 4.2,
            image: "🧪",
            description: "Diammonium phosphate fertilizer"
        },
        {
            id: 6,
            name: "Maize Seeds (Hybrid)",
            price: 22.99,
            supplier: "SeedMaster Ltd",
            supplierId: 2,
            category: "seeds",
            rating: 4.6,
            image: "🌽",
            description: "High-yielding hybrid maize seeds"
        }
    ];

    // Load buyers
    buyers = [
        {
            id: 1,
            name: "Fresh Produce Ltd",
            distance: "3.2 km",
            buying: ["Tomatoes", "Maize"],
            price: "45-55 KES/kg"
        },
        {
            id: 2,
            name: "City Market Wholesalers",
            distance: "4.5 km",
            buying: ["Beans", "Cabbage"],
            price: "35-40 KES/kg"
        },
        {
            id: 3,
            name: "Green Grocers Coop",
            distance: "2.1 km",
            buying: ["Kale", "Onions", "Potatoes"],
            price: "25-60 KES/kg"
        }
    ];

    // Load user listings from localStorage
    const saved = localStorage.getItem('userListings');
    if (saved) {
        userListings = JSON.parse(saved);
    }
    
    console.log('Data loaded:', { suppliers, products, buyers });
}

// Initialize location
function initializeLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                document.getElementById('userLocation').textContent = "Nairobi, Kenya (detected)";
            },
            function(error) {
                document.getElementById('userLocation').textContent = "Nairobi, Kenya (default)";
            }
        );
    }
}

// Switch tabs
function switchTab(tab) {
    console.log('Switching to tab:', tab);
    currentTab = tab;
    
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`tab${tab.charAt(0).toUpperCase() + tab.slice(1)}`).classList.add('active');
    
    // Update content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tab + 'Content').classList.add('active');
    
    // Render tab content
    renderCurrentTab();
}

// Render current tab
function renderCurrentTab() {
    console.log('Rendering tab:', currentTab);
    switch(currentTab) {
        case 'buy':
            renderBuyTab();
            break;
        case 'sell':
            renderSellTab();
            break;
        case 'suppliers':
            renderSuppliersTab();
            break;
    }
}

// Render Buy tab
function renderBuyTab() {
    renderNearbySuppliers();
    renderProducts(products);
}

// Render nearby suppliers
function renderNearbySuppliers() {
    const container = document.getElementById('nearbySuppliers');
    if (!container) return;
    
    container.innerHTML = suppliers.map(supplier => `
        <div class="supplier-card" onclick="viewSupplier(${supplier.id})">
            <div class="supplier-logo">${supplier.logo}</div>
            <div class="supplier-info">
                <h4>${supplier.name}</h4>
                <div class="supplier-rating">${'★'.repeat(Math.floor(supplier.rating))} (${supplier.rating})</div>
                <div class="supplier-distance">
                    <span class="material-icons">location_on</span>
                    ${supplier.distance}
                </div>
                <div class="verified-badge">
                    <span class="material-icons">verified</span>
                    Verified Supplier
                </div>
            </div>
        </div>
    `).join('');
}

// Render products
function renderProducts(productsToRender) {
    const container = document.getElementById('productsGrid');
    if (!container) return;
    
    if (productsToRender.length === 0) {
        container.innerHTML = '<p class="empty-state">No products found</p>';
        return;
    }
    
    container.innerHTML = productsToRender.map(product => `
        <div class="product-card" onclick="viewProduct(${product.id})">
            <div class="product-image">${product.image}</div>
            <div class="product-title">${product.name}</div>
            <div class="product-price">KES ${product.price}</div>
            <div class="product-supplier">${product.supplier}</div>
            <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join('');
}

// Render Sell tab
function renderSellTab() {
    renderUserListings();
    renderNearbyBuyers();
}

// Render user listings
function renderUserListings() {
    const container = document.getElementById('userListings');
    if (!container) return;
    
    if (userListings.length === 0) {
        container.innerHTML = '<p class="empty-state">You have no active listings</p>';
        return;
    }
    
    container.innerHTML = userListings.map(listing => `
        <div class="listing-card">
            <div>
                <h4>${listing.crop} - ${listing.quantity}kg</h4>
                <p>KES ${listing.price}/kg • ${listing.location}</p>
            </div>
            <span class="listing-status status-active">Active</span>
        </div>
    `).join('');
}

// Render nearby buyers
function renderNearbyBuyers() {
    const container = document.getElementById('nearbyBuyers');
    if (!container) return;
    
    container.innerHTML = buyers.map(buyer => `
        <div class="buyer-card">
            <div class="buyer-info">
                <h4>${buyer.name}</h4>
                <p>${buyer.distance} • Buying: ${buyer.buying.join(', ')}</p>
                <p>Price: ${buyer.price}</p>
            </div>
            <button class="contact-btn" onclick="contactBuyer('${buyer.name}')">
                Contact
            </button>
        </div>
    `).join('');
}

// Render Suppliers tab
function renderSuppliersTab() {
    const container = document.getElementById('suppliersGrid');
    if (!container) return;
    
    container.innerHTML = suppliers.map(supplier => `
        <div class="supplier-item" onclick="viewSupplier(${supplier.id})">
            <div class="supplier-logo">${supplier.logo}</div>
            <div style="flex: 1">
                <h4>${supplier.name}</h4>
                <div class="supplier-rating">${'★'.repeat(Math.floor(supplier.rating))} (${supplier.rating})</div>
                <p>${supplier.address} • ${supplier.distance}</p>
                <a href="${supplier.website}" target="_blank" class="supplier-website" onclick="event.stopPropagation()">
                    <span class="material-icons">language</span>
                    Visit Website
                </a>
            </div>
        </div>
    `).join('');
}

// View supplier details
function viewSupplier(supplierId) {
    const supplier = suppliers.find(s => s.id === supplierId);
    if (!supplier) return;
    
    const modal = document.getElementById('supplierModal');
    const details = document.getElementById('supplierDetails');
    
    details.innerHTML = `
        <h2>${supplier.name}</h2>
        <div style="text-align: center; margin: 20px 0;">
            <div style="font-size: 48px;">${supplier.logo}</div>
        </div>
        <p><strong>Address:</strong> ${supplier.address}</p>
        <p><strong>Distance:</strong> ${supplier.distance}</p>
        <p><strong>Rating:</strong> ${supplier.rating} ★</p>
        <p><strong>Phone:</strong> ${supplier.phone}</p>
        <p><strong>Products:</strong> ${supplier.products.join(', ')}</p>
        <p><span class="verified-badge">✓ Verified Supplier</span></p>
    `;
    
    // Store current supplier for actions
    currentProduct = supplier;
    modal.classList.add('show');
}

// View product details
function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const details = document.getElementById('productDetails');
    
    details.innerHTML = `
        <h2>${product.name}</h2>
        <div style="font-size: 48px; text-align: center; margin: 20px 0;">${product.image}</div>
        <p><strong>Price:</strong> KES ${product.price}</p>
        <p><strong>Supplier:</strong> ${product.supplier}</p>
        <p><strong>Rating:</strong> ${product.rating} ★</p>
        <p><strong>Description:</strong> ${product.description}</p>
    `;
    
    currentProduct = product;
    modal.classList.add('show');
}

// Filter by category
function filterCategory(category) {
    document.querySelectorAll('.category-item').forEach(item => {
        item.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
    
    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

// Search products
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (!searchTerm) {
        renderProducts(products);
        return;
    }
    
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm) ||
        p.supplier.toLowerCase().includes(searchTerm)
    );
    
    renderProducts(filtered);
}

// Sort products
function sortProducts() {
    const sortBy = document.getElementById('sortBy').value;
    let sorted = [...products];
    
    switch(sortBy) {
        case 'priceLow':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'priceHigh':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        default:
            sorted = products;
    }
    
    renderProducts(sorted);
}

// Filter suppliers
function filterSuppliers(category) {
    document.querySelectorAll('.chip').forEach(chip => {
        chip.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
    
    const container = document.getElementById('suppliersGrid');
    
    if (category === 'all') {
        renderSuppliersTab();
        return;
    }
    
    const filtered = suppliers.filter(s => s.categories.includes(category));
    
    container.innerHTML = filtered.map(supplier => `
        <div class="supplier-item" onclick="viewSupplier(${supplier.id})">
            <div class="supplier-logo">${supplier.logo}</div>
            <div style="flex: 1">
                <h4>${supplier.name}</h4>
                <div class="supplier-rating">${'★'.repeat(Math.floor(supplier.rating))} (${supplier.rating})</div>
                <p>${supplier.address} • ${supplier.distance}</p>
                <a href="${supplier.website}" target="_blank" class="supplier-website" onclick="event.stopPropagation()">
                    <span class="material-icons">language</span>
                    Visit Website
                </a>
            </div>
        </div>
    `).join('');
}

// Post harvest
function postHarvest(event) {
    event.preventDefault();
    
    const listing = {
        id: Date.now(),
        crop: document.getElementById('cropType').value,
        quantity: document.getElementById('quantity').value,
        price: document.getElementById('price').value,
        location: document.getElementById('sellLocation').value,
        date: new Date().toLocaleDateString()
    };
    
    userListings.unshift(listing);
    localStorage.setItem('userListings', JSON.stringify(userListings));
    
    renderUserListings();
    document.getElementById('sellForm').reset();
    alert('Your harvest has been posted to the marketplace!');
}

// Contact buyer
function contactBuyer(buyerName) {
    alert(`Contacting ${buyerName}... This would open chat or phone in production.`);
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    cart.push(product);
    updateCartCount();
    alert(`${product.name} added to cart!`);
}

// Add to cart from modal
function addToCartFromModal() {
    if (currentProduct) {
        cart.push(currentProduct);
        updateCartCount();
        closeProductModal();
        alert('Product added to cart!');
    }
}

// Update cart count
function updateCartCount() {
    const badge = document.getElementById('cartCount');
    if (badge) {
        badge.textContent = cart.length;
    }
}

// View cart
function viewCart() {
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }
    
    let message = 'Your Cart:\n\n';
    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name} - KES ${item.price}\n`;
    });
    message += `\nTotal: KES ${cart.reduce((sum, item) => sum + item.price, 0)}`;
    
    alert(message);
}

// Visit supplier website
function visitSupplierWebsite() {
    if (currentProduct && currentProduct.website) {
        window.open(currentProduct.website, '_blank');
    } else {
        alert('Website URL not available');
    }
}

// Call supplier
function callSupplier() {
    if (currentProduct && currentProduct.phone) {
        alert(`Calling ${currentProduct.phone}...`);
    } else {
        alert('Phone number not available');
    }
}

// Change location
function changeLocation() {
    const newLocation = prompt('Enter your location:', 'Nairobi');
    if (newLocation) {
        document.getElementById('userLocation').textContent = newLocation;
    }
}

// Close modals
function closeSupplierModal() {
    document.getElementById('supplierModal').classList.remove('show');
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('show');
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
    
    if (menu && menu.classList.contains('show') && 
        !menu.contains(event.target) && 
        !menuBtn.contains(event.target)) {
        menu.classList.remove('show');
    }
});

// Close modals when clicking outside
document.getElementById('supplierModal')?.addEventListener('click', function(e) {
    if (e.target === this) closeSupplierModal();
});

document.getElementById('productModal')?.addEventListener('click', function(e) {
    if (e.target === this) closeProductModal();
});