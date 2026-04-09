document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get selected role
    const role = document.querySelector('input[name="userRole"]:checked').value;
    
    // Simple redirect logic without validation for demo purposes
    if (role === 'hostler') {
        window.location.href = 'index.html';
    } else if (role === 'rector') {
        window.location.href = '../rector/index.html';
    } else if (role === 'admin') {
        window.location.href = '../admin/index.html';
    }
});
