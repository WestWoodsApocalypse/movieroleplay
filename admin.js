// Admin Panel JavaScript

// Check if user is logged in
function checkAuth() {
    const isLoggedIn = localStorage.getItem('movieRoleplayAdminLoggedIn');
    const loginScreen = document.getElementById('loginScreen');
    const adminDashboard = document.getElementById('adminDashboard');
    
    if (isLoggedIn === 'true') {
        loginScreen.style.display = 'none';
        adminDashboard.style.display = 'flex';
        loadDashboardData();
    } else {
        loginScreen.style.display = 'flex';
        adminDashboard.style.display = 'none';
    }
}

// Discord Login (Mock - In production, this would use OAuth2)
document.getElementById('discordLoginBtn').addEventListener('click', () => {
    // In production, redirect to Discord OAuth2
    // For demo, we'll simulate login
    localStorage.setItem('movieRoleplayAdminLoggedIn', 'true');
    localStorage.setItem('movieRoleplayUser', JSON.stringify({
        username: 'Admin',
        avatar: '👨‍💻'
    }));
    checkAuth();
});

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('movieRoleplayAdminLoggedIn');
    localStorage.removeItem('movieRoleplayUser');
    checkAuth();
});

// Tab Navigation
document.querySelectorAll('.sidebar-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all items
        document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
        
        // Add active class to clicked item
        item.classList.add('active');
        
        // Hide all tab contents
        document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
        
        // Show selected tab content
        const tabId = item.getAttribute('data-tab') + 'Tab';
        document.getElementById(tabId).classList.add('active');
    });
});

// Load Dashboard Data
function loadDashboardData() {
    // Load user info
    const userInfo = JSON.parse(localStorage.getItem('movieRoleplayUser') || '{"username": "Admin", "avatar": "👨‍💻"}');
    document.getElementById('userName').textContent = userInfo.username;
    document.getElementById('userAvatar').textContent = userInfo.avatar;
    
    // Load stats
    const patchNotes = JSON.parse(localStorage.getItem('movieRoleplayPatchNotes') || '[]');
    document.getElementById('totalPatches').textContent = patchNotes.length;
    
    if (patchNotes.length > 0) {
        const lastPatch = patchNotes[0];
        document.getElementById('lastUpdate').textContent = lastPatch.date;
    }
    
    // Simulate online players (in production, this would come from your server API)
    document.getElementById('onlinePlayers').textContent = Math.floor(Math.random() * 50) + 10;
    
    // Load patch notes list
    loadAdminPatchList();
    
    // Load TXAdmin URL
    const txadminUrl = localStorage.getItem('movieRoleplayTxadminUrl');
    if (txadminUrl) {
        document.getElementById('txadminUrl').value = txadminUrl;
        document.getElementById('settingsTxadminUrl').value = txadminUrl;
        connectTxadmin(txadminUrl);
    }
}

// Patch Notes Management
const newPatchBtn = document.getElementById('newPatchBtn');
const patchForm = document.getElementById('patchForm');
const cancelPatchBtn = document.getElementById('cancelPatchBtn');
const patchNoteForm = document.getElementById('patchNoteForm');

newPatchBtn.addEventListener('click', () => {
    patchForm.style.display = 'block';
    document.getElementById('formTitle').textContent = 'Créer une nouvelle Patch-Note';
    patchNoteForm.reset();
});

cancelPatchBtn.addEventListener('click', () => {
    patchForm.style.display = 'none';
    patchNoteForm.reset();
});

patchNoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const newPatch = {
        id: Date.now(),
        version: document.getElementById('patchVersion').value,
        type: document.getElementById('patchType').value,
        date: new Date().toLocaleDateString('fr-CA', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        }),
        additions: document.getElementById('patchAdditions').value,
        modifications: document.getElementById('patchModifications').value,
        removals: document.getElementById('patchRemovals').value,
        logs: document.getElementById('patchLogs').value
    };
    
    // Save to localStorage
    const patchNotes = JSON.parse(localStorage.getItem('movieRoleplayPatchNotes') || '[]');
    patchNotes.unshift(newPatch);
    localStorage.setItem('movieRoleplayPatchNotes', JSON.stringify(patchNotes));
    
    // Also save to main site storage
    localStorage.setItem('movieRoleplayPatchNotes', JSON.stringify(patchNotes));
    
    // Reset form
    patchForm.style.display = 'none';
    patchNoteForm.reset();
    
    // Reload list
    loadAdminPatchList();
    loadDashboardData();
    
    // Send to Discord bot (in production)
    sendToDiscordBot(newPatch);
    
    alert('Patch-Note publiée avec succès !');
});

function loadAdminPatchList() {
    const container = document.getElementById('adminPatchList');
    const patchNotes = JSON.parse(localStorage.getItem('movieRoleplayPatchNotes') || '[]');
    
    container.innerHTML = '';
    
    patchNotes.forEach(patch => {
        const div = document.createElement('div');
        div.className = 'patch-note-item';
        div.innerHTML = `
            <div class="patch-note-info">
                <strong>${patch.version}</strong> - ${patch.date}
                <span class="patch-type ${patch.type}">${getTypeLabel(patch.type)}</span>
            </div>
            <div class="patch-note-actions">
                <button class="action-btn edit-btn" onclick="editPatch(${patch.id})">✏️ Éditer</button>
                <button class="action-btn delete-btn" onclick="deletePatch(${patch.id})">🗑️ Supprimer</button>
            </div>
        `;
        container.appendChild(div);
    });
}

