// Form handler utility functions

// Show alert message (can be used across pages)
function showAlert(message, type) {
    const alertContainer = document.getElementById('alertContainer');
    if (!alertContainer) {
        // Create alert container if it doesn't exist
        const container = document.createElement('div');
        container.id = 'alertContainer';
        const form = document.querySelector('form');
        if (form) {
            form.insertBefore(container, form.firstChild);
        }
        return;
    }

    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    alertContainer.innerHTML = '';
    alertContainer.appendChild(alertDiv);

    // Auto remove after 5 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validate URL
function validateURL(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

// Validate phone number
function validatePhone(phone) {
    return /^[0-9]{10}$/.test(phone);
}

// Get user data from localStorage
function getUserData() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) return null;
    
    return JSON.parse(localStorage.getItem(`userData_${currentUser}`) || '{}');
}

// Save user data to localStorage
function saveUserData(data) {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) return false;
    
    const existingData = getUserData() || {};
    const updatedData = { ...existingData, ...data };
    localStorage.setItem(`userData_${currentUser}`, JSON.stringify(updatedData));
    return true;
}

