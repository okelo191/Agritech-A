// ai_data.js - load static reference data for languages, diseases, crops

async function fetchJson(path) {
    const resp = await fetch(path);
    if (!resp.ok) throw new Error(`Failed to fetch ${path}`);
    return resp.json();
}

async function populateKnowledgeTables() {
    try {
        const [langsData, diseasesData, cropsData] = await Promise.all([
            fetchJson('/data/langs.json'),
            fetchJson('/data/diseases.json'),
            fetchJson('/data/crops.json')
        ]);

        // languages
        const langTable = document.getElementById('langsTable');
        langTable.innerHTML = langsData.languages.map(l =>
            `<tr><td>${l.code}</td><td>${l.name}</td></tr>`
        ).join('');

        // diseases
        const diseaseTable = document.getElementById('diseasesTable');
        diseaseTable.innerHTML = diseasesData.diseases.map(d =>
            `<tr><td>${d.name}</td><td>${d.crop}</td></tr>`
        ).join('');

        // crops
        const cropTable = document.getElementById('cropsTable');
        cropTable.innerHTML = cropsData.crops.map(c =>
            `<tr><td>${c.name}</td></tr>`
        ).join('');
    } catch (err) {
        console.error('Error populating knowledge tables:', err);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    populateKnowledgeTables();
    initKbTabs();
});

function initKbTabs() {
    window.switchKbTab = function(tab) {
        document.querySelectorAll('.kb-tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.kb-tab-content').forEach(c => c.style.display = 'none');
        document.getElementById(tab + 'Content').style.display = 'block';
        document.querySelector(`.kb-tab-btn[onclick="switchKbTab('${tab}')"]`).classList.add('active');
    };
}
