// =================================================
// -------------------- script.js ------------------
// =================================================

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Hamburger Menu Toggle Functionality
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('.mobile-nav a'); // All links in the mobile menu

    // Toggle the mobile menu when the hamburger icon is clicked
    if (hamburgerBtn && mobileMenu) {
        hamburgerBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
        });
    }

    // Close the mobile menu when any navigation link is clicked (UX improvement)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('open')) {
                mobileMenu.classList.remove('open');
            }
        });
    });

    // 2. Home Section Photo Transition Animation
    const myPhoto = document.getElementById('my-photo');
    
    // Add the 'show' class after a brief delay to trigger the CSS transition
    // This ensures the page is parsed and the transition CSS is ready.
    if (myPhoto) {
        setTimeout(() => {
            myPhoto.classList.add('show');
        }, 100); 
    }
});