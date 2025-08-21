// Lightweight AOS initialization
AOS.init({
    duration: 400,
    once: true,
    disable: 'mobile',
    startEvent: 'DOMContentLoaded',
    offset: 100,
    delay: 0
});

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');

    if (navToggle && navLinks && hamburger) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }
});


// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Footer Social Links Animation
const socialLinks = document.querySelectorAll('.social-link');
socialLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
        link.querySelector('i').style.transform = 'scale(1.2) rotate(360deg)';
    });
    link.addEventListener('mouseleave', () => {
        link.querySelector('i').style.transform = 'scale(1) rotate(0)';
    });
});

// Add active class to current page link
const currentLocation = window.location.pathname;
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
    if (link.getAttribute('href').includes(currentLocation)) {
        link.classList.add('active');
    }
});

// Lightweight Particles.js Configuration
if (window.innerWidth > 768) {
    particlesJS('particles-js', {
        particles: {
            number: {
                value: 30,
                density: {
                    enable: true,
                    value_area: 1000
                }
            },
            color: {
                value: '#00a8e8'
            },
            shape: {
                type: 'circle'
            },
            opacity: {
                value: 0.3,
                random: false
            },
            size: {
                value: 2,
                random: false
            },
            line_linked: {
                enable: false
            },
            move: {
                enable: true,
                speed: 2,
                direction: 'none',
                random: false,
                straight: false,
                out_mode: 'out',
                bounce: false
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: false
                },
                onclick: {
                    enable: false
                },
                resize: true
            }
        },
        retina_detect: false
    });
}

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.padding = '15px 0';
        navbar.style.background = 'rgba(10, 25, 47, 0.95)';
    } else {
        navbar.style.padding = '20px 0';
        navbar.style.background = 'rgba(10, 25, 47, 0.8)';
    }
});

// Active link highlighting
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').slice(1) === current) {
            item.classList.add('active');
        }
    });
});

// Skills Data
const skills = [
    {
        category: 'Frontend',
        items: [
            { name: 'HTML5', level: 90 },
            { name: 'CSS3', level: 85 },
            { name: 'JavaScript', level: 80 },
        ]
    },
    {
        category: 'Backend',
        items: [
            { name: 'Python', level: 85 },
            { name: 'Node.js', level: 75 },
            { name: 'SQL', level: 80 },
        ]
    },
    {
        category: 'Cybersecurity',
        items: [
            { name: 'Penetration Testing', level: 85 },
            { name: 'Network Security', level: 80 },
            { name: 'Web Security', level: 85 },
        ]
    }
];

// Populate Skills Section
const skillsContainer = document.querySelector('.skills-container');
skills.forEach(category => {
    const categoryDiv = document.createElement('div');
    categoryDiv.className = 'skill-category';
    categoryDiv.innerHTML = `
        <h3>${category.category}</h3>
        <div class="skills-list">
            ${category.items.map(skill => `
                <div class="skill-item" data-aos="fade-up">
                    <div class="skill-info">
                        <span>${skill.name}</span>
                        <span>${skill.level}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress" style="width: ${skill.level}%"></div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    skillsContainer.appendChild(categoryDiv);
});

// Contact Form Handling
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Add your form submission logic here
    // For now, we'll just show a success message
    alert('Thank you for your message! I will get back to you soon.');
    contactForm.reset();
});

// Lightweight stars (only on desktop)
function createStars() {
    if (window.innerWidth <= 768) return;
    
    const spaceBgs = document.querySelectorAll('.space-bg');
    
    spaceBgs.forEach(bg => {
        // Clear existing stars
        const existingStars = bg.querySelectorAll('.star');
        existingStars.forEach(star => star.remove());
        
        // Create fewer stars
        for (let i = 0; i < 20; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.width = '2px';
            star.style.height = '2px';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDelay = Math.random() * 2 + 's';
            bg.appendChild(star);
        }
    });
}

// Simplified shooting stars (desktop only, less frequent)
function createShootingStars() {
    if (window.innerWidth <= 768) return;
    
    const spaceBgs = document.querySelectorAll('.space-bg');
    
    spaceBgs.forEach(bg => {
        setInterval(() => {
            const shootingStar = document.createElement('div');
            shootingStar.className = 'shooting-star';
            shootingStar.style.top = Math.random() * 30 + '%';
            shootingStar.style.left = Math.random() * 100 + '%';
            bg.appendChild(shootingStar);
            
            // Remove shooting star after animation
            setTimeout(() => {
                if (shootingStar.parentNode) {
                    shootingStar.remove();
                }
            }, 1000);
        }, 8000); // Less frequent
    });
}

// Initialize space effects
createStars();
createShootingStars();

// Recreate stars on window resize
window.addEventListener('resize', createStars);
