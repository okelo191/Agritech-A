// core modules & app setup
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// standard page routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/index.html'));
});

app.get('/welcome', (req, res) => {
    // redirect any welcome requests to dashboard since we now have a single landing page
    res.redirect('/dashboard');
});

app.get('/conversation', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/conversation.html'));
});

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/dashboard.html'));
});

// API routes
app.post('/api/chat', (req, res) => {
    // TODO: implement chat handling
    res.json({ message: 'Chat endpoint working' });
});

// Additional routes for new features
app.get('/crop-diagnosis', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/diagnosis.html'));
});

app.get('/marketplace', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/marketplace.html'));
});

app.get('/chat-history', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/history.html'));
});

app.get('/settings', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/settings.html'));
});

app.get('/verify', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/verify.html'));
});

// Marketplace and supplier APIs
app.get('/api/nearby-suppliers', (req, res) => {
    const suppliers = [
        {
            id: 1,
            name: "GreenGro Agro Supply",
            logo: "https://images.unsplash.com/photo-1519074002996-a69e7ac46a42?auto=format&fit=crop&w=80&q=80",
            distance: "2.5 km",
            rating: 4.8,
            verified: true,
            website: "https://greengro.co.ke",
            phone: "+254 712 345 678",
            address: "123 Kimathi Street, Nairobi",
            products: ["seeds", "fertilizers", "tools"],
            lat: -1.286389,
            lng: 36.817223
        },
        {
            id: 2,
            name: "Farmers Choice Ltd",
            logo: "https://images.unsplash.com/photo-1504542983549-28187c34d6fa?auto=format&fit=crop&w=80&q=80",
            distance: "3.8 km",
            rating: 4.6,
            verified: true,
            website: "https://farmerschoice.co.ke",
            phone: "+254 723 456 789",
            address: "456 Moi Avenue, Nairobi",
            products: ["pesticides", "fertilizers", "equipment"],
            lat: -1.292389,
            lng: 36.821223
        }
    ];
    res.json(suppliers);
});

app.get('/api/nearby-buyers', (req, res) => {
    const buyers = [
        {
            id: 1,
            name: "Fresh Produce Ltd",
            distance: "3.2 km",
            buying: ["tomatoes", "maize"],
            price: "45-55 KES/kg"
        },
        {
            id: 2,
            name: "City Market Wholesalers",
            distance: "4.5 km",
            buying: ["beans", "cabbage"],
            price: "35-40 KES/kg"
        }
    ];
    res.json(buyers);
});

app.post('/api/post-harvest', (req, res) => {
    res.json({ success: true, message: "Harvest posted successfully" });
});

// Start server
app.listen(PORT, () => {
    console.log(`Agri-Assistant running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT} to view the app`);
});