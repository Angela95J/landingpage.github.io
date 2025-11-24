// ==========================================
// INICIALIZACIÓN
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar AOS (Animate On Scroll)
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-out'
    });

    // Inicializar todas las funciones
    initNavbar();
    initSmoothScroll();
    initParticles();
    initScrollAnimations();
    initCounterAnimations();
});

// ==========================================
// NAVBAR - Cambiar apariencia al hacer scroll
// ==========================================

function initNavbar() {
    const navbar = document.getElementById('mainNavbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Cambiar navbar al hacer scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Actualizar link activo según la sección visible
        updateActiveNavLink();
    });

    // Cerrar navbar mobile al hacer click en un link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const navbarToggler = document.querySelector('.navbar-toggler');
                navbarToggler.click();
            }
        });
    });
}

// Actualizar el link activo del navbar según la sección visible
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= (sectionTop - 200)) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// ==========================================
// SMOOTH SCROLL
// ==========================================

function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==========================================
// PARTICLES.JS - Efecto de fondo animado
// ==========================================

function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#10b981'
                },
                shape: {
                    type: 'circle',
                    stroke: {
                        width: 0,
                        color: '#000000'
                    }
                },
                opacity: {
                    value: 0.3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#10b981',
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 0.5
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
    }
}

// ==========================================
// ANIMACIONES AL HACER SCROLL
// ==========================================

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in-on-scroll, .scale-in-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// ==========================================
// CONTADOR ANIMADO PARA ESTADÍSTICAS
// ==========================================

function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number');
    let activated = false;

    const animateCounter = (counter) => {
        const target = parseInt(counter.textContent);
        const duration = 2000; // 2 segundos
        const increment = target / (duration / 16); // 60 FPS
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current) + (counter.textContent.includes('+') ? '+' : '') + (counter.textContent.includes('%') ? '%' : '');
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + (counter.textContent.includes('+') ? '+' : '') + (counter.textContent.includes('%') ? '%' : '');
            }
        };

        updateCounter();
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !activated) {
                activated = true;
                counters.forEach(counter => {
                    const text = counter.textContent;
                    const hasPlus = text.includes('+');
                    const hasPercent = text.includes('%');
                    const number = parseInt(text.replace(/[^0-9]/g, ''));

                    counter.textContent = '0' + (hasPlus ? '+' : '') + (hasPercent ? '%' : '');

                    setTimeout(() => {
                        animateCounter(counter);
                    }, 200);
                });
            }
        });
    }, {
        threshold: 0.5
    });

    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

// ==========================================
// BOTONES CTA - Acciones
// ==========================================

// Los botones CTA ahora usan enlaces <a> en lugar de <button>
// por lo que no necesitan event listeners adicionales

// ==========================================
// EFECTOS DE PARALLAX (Opcional)
// ==========================================

window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax');

    parallaxElements.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// ==========================================
// UTILIDADES
// ==========================================

// Detectar si es mobile
function isMobile() {
    return window.innerWidth <= 768;
}

// Detectar si es tablet
function isTablet() {
    return window.innerWidth > 768 && window.innerWidth <= 1024;
}

// Throttle function para optimizar eventos de scroll
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Aplicar throttle a scroll events para mejor rendimiento
window.addEventListener('scroll', throttle(function() {
    // Aquí van las funciones que se ejecutan en scroll
}, 100));

// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================

function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scrollToTop');

    if (scrollToTopBtn) {
        // Mostrar/ocultar botón según scroll
        window.addEventListener('scroll', function() {
            if (window.scrollY > 500) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });

        // Scroll al hacer click
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ==========================================
// FINAL STATS COUNTER ANIMATION
// ==========================================

function initFinalStatsCounter() {
    const finalStatNumbers = document.querySelectorAll('.final-stat-number');
    let activated = false;

    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2500;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !activated) {
                activated = true;
                finalStatNumbers.forEach(counter => {
                    setTimeout(() => {
                        animateCounter(counter);
                    }, 200);
                });
            }
        });
    }, {
        threshold: 0.5
    });

    const finalStatsSection = document.querySelector('.final-stats');
    if (finalStatsSection) {
        observer.observe(finalStatsSection);
    }
}

// ==========================================
// NEWSLETTER FORM
// ==========================================

function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const emailInput = this.querySelector('.newsletter-input');
            const email = emailInput.value;

            if (email) {
                // Aquí puedes agregar la lógica para enviar el email
                alert('¡Gracias por suscribirte! Te mantendremos informado.');
                emailInput.value = '';
            }
        });
    }
}

// ==========================================
// CONTACT FORM
// ==========================================

function initContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            if (name && email && subject && message) {
                // Aquí puedes agregar la lógica para enviar el formulario
                alert('¡Gracias por contactarnos! Nos pondremos en contacto contigo pronto.');

                // Limpiar el formulario
                contactForm.reset();
            }
        });
    }
}

// ==========================================
// INICIALIZAR NUEVAS FUNCIONES
// ==========================================

// Agregar al DOMContentLoaded existente
document.addEventListener('DOMContentLoaded', function() {
    // ... (funciones existentes)

    // Nuevas funciones
    initScrollToTop();
    initFinalStatsCounter();
    initNewsletterForm();
    initContactForm();
});

// ==========================================
// CONSOLE LOG - Mensaje de bienvenida
// ==========================================

console.log('%c InmobilSearch Tech ', 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 10px 20px; font-size: 16px; font-weight: bold;');
console.log('%c Revolucionando el alquiler de inmuebles con Blockchain 🚀 ', 'color: #6366f1; font-size: 12px;');
