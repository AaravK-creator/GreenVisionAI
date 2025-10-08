// Function to switch between sections
function showSection(sectionId) {
    const sections = document.querySelectorAll('main section');
    sections.forEach(sec => sec.style.display = 'none'); // hide all
    document.getElementById(sectionId).style.display = 'block'; // show selected
}

// Initialize - show home section by default
document.addEventListener('DOMContentLoaded', () => {
    showSection('home');
});

// Handle contact form submission (optional)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Message sent! We will contact you soon.');
        contactForm.reset();
    });
}
