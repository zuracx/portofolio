// ========================
// Dark Mode Toggle
// ========================
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Load theme preference from localStorage
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    htmlElement.classList.add('dark');
}

// Toggle theme
themeToggle.addEventListener('click', () => {
    if (htmlElement.classList.contains('dark')) {
        htmlElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    } else {
        htmlElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    }
});

// ========================
// Mobile Menu Toggle
// ========================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when link is clicked
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// ========================
// Smooth Scrolling
// ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================
// Scroll Effect - Navbar Shadow
// ========================
const navbar = document.querySelector('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
        navbar.classList.add('shadow-lg');
    } else {
        navbar.classList.remove('shadow-lg');
    }
});

// ========================
// Fade In Animation on Scroll
// ========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('section > div > *:not(.max-w-6xl), .bg-gray-50 > .max-w-6xl > *').forEach(element => {
    observer.observe(element);
});

// ========================
// Form Handling
// ========================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const formData = new FormData(this);
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;

    // Basic validation
    if (!name || !email || !message) {
        showNotification('Mohon isi semua field!', 'error');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Email tidak valid!', 'error');
        return;
    }

    // Simulate sending (in production, this would be sent to a server)
    const submitButton = this.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Mengirim...';
    submitButton.disabled = true;

    // Simulate network delay
    setTimeout(() => {
        showNotification('Pesan berhasil dikirim! Terima kasih.', 'success');
        contactForm.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 1500);
});

// ========================
// Notification System
// ========================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg text-white font-semibold z-50 fade-in-up ${
        type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500'
    }`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-20px)';
        notification.style.transition = 'all 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========================
// Active Link Highlight
// ========================
function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('a[href^="#"]');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('text-blue-500', 'font-semibold');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('text-blue-500', 'font-semibold');
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// ========================
// Lazy Load Images
// ========================
function lazyLoadImages() {
    const images = document.querySelectorAll('img');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    lazyLoadImages();
    updateActiveLink();
});

// ========================
// Progress Bar Animation
// ========================
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.bg-blue-500, .bg-purple-500, .bg-pink-500');
    
    const barObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('progress-bar-animate');
                barObserver.unobserve(entry.target);
            }
        });
    });

    progressBars.forEach(bar => barObserver.observe(bar));
}

window.addEventListener('load', animateProgressBars);

// ========================
// Scroll to Top Button
// ========================
function createScrollToTopButton() {
    const scrollButton = document.createElement('button');
    scrollButton.id = 'scrollToTop';
    scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollButton.className = 'fixed bottom-8 right-8 p-4 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 transition z-40 hidden';
    
    document.body.appendChild(scrollButton);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollButton.classList.remove('hidden');
        } else {
            scrollButton.classList.add('hidden');
        }
    });

    scrollButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

document.addEventListener('DOMContentLoaded', createScrollToTopButton);

// ========================
// Keyboard Navigation
// ========================
document.addEventListener('keydown', (e) => {
    // Skip header to main content (T key)
    if (e.key === 't' || e.key === 'T') {
        const mainContent = document.querySelector('section');
        if (mainContent) mainContent.focus();
    }

    // Close mobile menu (Esc key)
    if (e.key === 'Escape') {
        mobileMenu.classList.add('hidden');
    }
});

// ========================
// Tooltip Functionality
// ========================
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltipText = this.getAttribute('data-tooltip');
            const tooltip = document.createElement('div');
            tooltip.textContent = tooltipText;
            tooltip.className = 'absolute bg-gray-800 text-white px-3 py-1 rounded text-sm whitespace-nowrap -top-8 left-1/2 transform -translate-x-1/2 pointer-events-none';
            this.appendChild(tooltip);
        });

        element.addEventListener('mouseleave', function() {
            const tooltip = this.querySelector('div');
            if (tooltip) tooltip.remove();
        });
    });
}

document.addEventListener('DOMContentLoaded', initTooltips);

// ========================
// Performance: Debounce Function
// ========================
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Debounced scroll listener for better performance
const debouncedScroll = debounce(updateActiveLink, 50);
window.addEventListener('scroll', debouncedScroll);

// ========================
// Analytics Helper
// ========================
function trackEvent(eventName, eventData = {}) {
    console.log(`Event: ${eventName}`, eventData);
    // In production, send to analytics service like Google Analytics
}

// Track page view
document.addEventListener('DOMContentLoaded', () => {
    trackEvent('page_view', { page: 'portfolio' });
});

// Track link clicks
document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        trackEvent('link_click', { 
            url: link.href,
            text: link.textContent 
        });
    });
});

// ========================
// Print Functionality
// ========================
function printPortfolio() {
    window.print();
}

// ========================
// Export Data Helper
// ========================
function exportContactInfo() {
    const name = document.querySelector('input[type="text"]').value;
    const email = document.querySelector('input[type="email"]').value;
    const data = { name, email, timestamp: new Date().toISOString() };
    console.log('Contact data:', data);
    return data;
}

// ========================
// Initialize Everything
// ========================
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio loaded successfully!');
});
