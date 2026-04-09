document.addEventListener('DOMContentLoaded', () => {
    initHomeReportForm();
});

// Implementation: Home Report Form
function initHomeReportForm() {
    const form = document.querySelector('#home-report-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = document.getElementById('home-issue-title').value;
        const category = document.getElementById('home-issue-category').value;
        const floor = document.getElementById('home-issue-floor') ? document.getElementById('home-issue-floor').value : '';
        const room = document.getElementById('home-room-number').value;
        const description = document.getElementById('home-issue-desc').value;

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
