/* =========================================================
   VIBECODING Landing — main.js
   - Mobile hamburger menu toggle
   - Smooth-scroll for in-page anchors
   - Active state on nav pill links
   - Subtle parallax / float animation on the 3D hero image
   ========================================================= */

(() => {
    'use strict';

    /* ---------- 1. Mobile menu toggle ---------- */
    const toggle = document.querySelector('.menu-toggle');
    const menu   = document.getElementById('mobileMenu');

    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            const isOpen = menu.classList.toggle('open');
            toggle.classList.toggle('open', isOpen);
            toggle.setAttribute('aria-expanded', String(isOpen));
            if (isOpen) {
                menu.removeAttribute('hidden');
            } else {
                // Wait for the close animation before hiding
                setTimeout(() => {
                    if (!menu.classList.contains('open')) menu.setAttribute('hidden', '');
                }, 200);
            }
        });

        // Close when an item is clicked
        menu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                menu.classList.remove('open');
                toggle.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
                menu.setAttribute('hidden', '');
            });
        });
    }

    /* ---------- 2. Smooth-scroll for anchor links ---------- */
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
        a.addEventListener('click', (e) => {
            const id = a.getAttribute('href');
            if (!id || id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* ---------- 3. Active link state in nav pill ---------- */
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.forEach((l) => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    /* ---------- 4. Subtle floating animation on hero image ---------- */
    const heroImg = document.querySelector('.hero-image');
    if (heroImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        let start = null;
        const float = (ts) => {
            if (start === null) start = ts;
            const t = (ts - start) / 1000;
            const y = Math.sin(t * 1.2) * 6;             // gentle up/down
            const r = Math.sin(t * 0.4) * 1.2;           // tiny rotation
            heroImg.style.transform = `translateY(${y}px) rotate(${r}deg)`;
            requestAnimationFrame(float);
        };
        requestAnimationFrame(float);
    }

    /* ---------- 5. Parallax-ish tilt on mouse move (desktop only) ---------- */
    const wrap = document.querySelector('.hero-image-wrap');
    if (wrap && window.matchMedia('(hover: hover)').matches) {
        const hero = document.querySelector('.hero');
        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width  - 0.5;
            const y = (e.clientY - rect.top)  / rect.height - 0.5;
            wrap.style.translate = `${x * 14}px ${y * 10}px`;
        });
        hero.addEventListener('mouseleave', () => {
            wrap.style.translate = '0 0';
        });
    }
})();
