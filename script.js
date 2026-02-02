// Upright Overhead Doors - Main JavaScript

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileMenuToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        }
    });
    
    // Close menu when clicking a nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    });
}

// Portfolio filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filter = button.dataset.filter;
        
        portfolioItems.forEach(item => {
            if (filter === 'all' || item.dataset.category === filter) {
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
        });
    });
});

// Multi-Step Form Logic
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const formSteps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    const progressLines = document.querySelectorAll('.progress-line');
    const continueButtons = document.querySelectorAll('.btn-continue');
    const backButtons = document.querySelectorAll('.btn-back');
    const submitButton = document.querySelector('.btn-submit');
    
    let currentStep = 1;
    const totalSteps = formSteps.length;
    
    // Function to show specific step
    function showStep(stepNumber) {
        formSteps.forEach((step, index) => {
            step.classList.remove('active');
            if (index + 1 === stepNumber) {
                step.classList.add('active');
            }
        });
        
        progressSteps.forEach((step, index) => {
            step.classList.remove('active', 'completed');
            if (index + 1 < stepNumber) {
                step.classList.add('completed');
            } else if (index + 1 === stepNumber) {
                step.classList.add('active');
            }
        });
        
        progressLines.forEach((line, index) => {
            line.classList.remove('completed');
            if (index + 1 < stepNumber) {
                line.classList.add('completed');
            }
        });
        
        currentStep = stepNumber;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Function to validate current step
    function validateStep(stepNumber) {
        const currentFormStep = document.querySelector(`[data-step="${stepNumber}"]`);
        const requiredInputs = currentFormStep.querySelectorAll('[required]');
        
        for (let input of requiredInputs) {
            if (input.type === 'radio') {
                const radioGroup = currentFormStep.querySelectorAll(`[name="${input.name}"]`);
                const isChecked = Array.from(radioGroup).some(radio => radio.checked);
                if (!isChecked) {
                    alert('Please select an option to continue.');
                    return false;
                }
            } else if (!input.value.trim()) {
                alert('Please fill in all required fields.');
                input.focus();
                return false;
            }
        }
        return true;
    }
    
    // Continue button click handlers
    continueButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (validateStep(currentStep)) {
                const nextStep = parseInt(button.dataset.next);
                if (nextStep <= totalSteps) {
                    showStep(nextStep);
                }
            }
        });
    });
    
    // Back button click handlers
    backButtons.forEach(button => {
        button.addEventListener('click', () => {
            const prevStep = parseInt(button.dataset.prev);
            if (prevStep >= 1) {
                showStep(prevStep);
            }
        });
    });
    
    // Form submission
    if (submitButton) {
        submitButton.addEventListener('click', (e) => {
            e.preventDefault();
            
            if (validateStep(currentStep)) {
                // Collect form data
                const formData = new FormData(form);
                const data = {};
                
                formData.forEach((value, key) => {
                    data[key] = value;
                });
                
                console.log('Form submitted:', data);
                
                // Hide all form steps
                formSteps.forEach(step => step.classList.remove('active'));
                
                // Show success message
                const successMessage = document.querySelector('.success-message');
                if (successMessage) {
                    successMessage.classList.add('active');
                }
                
                // Reset form after a delay
                setTimeout(() => {
                    form.reset();
                    if (successMessage) {
                        successMessage.classList.remove('active');
                    }
                    showStep(1);
                }, 5000);
            }
        });
    }
    
    // Initialize form at step 1
    showStep(1);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll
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

// Observe all service cards and testimonial cards
document.querySelectorAll('.service-card, .testimonial-card, .featured-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});
