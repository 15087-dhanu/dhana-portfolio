
/* SMOOTH NAVIGATION */

document.querySelectorAll('.nav a, .hero-button, .logo').forEach(link => {
    link.addEventListener('click', function (event) {
        const href = this.getAttribute('href');

        if (!href || !href.startsWith('#')) return;

        const target = document.querySelector(href);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


/* NAVBAR SCROLL SHADOW */

const navbar = document.querySelector('.header');

window.addEventListener('scroll', function () {
    if (!navbar) return;

    if (window.scrollY > 30) {
        navbar.style.boxShadow =
            '0 4px 18px rgba(48, 43, 48, 0.09)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});



/* SCROLL REVEAL ANIMATION */

document.addEventListener('DOMContentLoaded', function () {

    const sections = document.querySelectorAll('.section');

    if (!('IntersectionObserver' in window)) {
        sections.forEach(section => {
            section.classList.add('visible');
        });
        return;
    }

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }

        });

    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
    });

    sections.forEach(section => {
        section.classList.add('reveal');
        observer.observe(section);
    });

});
