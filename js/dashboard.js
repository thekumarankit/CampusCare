document.addEventListener('DOMContentLoaded', () => {
    updateStudentStatsUI();
});

function updateStudentStatsUI() {
    const stats = getStats();
    
    const liveReports = stats.pending + stats.inProgress;
    
    const elTotal = document.getElementById('student-stat-total');
    const elLive = document.getElementById('student-stat-live');
    const elSolved = document.getElementById('student-stat-solved');
    
    if (elTotal) elTotal.innerText = stats.total;
    if (elLive) elLive.innerText = liveReports;
    if (elSolved) elSolved.innerText = stats.resolved;
}
