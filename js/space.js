// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Disabled heavy particles - handled in main.js with lighter version

// Create multiple shooting stars
function createShootingStar() {
    const shootingStar = document.createElement('div');
    shootingStar.classList.add('shooting-star');
    
    // Random position and angle
    const startX = Math.random() * window.innerWidth;
    const startY = Math.random() * window.innerHeight / 3;
    const angle = Math.random() * 45 - 45; // -45 to 0 degrees
    
    shootingStar.style.left = startX + 'px';
    shootingStar.style.top = startY + 'px';
    shootingStar.style.transform = `rotate(${angle}deg)`;
    
    document.body.appendChild(shootingStar);
    
    // Remove after animation
    setTimeout(() => {
        shootingStar.remove();
    }, 1000);
}

// Create shooting stars at random intervals
function createShootingStars() {
    const delay = Math.random() * 3000 + 1000; // 1-4 seconds
    setTimeout(() => {
        createShootingStar();
        createShootingStars();
    }, delay);
}

createShootingStars();

// Simplified planets effect (desktop only)
if (window.innerWidth > 768) {
    document.querySelectorAll('.planet').forEach((planet, index) => {
        let time = Math.random() * 100;
        const speed = 0.01 + (index * 0.005);
        const range = 15 + (index * 5);
        
        function animate() {
            time += speed;
            const posX = Math.sin(time) * range;
            const posY = Math.cos(time) * range;
            
            planet.style.transform = `translate(${posX}px, ${posY}px)`;
            requestAnimationFrame(animate);
        }
        
        animate();
    });
}

// Removed heavy parallax effect

// Simplified glow effect (desktop only)
if (window.innerWidth > 768) {
    document.querySelectorAll('.glow-effect').forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.style.boxShadow = '0 0 20px rgba(0, 168, 232, 0.3)';
        });
        element.addEventListener('mouseleave', () => {
            element.style.boxShadow = 'none';
        });
    });
}

// Navbar scroll effect with enhanced animation
let prevScrollPos = window.pageYOffset;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScrollPos = window.pageYOffset;
    
    if (prevScrollPos > currentScrollPos) {
        navbar.style.transform = 'translateY(0)';
        navbar.style.background = currentScrollPos > 50 ? 
            'rgba(10, 25, 47, 0.95)' : 'transparent';
    } else {
        navbar.style.transform = 'translateY(-100%)';
    }
    
    prevScrollPos = currentScrollPos;
});

// Mobile menu toggle with animation
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Simplified card effects (desktop only)
if (window.innerWidth > 768) {
    document.querySelectorAll('.space-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
            card.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.2)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = 'none';
        });
    });
}

// Removed heavy nebula effect

// Initialize space theme
document.addEventListener('DOMContentLoaded', () => {
    // Add space theme classes
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('space-section');
    });
    
    // Add interactive hover effect
    document.querySelectorAll('a, button').forEach(element => {
        element.classList.add('interactive-hover');
    });
});
