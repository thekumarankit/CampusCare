/**
 * Campus Care - Admin Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // Only run if on admin page
    if (window.location.pathname.includes('admin')) {
        initAdminDashboard();
        
        // Setup assign rector form
        document.getElementById('assign-rector-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('rector-name').value;
            const floor = document.getElementById('rector-floor').value;
            
            assignRector(name, floor);
            
            // Reset form
            this.reset();
            
            // Refresh UI
            initAdminDashboard();
        });

        // Setup filter
        document.getElementById('issue-floor-filter').addEventListener('change', function() {
            renderAdminTable(this.value);
        });
    }
});

function initAdminDashboard() {
    renderAdminStats();
    renderRectorsList();
    renderAdminTable();
}

function renderAdminStats() {
    const issues = getIssues();
    const rectors = getRectors();
    
    document.getElementById('stat-total').innerText = issues.length;
    document.getElementById('stat-pending').innerText = issues.filter(i => i.status === 'pending').length;
    document.getElementById('stat-rectors').innerText = rectors.length;
}

function renderRectorsList() {
    const listContainer = document.getElementById('rector-list-container');
    const rectors = getRectors();
    
    if (rectors.length === 0) {
        listContainer.innerHTML = '<li style="text-align: center; padding: 1rem; color: #777;">No rectors assigned yet.</li>';
        return;
    }
    
    listContainer.innerHTML = rectors.map(rector => `
        <li class="rector-item">
            <div class="rector-info">
                <span class="rector-name">${rector.name}</span>
                <span class="rector-floor">Assigned to: Floor ${rector.floor}</span>
            </div>
            <button class="btn-remove" onclick="removeRector('${rector.id}')" title="Remove Assignment">
                <i class="fas fa-trash-alt"></i>
            </button>
        </li>
    `).join('');
}

function renderAdminTable(floorFilter = 'all') {
    const container = document.getElementById('admin-issues-list');
    let issues = getIssues().sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    if (floorFilter !== 'all') {
        issues = issues.filter(issue => issue.floor === floorFilter);
    }
    
    if (issues.length === 0) {
        container.innerHTML = `<tr><td colspan="5" style="text-align: center; padding: 2rem; color: #777;">No issues found${floorFilter !== 'all' ? ` for Floor ${floorFilter}` : ''}.</td></tr>`;
        return;
    }

    container.innerHTML = issues.map(issue => `
        <tr>
            <td>
                <strong>${issue.title}</strong>
                <br><span style="font-size: 0.8em; color: gray;">${formatDate(issue.timestamp)}</span>
            </td>
            <td>${issue.category}</td>
            <td>
                <strong>Fl: ${issue.floor || 'N/A'}</strong> | Rm: ${issue.room}
            </td>
            <td>
                <span class="status-badge status-${issue.status}">${issue.status}</span>
            </td>
            <td>${issue.reporterName}</td>
        </tr>
    `).join('');
}

// Global functions for inline event handlers
window.removeRector = function(id) {
    if(confirm('Are you sure you want to remove this rector assignment?')) {
        deleteRector(id);
        initAdminDashboard();
    }
}
