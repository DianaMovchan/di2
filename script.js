/**
 * 3-Column Preview Card Component
 * Interactive functionality and event handling
 */

// Get all buttons
const buttons = document.querySelectorAll('.card__button');

// Add event listeners to all buttons
buttons.forEach(button => {
    // Click handler
    button.addEventListener('click', (e) => {
        handleButtonClick(e, button);
    });

    // Keyboard navigation (Enter and Space)
    button.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleButtonClick(e, button);
        }
    });
});

/**
 * Handle button click/activation
 * @param {Event} event - The event object
 * @param {HTMLElement} button - The button element
 */
function handleButtonClick(event, button) {
    // Get the card type from button class
    const cardType = button.className.split('--')[1];
    
    // Log interaction (can be replaced with actual API call)
    console.log(`User clicked Learn More for ${cardType.toUpperCase()}`);
    
    // Add visual feedback
    button.classList.add('active');
    
    // Remove visual feedback after animation
    setTimeout(() => {
        button.classList.remove('active');
    }, 300);
    
    // Optional: Show a message or navigate
    // window.location.href = `/${cardType}`;
}

/**
 * Add smooth scroll behavior
 */
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll polyfill for older browsers
    if (!('scrollBehavior' in document.documentElement.style)) {
        document.documentElement.style.scrollBehavior = 'smooth';
    }
    
    console.log('3-Column Preview Card Component loaded successfully');
});

/**
 * Utility function to check if element is in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Add animation when cards enter viewport
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease-in-out, transform 0.5s ease-in-out';
    observer.observe(card);
});
