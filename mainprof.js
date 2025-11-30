// Get the current logged-in user from localStorage
const user = JSON.parse(localStorage.getItem('currentUser'));

// If user exists, display info
if (user) {
    document.getElementById('userName').textContent = user.name;

    document.getElementById('userRoleValue').textContent = user.role;
    document.getElementById('userGenderValue').textContent = user.gender;
    document.getElementById('userSkinValue').textContent = user.Skin || 'N/A';
} else {
    window.location.href = 'profile.html';
}

// Logout functionality
document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    window.location.href = 'profile.html';
});