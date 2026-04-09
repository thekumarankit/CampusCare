document.addEventListener('DOMContentLoaded', () => {
    initTrackPage();
});

// Implementation: Track Page (Student)
function initTrackPage() {
    const container = document.getElementById('issues-list');
    if (!container) return;

    const issues = getIssues();

    if (issues.length === 0) {
        container.innerHTML = '<tr><td colspan="5" style="text-align:center;">No issues reported yet.</td></tr>';
        return;
    }

    // Sort by newest first
    issues.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    container.innerHTML = issues.map(issue => `
        <tr>
            <td>
                <div style="font-weight: 600;">${issue.title}</div>
                <div style="font-size: 0.8rem; color: #6b7280;">ID: ${issue.id} | Fl: ${issue.floor || 'N/A'} | Rm: ${issue.room}</div>
            </td>
            <td>${issue.category}</td>
            <td>${formatDate(issue.timestamp)}</td>
            <td>
                <span class="status-badge status-${issue.status}">
                    ${issue.status.replace('-', ' ')}
                </span>
            </td>
            <td>
                <button class="btn btn-sm" style="color: var(--primary-color);" onclick="alert('Details: ${issue.description || 'No details provided.'}')">View</button>
            </td>
        </tr>
    `).join('');
}
