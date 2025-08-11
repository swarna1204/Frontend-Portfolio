// Portfolio JavaScript - LIA Internship Portfolio

document.addEventListener('DOMContentLoaded', function () {

    // Smooth scrolling for navigation links
    initSmoothScrolling();

    // Initialize scroll animations
    initScrollAnimations();

    // Add active navigation highlighting
    initNavigationHighlighting();

    // Add loading animation
    initLoadingAnimations();

    // Initialize contact interactions
    initContactInteractions();

    // Initialize profile image handling
    initProfileImage();

    // Initialize header background image handling
    initHeaderBackground();

    // Initialize project image handling
    initProjectImages();
});

/**
 * Initialize smooth scrolling for anchor links
 */
function initSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerOffset = 80; // Account for sticky navigation
                const elementPosition = targetElement.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Initialize scroll-triggered animations
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                // Optional: Stop observing after animation
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe skill categories, project cards, and contact items
    const elementsToAnimate = document.querySelectorAll('.skill-category, .project-card, .contact-item');
    elementsToAnimate.forEach(el => {
        // Set initial state
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

        observer.observe(el);
    });

    // Add CSS class for animation
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Highlight active navigation section
 */
function initNavigationHighlighting() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    function highlightActiveSection() {
        let current = '';
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // Add CSS for active state
    const style = document.createElement('style');
    style.textContent = `
        .nav-links a.active {
            color: var(--primary);
        }
        .nav-links a.active::after {
            width: 100%;
        }
    `;
    document.head.appendChild(style);

    // Listen for scroll events
    window.addEventListener('scroll', highlightActiveSection);
    highlightActiveSection(); // Initial call
}

/**
 * Add loading animations for page load
 */
function initLoadingAnimations() {
    // Add staggered animation delays to skill cards
    const skillCards = document.querySelectorAll('.skill-category');
    skillCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });

    // Add staggered animation delays to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.15}s`;
    });

    // Add staggered animation delays to contact items
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
}

/**
 * Initialize contact interactions
 */
function initContactInteractions() {
    // Add ripple effect to contact items
    const contactItems = document.querySelectorAll('.contact-item');

    contactItems.forEach(item => {
        item.addEventListener('click', function (e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple effect styles
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        .contact-item {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    // Add hover effect for better UX
    contactItems.forEach(item => {
        item.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });

        item.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

/**
 * Initialize profile image handling with fallback
 */
function initProfileImage() {
    const profilePhoto = document.querySelector('.profile-photo');
    const profileImageContainer = document.querySelector('.profile-image');
    const imageOverlay = document.querySelector('.image-overlay');

    if (!profilePhoto || !profileImageContainer) {
        return;
    }

    // Set initial loading state
    profilePhoto.classList.add('loading');

    // Handle successful image load
    profilePhoto.addEventListener('load', function () {
        this.classList.remove('loading');
        this.classList.add('loaded');

        // Add a subtle fade-in effect
        this.style.transition = 'opacity 0.5s ease';
        this.style.opacity = '1';
    });

    // Handle image load error - show emoji fallback
    profilePhoto.addEventListener('error', function () {
        console.log('Profile image failed to load, showing fallback');
        this.classList.add('error');
        profileImageContainer.classList.add('show-fallback');
    });

    // If image is already cached and loaded
    if (profilePhoto.complete) {
        if (profilePhoto.naturalWidth > 0) {
            profilePhoto.classList.remove('loading');
            profilePhoto.classList.add('loaded');
        } else {
            profilePhoto.classList.add('error');
            profileImageContainer.classList.add('show-fallback');
        }
    }

    // Add loading shimmer effect
    const shimmerStyle = document.createElement('style');
    shimmerStyle.textContent = `
        .profile-photo.loading {
            background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
        }
        
        @keyframes shimmer {
            0% {
                background-position: -200% 0;
            }
            100% {
                background-position: 200% 0;
            }
        }
    `;
    document.head.appendChild(shimmerStyle);
}

/**
 * Initialize header background image handling
 */
function initHeaderBackground() {
    const header = document.querySelector('header');

    if (!header) return;

    // Create a test image to check if background image loads
    const testImage = new Image();

    testImage.onload = function () {
        console.log('Header background image loaded successfully');
        // Image loaded successfully, keep current styling
    };

    testImage.onerror = function () {
        console.log('Header background image failed to load, using fallback');
        // Add fallback class if image fails to load
        header.classList.add('no-bg-image');
    };

    // Set the source to test the background image
    testImage.src = 'image/background.png';
}

/**
 * Initialize project image handling with fallback
 */
function initProjectImages() {
    const projectImages = document.querySelectorAll('.project-cover');

    projectImages.forEach((image, index) => {
        const projectImageContainer = image.closest('.project-image');
        const overlay = projectImageContainer.querySelector('.project-image-overlay');

        // Set initial loading state
        image.style.opacity = '0';
        image.style.transition = 'opacity 0.5s ease';

        // Handle successful image load
        image.addEventListener('load', function () {
            console.log(`Project image ${index + 1} loaded successfully`);
            this.style.opacity = '1';
            // Make sure overlay is hidden when image loads
            if (projectImageContainer.classList.contains('show-fallback')) {
                projectImageContainer.classList.remove('show-fallback');
            }
        });

        // Handle image load error - show emoji fallback
        image.addEventListener('error', function () {
            console.log(`Project image ${index + 1} failed to load, showing fallback`);
            projectImageContainer.classList.add('show-fallback');
            this.style.display = 'none';
        });

        // If image is already cached and loaded
        if (image.complete) {
            if (image.naturalWidth > 0) {
                console.log(`Project image ${index + 1} was cached and loaded`);
                image.style.opacity = '1';
            } else {
                console.log(`Project image ${index + 1} was cached but failed to load`);
                projectImageContainer.classList.add('show-fallback');
                image.style.display = 'none';
            }
        }
    });

    // Add project image fallback styles
    const projectImageStyle = document.createElement('style');
    projectImageStyle.textContent = `
        .project-image.show-fallback .project-image-overlay {
            opacity: 1;
            z-index: 4;
        }
        
        .project-image.show-fallback .project-cover {
            opacity: 0;
            display: none;
        }
        
        .project-cover.loading {
            background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
        }
    `;
    document.head.appendChild(projectImageStyle);
}