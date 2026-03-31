// Profile Management JavaScript

// Profile data key for localStorage
const PROFILE_KEY = 'userProfile';
const LOGGED_IN_USER_KEY = 'loggedInUser';

// Load saved profile data into the edit form
function loadProfileData() {
    const form = document.getElementById('profile-form');
    if (!form) return;

    // Try to get profile from localStorage
    let profileData = localStorage.getItem(PROFILE_KEY);
    
    // If no profile saved, try to get from loggedInUser
    if (!profileData) {
        const loggedInUser = localStorage.getItem(LOGGED_IN_USER_KEY);
        if (loggedInUser) {
            const user = JSON.parse(loggedInUser);
            profileData = {
                fullName: user.name || user.fullName || '',
                email: user.email || '',
                phone: user.phone || '',
                address: user.address || ''
            };
        }
    } else {
        profileData = JSON.parse(profileData);
    }

    // Populate form fields if data exists
    if (profileData) {
        document.getElementById('fullName').value = profileData.fullName || '';
        document.getElementById('email').value = profileData.email || '';
        document.getElementById('phone').value = profileData.phone || '';
        document.getElementById('address').value = profileData.address || '';
    }
}

// Save profile data when clicking Save Changes
function saveProfileData(event) {
    event.preventDefault();

    // Get form values
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();

    // Validate required fields
    if (!fullName || !email) {
        alert('Please fill in all required fields (Full Name and Email)');
        return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }

    // Create profile object
    const profileData = {
        fullName: fullName,
        email: email,
        phone: phone,
        address: address,
        updatedAt: new Date().toISOString()
    };

    // Save to localStorage
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profileData));

    // Also update the loggedInUser if exists
    const loggedInUser = localStorage.getItem(LOGGED_IN_USER_KEY);
    if (loggedInUser) {
        const user = JSON.parse(loggedInUser);
        user.name = fullName;
        user.email = email;
        user.phone = phone;
        user.address = address;
        localStorage.setItem(LOGGED_IN_USER_KEY, JSON.stringify(user));
    }

    // Show success message
    const successMessage = document.getElementById('success-message');
    if (successMessage) {
        successMessage.classList.add('show');
        
        // Hide success message after 3 seconds
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 3000);
    }

    // Optional: Redirect to home page after successful save
    setTimeout(() => {
        // window.location.href = 'index.html';
    }, 1500);
}

// Logout function - clear user login data and redirect
function handleLogout() {
    // Clear user login data from localStorage
    localStorage.removeItem(LOGGED_IN_USER_KEY);
    localStorage.removeItem(PROFILE_KEY);
    
    // Redirect to login page
    window.location.href = 'login.html';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Load profile data into form
    loadProfileData();

    // Add form submit handler
    const form = document.getElementById('profile-form');
    if (form) {
        form.addEventListener('submit', saveProfileData);
    }
});

