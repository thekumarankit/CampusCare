document.addEventListener('DOMContentLoaded', () => {
    initReportForm();
});

// Implementation: Report Form
function initReportForm() {
    const form = document.querySelector('#report-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = document.getElementById('issue-title').value;
        const category = document.getElementById('issue-category').value;
        const floor = document.getElementById('issue-floor') ? document.getElementById('issue-floor').value : '';
        const room = document.getElementById('room-number').value;
        const description = document.getElementById('issue-desc').value;

        if (!title || !category || !room || !floor) {
            alert('Please fill in all required fields.');
            return;
        }

        const issue = {
            title,
            category,
            floor,
            room,
            description,
            reporterName: 'Student' // Hardcoded for demo
        };

        reportIssue(issue);
        alert('Issue reported successfully!');
        window.location.href = 'track.html';
    });
}