function getTypeLabel(type) {
    const labels = {
        'major': 'Majeure',
        'minor': 'Mineure',
        'hotfix': 'Hotfix'
    };
    return labels[type] || 'Mineure';
}

function editPatch(id) {
    const patchNotes = JSON.parse(localStorage.getItem('movieRoleplayPatchNotes') || '[]');
    const patch = patchNotes.find(p => p.id === id);
    
    if (patch) {
        document.getElementById('patchVersion').value = patch.version;
        document.getElementById('patchType').value = patch.type;
        document.getElementById('patchAdditions').value = patch.additions || '';
        document.getElementById('patchModifications').value = patch.modifications || '';
        document.getElementById('patchRemovals').value = patch.removals || '';
        document.getElementById('patchLogs').value = patch.logs || '';
        
        document.getElementById('formTitle').textContent = 'Modifier la Patch-Note';
        patchForm.style.display = 'block';
        
        // Store the ID being edited
        patchForm.dataset.editingId = id;
    }
}

function deletePatch(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette patch-note ?')) {
        const patchNotes = JSON.parse(localStorage.getItem('movieRoleplayPatchNotes') || '[]');
        const filtered = patchNotes.filter(p => p.id !== id);
        localStorage.setItem('movieRoleplayPatchNotes', JSON.stringify(filtered));
        loadAdminPatchList();
        loadDashboardData();
    }
}

// Override form submit for edit mode
patchNoteForm.addEventListener('submit', (e) => {
    if (patchForm.dataset.editingId) {
        e.preventDefault();
        
        const id = parseInt(patchForm.dataset.editingId);
        const patchNotes = JSON.parse(localStorage.getItem('movieRoleplayPatchNotes') || '[]');
        const index = patchNotes.findIndex(p => p.id === id);
        
        if (index !== -1) {
            patchNotes[index] = {
                ...patchNotes[index],
                version: document.getElementById('patchVersion').value,
                type: document.getElementById('patchType').value,
                additions: document.getElementById('patchAdditions').value,
                modifications: document.getElementById('patchModifications').value,
                removals: document.getElementById('patchRemovals').value,
                logs: document.getElementById('patchLogs').value
            };
            
            localStorage.setItem('movieRoleplayPatchNotes', JSON.stringify(patchNotes));
            delete patchForm.dataset.editingId;
            patchForm.style.display = 'none';
            patchNoteForm.reset();
            loadAdminPatchList();
            loadDashboardData();
            alert('Patch-Note modifiée avec succès !');
        }
    }
});

// TXAdmin Integration
document.getElementById('connectTxadmin').addEventListener('click', () => {
    const url = document.getElementById('txadminUrl').value;
    if (url) {
        localStorage.setItem('movieRoleplayTxadminUrl', url);
        document.getElementById('settingsTxadminUrl').value = url;
        connectTxadmin(url);
    }
});

function connectTxadmin(url) {
    const iframe = document.getElementById('txadminFrame');
    const placeholder = document.querySelector('.txadmin-placeholder');
    
    if (url) {
        iframe.src = url;
        iframe.style.display = 'block';
        placeholder.style.display = 'none';
    }
}

// Logs Management
document.getElementById('refreshLogs').addEventListener('click', () => {
    // In production, this would fetch logs from your server
    const logsContent = document.getElementById('logsContent');
    logsContent.innerHTML = `
        <div class="log-entry info">
            <span class="log-time">${new Date().toLocaleString()}</span>
            <span class="log-type">INFO</span>
            <span class="log-message">Logs rafraîchis manuellement</span>
        </div>
    `;
});

// Settings Save
document.querySelectorAll('.settings-section .btn-primary').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const section = e.target.closest('.settings-section');
        
        if (section.querySelector('h3').textContent.includes('Discord')) {
            const botToken = document.getElementById('discordBotToken').value;
            const clientId = document.getElementById('discordClientId').value;
            const channelId = document.getElementById('discordChannelId').value;
            
            localStorage.setItem('movieRoleplayDiscordBotToken', botToken);
            localStorage.setItem('movieRoleplayDiscordClientId', clientId);
            localStorage.setItem('movieRoleplayDiscordChannelId', channelId);
        } else if (section.querySelector('h3').textContent.includes('TXAdmin')) {
            const txadminUrl = document.getElementById('settingsTxadminUrl').value;
            const apiKey = document.getElementById('txadminApiKey').value;
            
            localStorage.setItem('movieRoleplayTxadminUrl', txadminUrl);
            localStorage.setItem('movieRoleplayTxadminApiKey', apiKey);
        }
        
        alert('Paramètres sauvegardés !');
    });
});

// Send to Discord Bot (Mock function - in production, this would call your bot API)
function sendToDiscordBot(patch) {
    const channelId = localStorage.getItem('movieRoleplayDiscordChannelId');
    const botToken = localStorage.getItem('movieRoleplayDiscordBotToken');
    
    console.log('Sending patch note to Discord bot:', patch);
    console.log('Channel ID:', channelId);
    
    // In production, you would make an API call to your Discord bot
    // Example:
    // fetch('YOUR_BOT_API_ENDPOINT', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //         'Authorization': botToken
    //     },
    //     body: JSON.stringify({
    //         channelId: channelId,
    //         patch: patch
    //     })
    // });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
});

console.log('Admin panel loaded successfully! 🔧');
