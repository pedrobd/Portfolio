document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Selection
    const cursor = document.querySelector('.custom-cursor');
    const dot = document.querySelector('.cursor-dot');
    const links = document.querySelectorAll('a, button');

    // Custom Cursor Movement
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Instant follow for dot
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
    });

    // Smooth follow for main cursor circle
    function animateCursor() {
        let distX = mouseX - cursorX;
        let distY = mouseY - cursorY;

        cursorX = cursorX + (distX * 0.15);
        cursorY = cursorY + (distY * 0.15);

        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    // Contact Modal Toggle
    const modal = document.querySelector('.contact-modal');
    const contactLinks = document.querySelectorAll('a[href^="mailto"], .contact-btn');
    const modalClose = document.querySelector('.modal-close');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    if (modal && contactLinks && modalClose) {
        contactLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        modalClose.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Cursor Interaction
    const imageContainers = document.querySelectorAll('.project-image-container');

    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            if (window.innerWidth > 1024) {
                cursor.style.width = '80px';
                cursor.style.height = '80px';
                cursor.style.background = 'rgba(183, 255, 0, 0.1)';
                cursor.style.borderColor = 'transparent';
            }
        });

        link.addEventListener('mouseleave', () => {
            if (window.innerWidth > 1024) {
                cursor.style.width = '40px';
                cursor.style.height = '40px';
                cursor.style.background = 'transparent';
                cursor.style.borderColor = 'rgba(183, 255, 0, 1)';
            }
        });
    });

    imageContainers.forEach(container => {
        container.addEventListener('mouseenter', () => {
            if (window.innerWidth > 1024) {
                cursor.style.width = '120px';
                cursor.style.height = '120px';
                cursor.style.borderColor = 'var(--accent)';
                dot.style.opacity = '0';
            }
        });

        container.addEventListener('mouseleave', () => {
            if (window.innerWidth > 1024) {
                cursor.style.width = '40px';
                cursor.style.height = '40px';
                cursor.style.borderColor = 'var(--accent)';
                dot.style.opacity = '1';
            }
        });
    });

    // Simple Scroll Animation (Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-scroll]').forEach(el => {
        observer.observe(el);
    });

    // Parallax Effect on Scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const viewportHeight = window.innerHeight;

        document.querySelectorAll('[data-scroll-speed]').forEach(el => {
            const speed = el.getAttribute('data-scroll-speed');
            const rect = el.parentElement.getBoundingClientRect();
            const elementCenter = rect.top + rect.height / 2;
            const viewportCenter = viewportHeight / 2;

            // Calculate distance from center of viewport
            const distanceFromCenter = elementCenter - viewportCenter;

            // Apply parallax based on distance
            const yPos = distanceFromCenter * speed * 0.1;
            el.style.transform = `translateY(${yPos}px)`;
        });
    });

    // Reveal Body
    setTimeout(() => {
        document.body.classList.remove('loading');
    }, 500);
});
