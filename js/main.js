/**
 * Campus Care - Core Application Logic
 * Uses localStorage to simulate a database.
 */

const STORAGE_KEY = 'campus_care_issues';

// Utility: Generate unique ID
function generateId() {
    return '_' + Math.random().toString(36).substr(2, 9);
}

// Utility: Get Date String
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Data: Get all issues
function getIssues() {
    const issues = localStorage.getItem(STORAGE_KEY);
    return issues ? JSON.parse(issues) : [];
}

// Data: Save an issue
function reportIssue(issueData) {
    const issues = getIssues();
    const newIssue = {
        id: generateId(),
        timestamp: new Date().toISOString(),
        status: 'pending', // pending, in-progress, resolved
        ...issueData
    };
    issues.push(newIssue);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(issues));
    return newIssue;
}

// Data: Update issue status (For Warden)
function updateIssueStatus(id, newStatus) {
    const issues = getIssues();
    const index = issues.findIndex(issue => issue.id === id);
    if (index !== -1) {
        issues[index].status = newStatus;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(issues));
        return true;
    }
    return false;
}

// Data: Count stats
function getStats(floorFilter = null) {
    let issues = getIssues();
    
    if (floorFilter) {
        issues = issues.filter(i => i.floor === String(floorFilter));
    }
    
    return {
        total: issues.length,
        pending: issues.filter(i => i.status === 'pending').length,
        inProgress: issues.filter(i => i.status === 'in-progress').length,
        resolved: issues.filter(i => i.status === 'resolved').length
    };
}

// Data: Manage Rectors
function getRectors() {
    const rectors = localStorage.getItem('campus_care_rectors');
    return rectors ? JSON.parse(rectors) : [];
}

function assignRector(name, floor) {
    const rectors = getRectors();
    // Remove existing rector for this floor if any
    const filteredRectors = rectors.filter(r => r.floor !== floor);
    filteredRectors.push({ id: generateId(), name, floor: String(floor) });
    localStorage.setItem('campus_care_rectors', JSON.stringify(filteredRectors));
}

function deleteRector(id) {
    const rectors = getRectors();
    const filteredRectors = rectors.filter(r => r.id !== id);
    localStorage.setItem('campus_care_rectors', JSON.stringify(filteredRectors));
}

function getRectorByFloor(floor) {
    const rectors = getRectors();
    return rectors.find(r => String(r.floor) === String(floor));
}

// UI: Initialize Pages
document.addEventListener('DOMContentLoaded', () => {
    // Determine current page type
    const path = window.location.pathname;

    // Mobile Navigation Toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Profile Dropdown Toggle
    const userProfile = document.getElementById('user-profile');
    const profileDropdown = document.getElementById('profile-dropdown');
    if (userProfile && profileDropdown) {
        userProfile.addEventListener('click', (e) => {
            e.stopPropagation();
            profileDropdown.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!userProfile.contains(e.target)) {
                profileDropdown.classList.remove('active');
            }
        });
    }

    if (path.includes('warden') || path.includes('rector')) {
        initWardenDashboard();
    }
});


// Implementation: Warden Dashboard
function initWardenDashboard() {
    const container = document.getElementById('warden-issues-list');
    const statsContainer = document.getElementById('warden-stats');
    
    // For demo purposes, let's assume the logged-in rector is assigned to floor 1 if not set in session.
    // In a real app, this comes from the current user's session data.
    // Here, we'll try to get it from a simulated session or just default to '1'.
    let currentRectorFloor = sessionStorage.getItem('current_rector_floor');
    
    // If no session, try to find a rector, or default to 1.
    if (!currentRectorFloor) {
        const rectors = getRectors();
        if (rectors.length > 0) {
            currentRectorFloor = rectors[0].floor;
        } else {
             currentRectorFloor = '1'; // Fallback
        }
        sessionStorage.setItem('current_rector_floor', currentRectorFloor);
    }
    
    const floorInfoDisplay = document.getElementById('rector-floor-display');
    if (floorInfoDisplay) {
        floorInfoDisplay.innerText = `Floor ${currentRectorFloor}`;
    }

    if (statsContainer) {
        const stats = getStats(currentRectorFloor); // Pass floor to getStats
        document.getElementById('stat-total').innerText = stats.total;
        document.getElementById('stat-pending').innerText = stats.pending;
        document.getElementById('stat-progress').innerText = stats.inProgress;
        document.getElementById('stat-resolved').innerText = stats.resolved;
    }

    if (container) {
        renderWardenTable(currentRectorFloor);
    }
}

function renderWardenTable(floor) {
    const container = document.getElementById('warden-issues-list');
    if (!container) return;

    let issues = getIssues().sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    // Filter issues by the rector's floor
    if (floor) {
        issues = issues.filter(issue => issue.floor === String(floor));
    }

    if (issues.length === 0) {
        container.innerHTML = `<tr><td colspan="4" style="text-align: center; padding: 2rem; color: var(--text-muted);">No issues found for Floor ${floor}</td></tr>`;
        return;
    }

    container.innerHTML = issues.map(issue => `
        <tr>
            <td>
                <strong>${issue.title}</strong>
                <br><span style="font-size: 0.8em; color: gray;">Rm: ${issue.room} | Fl: ${issue.floor || 'N/A'} | ${issue.reporterName}</span>
            </td>
            <td>${issue.category}</td>
            <td>
                <span class="status-badge status-${issue.status}">${issue.status}</span>
            </td>
            <td>
                <select onchange="changeStatus('${issue.id}', this.value)" style="padding: 0.3rem; border-radius: 0.3rem; border: 1px solid #ddd;">
                    <option value="pending" ${issue.status === 'pending' ? 'selected' : ''}>Pending</option>
                    <option value="in-progress" ${issue.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
                    <option value="resolved" ${issue.status === 'resolved' ? 'selected' : ''}>Resolved</option>
                </select>
            </td>
        </tr>
    `).join('');
}

// Global scope for HTML access
window.changeStatus = function (id, status) {
    updateIssueStatus(id, status);
    // Refresh UI depending on the page
    if (window.location.pathname.includes('admin')) {
        if (typeof initAdminDashboard === 'function') initAdminDashboard();
    } else {
        initWardenDashboard(); // Refresh UI for Rector
    }
};


