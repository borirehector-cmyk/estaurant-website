/* ==================== HAMBURGER MENU ==================== */

// Get hamburger button and nav menu elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// Toggle hamburger menu on click
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a nav link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-wrapper')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

/* ==================== MENU FILTERING ==================== */

// Get all filter buttons and menu items
const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');

// Add click event to each filter button
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Get the filter value
        const filterValue = button.getAttribute('data-filter');
        
        // Filter menu items
        menuItems.forEach(item => {
            if (filterValue === 'all') {
                // Show all items
                item.classList.remove('hidden');
                item.style.display = 'block';
            } else {
                // Show only items matching the filter
                const itemCategory = item.getAttribute('data-category');
                if (itemCategory === filterValue) {
                    item.classList.remove('hidden');
                    item.style.display = 'block';
                } else {
                    item.classList.add('hidden');
                    item.style.display = 'none';
                }
            }
        });
    });
});

/* ==================== CONTACT FORM ==================== */

// Get contact form element
const contactForm = document.getElementById('contactForm');

// Add submit event listener to form
contactForm.addEventListener('submit', (e) => {
    // Prevent default form submission
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Simple validation
    if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
        alert('Please fill in all fields');
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Show success message
    alert(`Thank you ${name}! Your message has been sent successfully. We'll get back to you soon.`);
    
    // Reset form
    contactForm.reset();
    
    // Note: In a real application, you would send this data to a server using:
    // fetch('/api/contact', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ name, email, message })
    // })
});

/* ==================== SMOOTH SCROLLING ==================== */

// Smooth scroll is already handled by CSS (scroll-behavior: smooth)
// But we can add additional animation for scroll-triggered elements

// Function to check if element is in viewport
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom >= 0
    );
}

// Function to add fade-in animation to elements
function addFadeInAnimation() {
    const elements = document.querySelectorAll('.menu-item, .gallery-item, .info-item');
    
    elements.forEach(element => {
        if (isElementInViewport(element)) {
            element.style.opacity = '1';
            element.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}

// Trigger animation on scroll
window.addEventListener('scroll', addFadeInAnimation);

// Trigger animation on load
window.addEventListener('load', addFadeInAnimation);

/* ==================== PAGE SCROLL ANIMATION ==================== */

// Add animation class to elements as they come into view
document.addEventListener('DOMContentLoaded', () => {
    // Add intersection observer for better performance
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all menu items and gallery items
    document.querySelectorAll('.menu-item, .gallery-item').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});

/* ==================== NAVBAR BACKGROUND ON SCROLL ==================== */

// Get header element
const header = document.querySelector('.header');

// Add background on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    }
});

/* ==================== IMAGE FALLBACK HANDLING ==================== */

// Setup image fallback handlers for graceful degradation
function setupImageFallbacks() {
    const menuImages = document.querySelectorAll('.menu-image img');
    
    menuImages.forEach(img => {
        // Handle image load errors
        img.addEventListener('error', function(e) {
            console.warn(`Image failed to load: ${this.src}, displaying fallback for: ${this.alt}`);
            
            // Create SVG fallback with the image alt text
            const svgString = `<svg class="placeholder-svg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
                <rect fill="#f0f0f0" width="400" height="300"/>
                <text x="50%" y="50%" font-family="Arial" font-size="24" fill="#999" text-anchor="middle" dominant-baseline="middle">${this.alt}</text>
            </svg>`;
            
            // Replace img with SVG
            this.outerHTML = svgString;
        });
        
        // Track successful loads
        img.addEventListener('load', function(e) {
            console.log(`Image loaded successfully: ${this.src}`);
        });
    });
}

// Initialize image fallbacks when DOM is ready
document.addEventListener('DOMContentLoaded', setupImageFallbacks);

// Also setup fallbacks on page load in case some images load after
window.addEventListener('load', setupImageFallbacks);

/* ==================== UTILITY FUNCTIONS ==================== */

// Log when page loads
console.log('%cHector Kitchen Website Loaded! 🍽️', 'font-size: 20px; color: #FF6B35; font-weight: bold;');
