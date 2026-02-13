const nav = document.querySelector('.main-nav');
const mobileToggle = document.querySelector('.mobile-toggle');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        nav.classList.toggle('open');
    });
}

// Simple Scroll Effect for Header
window.addEventListener('scroll', () => {
    const header = document.querySelector('.site-header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
});

// Add active state to nav items on scroll - REMOVED for Multi-page support
// We now rely on static HTML classes for the active page.


// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.hero-content, .hero-image, .menu-item, .about-section, .contact-section');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    revealElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active', 'reveal');
        } else {
            // Optional: Remove active class to re-animate on scroll up, 
            // but usually for a smooth feel we keep it once revealed.
            element.classList.add('reveal'); // Ensure class is present
        }
    });
};

// Carousel Logic
const initCarousel = () => {
    const slides = document.querySelectorAll('.carousel-slide');
    const nextBtn = document.querySelector('.carousel-btn.next');
    const prevBtn = document.querySelector('.carousel-btn.prev');

    if (!slides.length) return; // Guard clause

    let currentSlide = 0;
    const slideInterval = 5000; // 5 seconds

    const showSlide = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));

        // Handle wrapping
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        slides[currentSlide].classList.add('active');
    };

    const nextSlide = () => {
        showSlide(currentSlide + 1);
    };

    const prevSlide = () => {
        showSlide(currentSlide - 1);
    };

    // Event Listeners
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetTimer();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetTimer();
    });

    // Auto Slide
    let timer = setInterval(nextSlide, slideInterval);

    const resetTimer = () => {
        clearInterval(timer);
        timer = setInterval(nextSlide, slideInterval);
    };
};


// Initialize Carousel on DOM Loaded (or just call it since script is at end of body)
initCarousel();

window.addEventListener('scroll', revealOnScroll);
// Trigger once on load
revealOnScroll();
