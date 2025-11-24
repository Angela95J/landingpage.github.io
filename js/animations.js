// ==========================================
// ANIMACIONES AVANZADAS Y EFECTOS ESPECIALES
// ==========================================

// ==========================================
// EFECTO DE CURSOR PERSONALIZADO (Opcional)
// ==========================================

function initCustomCursor() {
    // Solo en desktop
    if (window.innerWidth > 768) {
        const cursor = document.createElement('div');
        cursor.classList.add('custom-cursor');
        document.body.appendChild(cursor);

        const cursorFollower = document.createElement('div');
        cursorFollower.classList.add('custom-cursor-follower');
        document.body.appendChild(cursorFollower);

        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        });

        // Animación suave del follower
        function animateFollower() {
            const distX = mouseX - followerX;
            const distY = mouseY - followerY;

            followerX += distX * 0.1;
            followerY += distY * 0.1;

            cursorFollower.style.transform = `translate(${followerX}px, ${followerY}px)`;

            requestAnimationFrame(animateFollower);
        }

        animateFollower();

        // Cambiar cursor en hover de elementos interactivos
        const interactiveElements = document.querySelectorAll('a, button, .btn');
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursor.classList.add('cursor-hover');
                cursorFollower.classList.add('cursor-hover');
            });

            element.addEventListener('mouseleave', () => {
                cursor.classList.remove('cursor-hover');
                cursorFollower.classList.remove('cursor-hover');
            });
        });
    }
}

// ==========================================
// EFECTO DE TEXTO TYPING
// ==========================================

function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// ==========================================
// EFECTO DE GLITCH EN TEXTO
// ==========================================

function glitchEffect(element) {
    const originalText = element.textContent;
    const glitchChars = '!<>-_\\/[]{}—=+*^?#________';

    let iteration = 0;
    const interval = setInterval(() => {
        element.textContent = originalText
            .split('')
            .map((char, index) => {
                if (index < iteration) {
                    return originalText[index];
                }
                return glitchChars[Math.floor(Math.random() * glitchChars.length)];
            })
            .join('');

        if (iteration >= originalText.length) {
            clearInterval(interval);
        }

        iteration += 1 / 3;
    }, 30);
}

// ==========================================
// EFECTO DE NÚMEROS ALEATORIOS (para stats)
// ==========================================

function randomNumberEffect(element, finalNumber, duration = 2000) {
    const startTime = Date.now();
    const startNumber = 0;

    function update() {
        const currentTime = Date.now();
        const elapsed = currentTime - startTime;

        if (elapsed < duration) {
            const progress = elapsed / duration;
            const currentNumber = Math.floor(startNumber + (finalNumber - startNumber) * progress);
            element.textContent = currentNumber;
            requestAnimationFrame(update);
        } else {
            element.textContent = finalNumber;
        }
    }

    update();
}

// ==========================================
// EFECTO DE REVEAL AL HACER SCROLL
// ==========================================

function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');

    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);

// ==========================================
// EFECTO PARALLAX MOUSE
// ==========================================

function initMouseParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        parallaxElements.forEach(element => {
            const speed = element.getAttribute('data-parallax') || 20;
            const x = (window.innerWidth - e.pageX * speed) / 100;
            const y = (window.innerHeight - e.pageY * speed) / 100;

            element.style.transform = `translateX(${x}px) translateY(${y}px)`;
        });
    });
}

// ==========================================
// EFECTO TILT EN CARDS
// ==========================================

function initTiltEffect() {
    const tiltElements = document.querySelectorAll('.tilt-effect');

    tiltElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });

        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });
}

// ==========================================
// EFECTO DE ONDAS EN BOTONES
// ==========================================

function initRippleEffect() {
    const buttons = document.querySelectorAll('.btn, button');

    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// ==========================================
// LOADING SCREEN (Opcional)
// ==========================================

function initLoadingScreen() {
    const loader = document.createElement('div');
    loader.id = 'page-loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="spinner"></div>
            <p>Cargando...</p>
        </div>
    `;
    document.body.prepend(loader);

    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.remove();
            }, 500);
        }, 1000);
    });
}

// ==========================================
// EFECTO DE SCROLL SUAVE CON VELOCIDAD VARIABLE
// ==========================================

function smoothScrollTo(target, duration = 1000) {
    const targetPosition = target.offsetTop;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = ease(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function ease(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
}

// ==========================================
// MAGNETIC BUTTONS (Botones que siguen el cursor)
// ==========================================

function initMagneticButtons() {
    const magneticButtons = document.querySelectorAll('.magnetic-btn');

    magneticButtons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            button.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translate(0, 0)';
        });
    });
}

// ==========================================
// TEXTO CON EFECTO DE SPLIT (para animaciones letra por letra)
// ==========================================

function splitText(element) {
    const text = element.textContent;
    element.textContent = '';

    text.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.animationDelay = `${index * 0.05}s`;
        span.classList.add('char');
        element.appendChild(span);
    });
}

// ==========================================
// INICIALIZAR TODAS LAS ANIMACIONES
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Descomentar las que quieras usar:
    // initCustomCursor();
    // initMouseParallax();
    initTiltEffect();
    initRippleEffect();
    // initLoadingScreen();
    initMagneticButtons();

    // Aplicar efecto de reveal a elementos con clase 'reveal'
    revealOnScroll();
});

// ==========================================
// ESTILOS CSS PARA LAS ANIMACIONES
// (Agregar esto al archivo style.css si quieres usar estos efectos)
// ==========================================

const additionalStyles = `
    /* Custom Cursor */
    .custom-cursor {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--primary-color);
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        mix-blend-mode: difference;
        transition: transform 0.2s ease;
    }

    .custom-cursor-follower {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: 2px solid var(--primary-color);
        position: fixed;
        pointer-events: none;
        z-index: 9998;
        mix-blend-mode: difference;
    }

    .custom-cursor.cursor-hover {
        transform: scale(2);
    }

    /* Ripple Effect */
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    /* Reveal Effect */
    .reveal {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.6s ease;
    }

    .reveal.active {
        opacity: 1;
        transform: translateY(0);
    }

    /* Tilt Effect */
    .tilt-effect {
        transition: transform 0.3s ease;
    }

    /* Magnetic Button */
    .magnetic-btn {
        transition: transform 0.3s ease;
    }

    /* Split Text Animation */
    .char {
        display: inline-block;
        animation: char-fade-in 0.5s ease forwards;
        opacity: 0;
    }

    @keyframes char-fade-in {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    /* Loading Screen */
    #page-loader {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: var(--bg-dark);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        transition: opacity 0.5s ease;
    }

    .loader-content {
        text-align: center;
    }
`;

// Si quieres inyectar estos estilos dinámicamente:
// const styleSheet = document.createElement('style');
// styleSheet.textContent = additionalStyles;
// document.head.appendChild(styleSheet);

console.log('✨ Animaciones avanzadas cargadas correctamente');
