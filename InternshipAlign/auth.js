// Authentication functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize users storage if not exists
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }

    // Create test/dummy accounts for easy testing
    initializeTestAccounts();

    // Get current page
    const currentPage = window.location.pathname.split('/').pop();

    // Signup Form Handler
    if (currentPage === 'signup.html' || currentPage.includes('signup')) {
        const signupForm = document.getElementById('signupForm');
        const passwordInput = document.getElementById('password');
        const confirmPasswordInput = document.getElementById('confirmPassword');
        const passwordMatchError = document.getElementById('passwordMatchError');

        // Real-time password matching validation
        confirmPasswordInput.addEventListener('input', function() {
            if (confirmPasswordInput.value !== passwordInput.value) {
                passwordMatchError.style.display = 'block';
                confirmPasswordInput.setCustomValidity('Passwords do not match');
            } else {
                passwordMatchError.style.display = 'none';
                confirmPasswordInput.setCustomValidity('');
            }
        });

        passwordInput.addEventListener('input', function() {
            if (confirmPasswordInput.value && confirmPasswordInput.value !== passwordInput.value) {
                passwordMatchError.style.display = 'block';
                confirmPasswordInput.setCustomValidity('Passwords do not match');
            } else {
                passwordMatchError.style.display = 'none';
                confirmPasswordInput.setCustomValidity('');
            }
        });

        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            // Validate passwords match
            if (password !== confirmPassword) {
                showAlert('Passwords do not match!', 'error');
                return;
            }

            // Get existing users
            const users = JSON.parse(localStorage.getItem('users'));

            // Check if user already exists
            if (users.find(user => user.email === email)) {
                showAlert('Email already registered! Please login instead.', 'error');
                return;
            }

            // Create new user
            const newUser = {
                email: email,
                password: password,
                createdAt: new Date().toISOString()
            };

            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('currentUser', email);

            showAlert('Sign up successful! Redirecting to personal details...', 'success');
            
            setTimeout(() => {
                window.location.href = 'personal-details.html';
            }, 1500);
        });
    }

    // Login Form Handler
    if (currentPage === 'login.html' || currentPage.includes('login')) {
        const loginForm = document.getElementById('loginForm');

        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            // Get users
            const users = JSON.parse(localStorage.getItem('users'));

            // Find user
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                localStorage.setItem('currentUser', email);
                showAlert('Login successful! Redirecting to dashboard...', 'success');
                
                // After login, always redirect to dashboard (not forms)
                // Forms are only shown for new users after signup
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            } else {
                showAlert('Invalid email or password!', 'error');
            }
        });
    }
});

// Show alert message (available globally)
function showAlert(message, type) {
    let alertContainer = document.getElementById('alertContainer');
    
    // Create alert container if it doesn't exist
    if (!alertContainer) {
        alertContainer = document.createElement('div');
        alertContainer.id = 'alertContainer';
        const form = document.querySelector('form');
        const container = document.querySelector('.form-container');
        if (form && form.parentElement) {
            form.parentElement.insertBefore(alertContainer, form);
        } else if (container) {
            container.insertBefore(alertContainer, container.firstChild);
        } else {
            // Fallback: just use alert
            alert(message);
            return;
        }
    }

    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    alertContainer.innerHTML = '';
    alertContainer.appendChild(alertDiv);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (alertDiv.parentElement) {
            alertDiv.remove();
        }
    }, 5000);
}

// Check if user is logged in
function checkAuth() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Initialize test accounts for demo/testing
function initializeTestAccounts() {
    const users = JSON.parse(localStorage.getItem('users'));
    
    // Test accounts
    const testAccounts = [
        { email: 'test@example.com', password: 'test123' },
        { email: 'student@college.edu', password: 'student123' },
        { email: 'demo@placement.com', password: 'demo123' }
    ];

    // Add test accounts if they don't exist
    testAccounts.forEach(testAccount => {
        if (!users.find(u => u.email === testAccount.email)) {
            users.push({
                email: testAccount.email,
                password: testAccount.password,
                createdAt: new Date().toISOString(),
                isTestAccount: true
            });
        }
    });

    localStorage.setItem('users', JSON.stringify(users));
}

// Get test account credentials (for display)
function getTestAccounts() {
    return [
        { email: 'test@example.com', password: 'test123' },
        { email: 'student@college.edu', password: 'student123' },
        { email: 'demo@placement.com', password: 'demo123' }
    ];
}

// Redirect to next incomplete form based on user progress
function redirectToNextForm(userData) {
    // Check if user selected "No" for placement willingness
    if (userData.personalDetails && userData.personalDetails.placementWillingness === 'no') {
        // User selected no placement - redirect to dashboard
        window.location.href = 'dashboard.html';
        return;
    }

    // Normal flow for users who want placement
    // Check each form section in order
    if (!userData.personalDetails) {
        window.location.href = 'personal-details.html';
    } else if (!userData.marksheets) {
        window.location.href = 'marksheet-upload.html';
    } else if (!userData.certifications) {
        window.location.href = 'certification.html';
    } else if (userData.internships === undefined || userData.internships === null) {
        // User hasn't visited internship page yet
        window.location.href = 'internship.html';
    } else if (userData.workExperience === undefined || userData.workExperience === null) {
        // User hasn't visited work experience page yet
        window.location.href = 'work-experience.html';
    } else if (!userData.internalTraining) {
        window.location.href = 'internal-training.html';
    } else {
        // All forms completed
        window.location.href = 'dashboard.html';
    }
}

