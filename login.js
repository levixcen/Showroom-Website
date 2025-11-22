document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    validateForm();
});

function validateForm() {
    // Clear previous errors
    clearErrors();
    // Get form inputs
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();
    const termsAndConditions = document.getElementById('termsAndConditions').checked;

    // Validate each input
    if (username === '') {
        showError('username', 'Username is required');
    }

    if (email === '') {
        showError('email', 'Email is required');
    } else if (!isValidEmail(email)) {
        showError('email', 'Please enter a valid email address');
    }

    if (phone === '') {
        showError('phone', 'Phone number is required');
    } else if (!isValidPhone(phone)) {
        showError('phone', 'Please enter a valid phone number');
    }

    if (password === '') {
        showError('password', 'Password is required');
    } else if (password.length < 8) {
        showError('password', 'Password must be at least 8 characters long');
    }

    if (confirmPassword === '') {
        showError('confirmPassword', 'Please confirm your password');
    } else if (password !== confirmPassword) {
        showError('confirmPassword', 'Passwords do not match');
    }

    if (!termsAndConditions) {
        showError('termsAndConditions', 'You must agree to the terms and services');
    }
}

function clearErrors() {
    const errors = document.querySelectorAll('.error');
    errors.forEach(error => {
        error.textContent = '';
    });
}

function toggleLoginForm() {
    var loginForm = document.getElementById('loginForm');
    if (loginForm.style.display === 'none' || loginForm.style.display === '') {
        loginForm.style.display = 'block';
    } else {
        loginForm.style.display = 'none';
    }
}


// function showError(inputId, errorMessage
