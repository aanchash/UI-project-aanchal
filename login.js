document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const voyagerId = document.getElementById('voyagerId').value.trim();
    const password = document.getElementById('password').value;

    if (!voyagerId || !password) {
        showError('Please enter both Voyager ID and Password.', 'login-error');
        return;
    }

    clearError('login-error');

    // Check network connectivity before attempting login
    if (!navigator.onLine) {
        showError('Network connection is unavailable. Please check your internet connection.', 'login-error');
        return;
    }

    // Check if voyagerId contains '@', if not append domain
    let email = voyagerId;
    if (!voyagerId.includes('@')) {
        email = voyagerId + '@cruiseship.com';
    }

    firebase.auth().signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
            redirectToDashboard();
        })
        .catch((error) => {
            if (error.code === 'auth/network-request-failed') {
                showError('Network error: Please check your internet connection and try again.', 'login-error');
            } else {
                showError('Login failed: ' + error.message, 'login-error');
            }
        });
});
