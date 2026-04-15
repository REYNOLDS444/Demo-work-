// ===================================
// Navigation & Scroll Effects
// ===================================

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = mobileMenuToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
        mobileMenuToggle.setAttribute('aria-expanded', 'true');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
    }
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileMenuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
    });
});

// Active Navigation on Scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });

    // Navbar background on scroll
    const navbar = document.getElementById('navbar');
    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Portfolio Filter
// ===================================

const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            if (filterValue === 'all') {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                const category = item.getAttribute('data-category');
                if (category === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            }
        });
    });
});

// ===================================
// Contact Form Handling
// ===================================

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Collect form data (including new booking fields)
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value,
        eventDate: document.getElementById('eventDate') ? document.getElementById('eventDate').value : '',
        eventTime: document.getElementById('eventTime') ? document.getElementById('eventTime').value : '',
        budget: document.getElementById('budget') ? document.getElementById('budget').value : '',
        onsite: document.getElementById('onsite') ? document.getElementById('onsite').checked : false,
        timestamp: new Date().toISOString()
    };

    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitButton.disabled = true;

    try {
        // If a Formspree endpoint is configured via data-formspree, post to it
        const endpoint = contactForm.dataset.formspree || '';
        if (endpoint) {
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (!res.ok) throw new Error('Form endpoint returned an error');
        } else {
            // Fallback: simulate sending for demo without a backend
            await new Promise(resolve => setTimeout(resolve, 1200));
        }

        // Success message
        formMessage.className = 'form-message success';
        formMessage.textContent = 'Thanks! Your request was received. We will contact you shortly.';
        formMessage.style.display = 'block';

        // Reset form
        contactForm.reset();

        // Hide message after 6 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 6000);

    } catch (error) {
        // If there's an error, offer mailto fallback so user can send directly from their email client
        console.error('Form submit error:', error);
        formMessage.className = 'form-message error';
        formMessage.textContent = 'There was an issue sending your request from the site. Opening your email client as a fallback...';
        formMessage.style.display = 'block';

        // Build mailto fallback
        const subject = encodeURIComponent(`Request from Blessed Hands: ${formData.service || 'General Inquiry'}`);
        const bodyLines = [
            `Name: ${formData.name}`,
            `Email: ${formData.email}`,
            `Phone: ${formData.phone}`,
            `Service: ${formData.service}`,
            `Event Date: ${formData.eventDate}`,
            `Event Time: ${formData.eventTime}`,
            `Estimated Budget: ${formData.budget}`,
            `On-site consultation: ${formData.onsite ? 'Yes' : 'No'}`,
            '',
            `Message:\n${formData.message}`
        ];
        const body = encodeURIComponent(bodyLines.join('\n'));
        const mailto = `mailto:info@blessedhandsdecor.ug?subject=${subject}&body=${body}`;

        // Open mail client in a new window/tab
        window.open(mailto);
    } finally {
        // Restore button
        submitButton.innerHTML = originalButtonText;
        submitButton.disabled = false;
    }
});

// Form validation feedback
const formInputs = contactForm.querySelectorAll('input, select, textarea');
formInputs.forEach(input => {
    input.addEventListener('blur', () => {
        if (input.required && !input.value) {
            input.style.borderColor = '#e74c3c';
        } else {
            input.style.borderColor = '#dee2e6';
        }
    });

    input.addEventListener('focus', () => {
        input.style.borderColor = '#c49b63';
    });
});

// ===================================
// Scroll to Top Button
// ===================================

const scrollTopButton = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopButton.classList.add('visible');
    } else {
        scrollTopButton.classList.remove('visible');
    }
});

scrollTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// Intersection Observer for Animations
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
const animatedElements = document.querySelectorAll('.service-card, .portfolio-item, .testimonial-card, .feature-item');
animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ===================================
// Counter Animation for Stats
// ===================================

function animateCounter(element, target, suffix = '') {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, 20);
}

// Observe stats for animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = document.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                if (text.includes('+')) {
                    const number = parseInt(text.replace('+', ''));
                    animateCounter(stat, number, '+');
                } else if (text.includes('%')) {
                    const number = parseInt(text.replace('%', ''));
                    animateCounter(stat, number, '%');
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-overlay');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// ===================================
// Portfolio lightbox / gallery
// ===================================

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

let portfolioArray = Array.from(document.querySelectorAll('.portfolio-item'));
let currentIndex = 0;

function openLightbox(index) {
    const item = portfolioArray[index];
    const img = item.querySelector('img');
    const caption = item.querySelector('.portfolio-overlay h3').textContent || '';
    const src = img.dataset && img.dataset.src ? img.dataset.src : img.src;
    lightboxImage.src = src;
    lightboxImage.alt = img.alt || caption;
    lightboxCaption.textContent = caption;
    lightbox.setAttribute('aria-hidden', 'false');
    currentIndex = index;
}

function closeLightbox() {
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage.src = '';
}

function showNext() { currentIndex = (currentIndex + 1) % portfolioArray.length; openLightbox(currentIndex); }
function showPrev() { currentIndex = (currentIndex - 1 + portfolioArray.length) % portfolioArray.length; openLightbox(currentIndex); }

// Handle clicks on images and view buttons
portfolioArray.forEach((item, idx) => {
    const img = item.querySelector('.portfolio-image img');
    const viewBtn = item.querySelector('.view-btn');
    if (img) {
        img.addEventListener('click', () => openLightbox(idx));
    }
    if (viewBtn) {
        viewBtn.addEventListener('click', (e) => { e.stopPropagation(); openLightbox(idx); });
    }
});

// Lightbox controls
if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightboxPrev) lightboxPrev.addEventListener('click', showPrev);
if (lightboxNext) lightboxNext.addEventListener('click', showNext);

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (lightbox.getAttribute('aria-hidden') === 'false') {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    }
});

// Close when clicking outside image
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

// ===================================
// Preloader (Optional)
// ===================================

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===================================
// Dynamic Year in Footer
// ===================================

const currentYear = new Date().getFullYear();
const yearElement = document.querySelector('.footer-bottom p');
if (yearElement) {
    yearElement.textContent = yearElement.textContent.replace('2024', currentYear);
}

// ===================================
// Parallax Effect for Hero Section
// ===================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / 600);
    }
});

// ===================================
// Lazy Loading for Images (if images are added)
// ===================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                // If the img is inside a picture with a source that has data-srcset, set it first
                const picture = img.closest('picture');
                if (picture) {
                    const source = picture.querySelector('source[data-srcset]');
                    if (source && source.dataset && source.dataset.srcset) {
                        source.srcset = source.dataset.srcset;
                    }
                }
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            }
        });
    });

    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ===================================
// Console Welcome Message
// ===================================

console.log('%c Welcome to Blessed Hands Decor. UG! ', 'background: #c49b63; color: #fff; font-size: 20px; padding: 10px;');
console.log('%c Transforming spaces, creating memories. ', 'color: #2c3e50; font-size: 14px;');