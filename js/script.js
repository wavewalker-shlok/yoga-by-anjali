// ============ LOADING SCREEN ============
// Custom event to trigger animations after loader hides
function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
            // Trigger hero animations AFTER loader hides
            document.dispatchEvent(new Event('loaderDone'));
        }, 1200);
    }
}
// ============ HERO STRIPS ANIMATION ============
const stripImages = [
    'images/stripimage-1.png',
    'images/stripimage-2.png',
    'images/stripimage-3.png',
    'images/stripimage-4.png',
    'images/stripimage-5.png',
    'images/stripimage-6.png',
    'images/stripimage-7.png',
    'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=600&q=80',
    'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80',
    'https://images.unsplash.com/photo-1540206276207-3af25c08abc4?w=600&q=80'
];

const isMobile = window.innerWidth <= 768;
const STRIP_COUNT = isMobile ? 5 : 7;
const stripsContainer = document.getElementById('stripsContainer');

if (isMobile) {
    stripsContainer.classList.add('horizontal-strips');
}

for (let i = 0; i < STRIP_COUNT; i++) {
    const strip = document.createElement('div');
    strip.className = 'strip';
    const img = document.createElement('img');
    img.src = stripImages[i];
    img.alt = `Yoga ${i+1}`;
    strip.appendChild(img);
    stripsContainer.appendChild(strip);
}

// Setup initial states IMMEDIATELY
const allStrips = document.querySelectorAll('.strip');
const dirs = ['top', 'bottom', 'left', 'right'];

allStrips.forEach((strip) => {
    const dir = dirs[Math.floor(Math.random() * dirs.length)];
    let x = 0, y = 0;
    
    if (dir === 'top') y = '-100%';
    if (dir === 'bottom') y = '100%';
    if (dir === 'left') x = '-100%';
    if (dir === 'right') x = '100%';
    
    gsap.set(strip, { x, y, opacity: 0, scale: 1.1 });
});

// Navbar initial state (only Y - X is in CSS)
gsap.set('#navbar', { y: -150 });

// Hero arch initial state
gsap.set('.hero-arch', { opacity: 0, scale: 0.7, y: 60 });
gsap.set('.leaf-1', { opacity: 0, x: -20, rotation: -45 });
gsap.set('.leaf-2', { opacity: 0, x: 20, rotation: 0 });

// Trigger loader hide on page load
window.addEventListener('load', () => {
    hideLoader();
});

// Hero animations - START AFTER LOADER HIDES
document.addEventListener('loaderDone', () => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Strips start at 0s
    tl.to('.strip', {
        x: '0%',
        y: '0%',
        opacity: 1,
        scale: 1,
        duration: 1.1,
        ease: 'power3.out',
        stagger: { each: 0.1, from: 'random' }
    }, 0);

    // Navbar slides in
    tl.to('#navbar', { y: 0, duration: 0.7, ease: 'power2.out' }, 0);

    // Hero arch zoom-fade entry
    tl.to('.hero-arch', {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.6,
        ease: 'power3.out'
    }, 0.6);

    // Leaves fade in
    tl.to('.leaf-1', { 
        opacity: 0.4, x: 0, rotation: -25, 
        duration: 1.2, ease: 'power2.out' 
    }, 1.2);

    tl.to('.leaf-2', { 
        opacity: 0.4, x: 0, rotation: 20, 
        duration: 1.2, ease: 'power2.out' 
    }, 1.4);

    // Pause
    tl.to({}, { duration: 0.4 });

    // Crossfade
    tl.to('#heroMainImage', { 
        opacity: 0.85, duration: 1.5, ease: 'power2.inOut' 
    });

    tl.to('.strips-container', { 
        opacity: 0.15, duration: 1.2, ease: 'power2.inOut' 
    }, '<');

    // Continuous leaf floating
    gsap.to('.leaf-1', {
        y: '+=15',
        rotation: '-=8',
        duration: 3,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 3
    });

    gsap.to('.leaf-2', {
        y: '-=15',
        rotation: '+=8',
        duration: 3.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 3.2
    });
});

// ============ RESIZE HANDLER ============
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        const nowMobile = window.innerWidth <= 768;
        if (nowMobile !== isMobile) {
            location.reload();
        }
    }, 300);
});

// ============ ABOUT - PARALLAX EFFECT ============
window.addEventListener('DOMContentLoaded', () => {
    const aboutImage = document.getElementById('aboutImage');
    const aboutSection = document.querySelector('.about');
    
    if (!aboutImage || !aboutSection) return;
    
    function updateParallax() {
        const rect = aboutSection.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        if (rect.top < windowHeight && rect.bottom > 0) {
            const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
            const moveY = (progress - 0.5) * 200;
            aboutImage.style.transform = `translate3d(0, ${moveY}px, 0)`;
        }
    }
    
    window.addEventListener('scroll', updateParallax);
    window.addEventListener('resize', updateParallax);
    updateParallax();
});

// ============ ABOUT - SCROLL REVEAL ============
window.addEventListener('DOMContentLoaded', () => {
    const aboutElements = [
        '.section-label', '.about-greet', '.about-name',
        '.about-text p', '.cert-title', '.cert-card', '.about-cta'
    ];

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                gsap.from(entry.target, {
                    y: 40, opacity: 0, duration: 0.9, ease: 'power3.out'
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    aboutElements.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => observer.observe(el));
    });

    // About image reveal animation
    const aboutImageWrap = document.querySelector('.about-image-wrap');
    
    if (aboutImageWrap) {
        const imgObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    gsap.from(aboutImageWrap, {
                        scale: 0.85,
                        opacity: 0,
                        duration: 1.2,
                        ease: 'power3.out'
                    });
                    imgObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        imgObserver.observe(aboutImageWrap);
    }
});

// ============ MOBILE MENU TOGGLE ============
window.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('navHamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const body = document.body;
    
    if (!hamburger || !mobileMenu) return;
    
    function toggleMenu() {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        body.classList.toggle('menu-open');
    }
    
    function closeMenu() {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        body.classList.remove('menu-open');
    }
    
    hamburger.addEventListener('click', toggleMenu);
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    
    window.addEventListener('resize', () => {
        if (window.innerWidth > 968) closeMenu();
    });
});

// ============ ACTIVE LINK ON SCROLL ============
window.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section[id]');
    const allLinks = document.querySelectorAll('.nav-links a, .mobile-link');
    
    function setActiveLink() {
        let current = '';
        const scrollPos = window.scrollY + 150;
        
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPos >= top && scrollPos < top + height) {
                current = section.getAttribute('id');
            }
        });
        
        allLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', setActiveLink);
    setActiveLink();
});


// ============ CERT NUMBERS COUNT-UP ============
window.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.count');
    
    if (!counters.length) return;
    
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const stepTime = 20;
                const steps = duration / stepTime;
                const increment = target / steps;
                let current = 0;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target;
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current);
                    }
                }, stepTime);
                
                countObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => countObserver.observe(counter));
});