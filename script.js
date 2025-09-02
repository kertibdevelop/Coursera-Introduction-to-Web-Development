// Filter feature for Projects section
document.addEventListener('DOMContentLoaded', function() {
    const filterInput = document.getElementById('project-filter');
    const projectCards = document.querySelectorAll('.project-card');
    if (filterInput) {
        filterInput.addEventListener('input', function() {
            const filterValue = filterInput.value.toLowerCase();
            projectCards.forEach(card => {
                const title = card.getAttribute('data-title').toLowerCase();
                if (title.includes(filterValue)) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
});
// script.js
// Add your JavaScript code here

console.log('script.js loaded');

function toggleNavMenu() {
    console.log("toggleNavMenu called");
    const navMenu = document.querySelector('nav ul');
    if (navMenu) {
        navMenu.classList.toggle('visible');
    }
}

// Example: Attach to hamburger icon
const hamburger = document.getElementById('hamburger');
if (hamburger) {
    hamburger.addEventListener('click', toggleNavMenu);
}

// Lightbox effect for project images
const projectImages = document.querySelectorAll('.project-img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

projectImages.forEach(img => {
    img.addEventListener('click', function() {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.style.display = 'flex';
    });
});

if (lightboxClose) {
    lightboxClose.addEventListener('click', function() {
        lightbox.style.display = 'none';
        lightboxImg.src = '';
    });
}

// Close lightbox when clicking outside the image
if (lightbox) {
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
            lightboxImg.src = '';
        }
    });
}

// Contact form validation
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    const nameInput = contactForm.querySelector('#name');
    const emailInput = contactForm.querySelector('#email');
    const messageInput = contactForm.querySelector('#message');

    function showError(input, message) {
        let error = input.nextElementSibling;
        if (!error || !error.classList.contains('input-error')) {
            error = document.createElement('span');
            error.className = 'input-error';
            input.parentNode.insertBefore(error, input.nextSibling);
        }
        error.textContent = message;
        input.classList.add('error');
    }

    function clearError(input) {
        let error = input.nextElementSibling;
        if (error && error.classList.contains('input-error')) {
            error.textContent = '';
        }
        input.classList.remove('error');
    }

    function validateName() {
        if (!nameInput.value.trim()) {
            showError(nameInput, 'Name is required.');
            return false;
        }
        clearError(nameInput);
        return true;
    }

    function validateEmail() {
        const email = emailInput.value.trim();
        const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
        if (!email) {
            showError(emailInput, 'Email is required.');
            return false;
        } else if (!emailPattern.test(email)) {
            showError(emailInput, 'Please enter a valid email address.');
            return false;
        }
        clearError(emailInput);
        return true;
    }

    function validateMessage() {
        if (!messageInput.value.trim()) {
            showError(messageInput, 'Message is required.');
            return false;
        }
        clearError(messageInput);
        return true;
    }

    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    messageInput.addEventListener('input', validateMessage);

    contactForm.addEventListener('submit', function(e) {
        let valid = true;
        if (!validateName()) valid = false;
        if (!validateEmail()) valid = false;
        if (!validateMessage()) valid = false;
        if (!valid) {
            e.preventDefault();
        }
    });
}
