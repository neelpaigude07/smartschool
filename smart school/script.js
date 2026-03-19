// Interactivity for Smart School Transport Safety System

document.addEventListener('DOMContentLoaded', () => {
    // Add active class to current nav link
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('text-primary-blue', 'font-bold');
        }
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // Handle Contact Form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for contacting us! We will get back to you shortly.');
            contactForm.reset();
        });
    }

    // Handle Login Form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;

            if (email === 'parent@smartschool.com' && password === 'password123') {
                alert('Login successful! Redirecting to Parent Dashboard...');
                window.location.href = 'parent-dashboard.html';
            } else {
                alert('Invalid credentials. Please use the demo credentials provided.');
            }
        });
    }

    // Auto-fill Demo Credentials
    const fillDemoBtn = document.getElementById('fill-demo-btn');
    if (fillDemoBtn) {
        fillDemoBtn.addEventListener('click', () => {
            document.getElementById('login-email').value = 'parent@smartschool.com';
            document.getElementById('login-password').value = 'password123';
        });
    }

    // Driver Panel - Trip Start/End
    const tripBtn = document.getElementById('trip-btn');
    if (tripBtn) {
        let tripInProgress = false;
        tripBtn.addEventListener('click', () => {
            tripInProgress = !tripInProgress;
            if (tripInProgress) {
                tripBtn.textContent = 'End Trip';
                tripBtn.classList.remove('bg-blue-600');
                tripBtn.classList.add('bg-red-600');
                alert('Trip started. GPS tracking active.');
            } else {
                tripBtn.textContent = 'Start Trip';
                tripBtn.classList.remove('bg-red-600');
                tripBtn.classList.add('bg-blue-600');
                alert('Trip ended. Data synced.');
            }
        });
    }
});
