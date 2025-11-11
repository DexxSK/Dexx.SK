// --- Logika pre mobilnú navigáciu ---
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links li a');

// Otvorenie/zatvorenie menu po kliknutí na hamburger ikonu
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    // Zmena ikony (hamburger na X)
    const icon = menuToggle.querySelector('i');
    if (navLinks.classList.contains('open')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Automatické zatvorenie menu po kliknutí na link (na mobile)
navItems.forEach(item => {
    item.addEventListener('click', () => {
        if (navLinks.classList.contains('open')) {
            navLinks.classList.remove('open');
            // Vrátenie ikony na hamburger po zatvorení
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});