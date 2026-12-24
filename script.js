// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mobile menu toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        if (navLinks.style.display === 'flex') {
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = 'rgba(10, 10, 26, 0.95)';
            navLinks.style.padding = '20px';
            navLinks.style.borderBottom = '1px solid rgba(0, 188, 212, 0.3)';
        }
    });
}

// Add scroll effect to navigation
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 26, 0.95)';
    } else {
        navbar.style.background = 'rgba(10, 10, 26, 0.8)';
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to sections
document.querySelectorAll('.section, .feature-card, .join-card, .patch-note, .rule-card, .step-card, .law-table').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Load patch notes from local storage or use default
function loadPatchNotes() {
    const patchNotesContainer = document.getElementById('patchNotesContainer');
    if (!patchNotesContainer) return;

    const savedNotes = localStorage.getItem('movieRoleplayPatchNotes');
    
    if (savedNotes) {
        const notes = JSON.parse(savedNotes);
        renderPatchNotes(notes);
    }
}

function renderPatchNotes(notes) {
    const container = document.getElementById('patchNotesContainer');
    if (!container) return;

    // Keep the first note (default) and add the rest
    const defaultNote = container.querySelector('.patch-note');
    container.innerHTML = '';
    
    notes.forEach(note => {
        const noteElement = createPatchNoteElement(note);
        container.appendChild(noteElement);
    });
}

function createPatchNoteElement(note) {
    const div = document.createElement('div');
    div.className = 'patch-note';
    
    const typeClass = note.type || 'minor';
    
    div.innerHTML = `
        <div class="patch-header">
            <span class="patch-version">${note.version}</span>
            <span class="patch-date">${note.date}</span>
            <span class="patch-type ${typeClass}">${getTypeLabel(typeClass)}</span>
        </div>
        <div class="patch-content">
            ${note.additions ? `
            <div class="patch-category">
                <h3>📦 Ajouts</h3>
                <ul>
                    ${note.additions.split('\n').filter(a => a.trim()).map(a => `<li>${a}</li>`).join('')}
                </ul>
            </div>` : ''}
            ${note.modifications ? `
            <div class="patch-category">
                <h3>🔧 Modifications</h3>
                <ul>
                    ${note.modifications.split('\n').filter(m => m.trim()).map(m => `<li>${m}</li>`).join('')}
                </ul>
            </div>` : ''}
            ${note.removals ? `
            <div class="patch-category">
                <h3>🗑️ Retraits</h3>
                <ul>
                    ${note.removals.split('\n').filter(r => r.trim()).map(r => `<li>${r}</li>`).join('')}
                </ul>
            </div>` : ''}
            ${note.logs ? `
            <div class="patch-category">
                <h3>📋 Logs Techniques</h3>
                <pre style="background: rgba(0,0,0,0.3); padding: 15px; border-radius: 8px; overflow-x: auto; color: #e0e0e0;">${note.logs}</pre>
            </div>` : ''}
        </div>
    `;
    
    return div;
}

function getTypeLabel(type) {
    const labels = {
        'major': 'Mise à jour Majeure',
        'minor': 'Mise à jour Mineure',
        'hotfix': 'Hotfix'
    };
    return labels[type] || 'Mise à jour';
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadPatchNotes();
});

console.log('Movie Roleplay website loaded successfully! 🚀');
