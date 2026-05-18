document.addEventListener('DOMContentLoaded', () => {

    // ─── LOADER ──────────────────────────────────
    const loader = document.getElementById('loader');
    const loaderCount = document.getElementById('loader-count');
    const loaderProgress = document.getElementById('loader-progress');

    let count = 0;
    document.body.style.overflow = 'hidden';

    const interval = setInterval(() => {
        count += Math.floor(Math.random() * 8) + 3;
        if (count >= 100) {
            count = 100;
            clearInterval(interval);
            setTimeout(() => {
                loader.classList.add('hidden');
                document.body.style.overflow = '';
                document.querySelectorAll('.hero [data-reveal]').forEach((el, i) => {
                    setTimeout(() => el.classList.add('revealed'), i * 120);
                });
            }, 400);
        }
        loaderCount.textContent = count;
        loaderProgress.style.width = count + '%';
    }, 40);

    // ─── CUSTOM CURSOR ────────────────────────────
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX; mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    function animateFollower() {
        followerX += (mouseX - followerX) * 0.12;
        followerY += (mouseY - followerY) * 0.12;
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';
        requestAnimationFrame(animateFollower);
    }
    animateFollower();

    document.querySelectorAll('a, button, .project-card, .flip-card').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    // ─── FLIP CARD — touch toggle for mobile ─────
    const flipCard = document.getElementById('flip-card');
    if (flipCard) {
        flipCard.addEventListener('click', () => {
            // Toggle flip on tap (mobile)
            flipCard.classList.toggle('flipped');
            const inner = flipCard.querySelector('.flip-card-inner');
            if (flipCard.classList.contains('flipped')) {
                inner.style.transform = 'rotateY(180deg)';
            } else {
                inner.style.transform = '';
            }
        });
    }

    // ─── NAVBAR ───────────────────────────────────
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY + 120;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) link.classList.add('active');
                });
            }
        });
    }, { passive: true });

    // ─── MOBILE MENU ──────────────────────────────
    const burger = document.getElementById('burger');
    const mobileMenu = document.getElementById('mobile-menu');

    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // ─── REVEAL ANIMATION ─────────────────────────
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                if (entry.target.classList.contains('skill-item')) {
                    const fill = entry.target.querySelector('.skill-fill');
                    if (fill) setTimeout(() => { fill.style.width = fill.getAttribute('data-pct') + '%'; }, 200);
                }
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('[data-reveal]').forEach(el => {
        if (!el.closest('.hero')) revealObserver.observe(el);
    });

    // ─── STAT COUNTER ─────────────────────────────
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = +el.getAttribute('data-count');
                const start = performance.now();
                function updateCount(ts) {
                    const p = Math.min((ts - start) / 1800, 1);
                    const eased = 1 - Math.pow(1 - p, 3);
                    el.textContent = Math.floor(eased * target);
                    if (p < 1) requestAnimationFrame(updateCount);
                    else el.textContent = target;
                }
                requestAnimationFrame(updateCount);
                statObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-num[data-count]').forEach(el => statObserver.observe(el));

    // ─── PROJECT CARD mouse tracking glow ────────
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
            const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
            card.style.setProperty('--mx', x + '%');
            card.style.setProperty('--my', y + '%');
        });
    });

    // ─── SMOOTH SCROLL ────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // ─── PARALLAX ────────────────────────────────
    const heroImgWrap = document.querySelector('.flip-card');
    if (heroImgWrap) {
        window.addEventListener('scroll', () => {
            if (window.scrollY < window.innerHeight) {
                heroImgWrap.style.transform = `translateY(${window.scrollY * 0.07}px)`;
            }
        }, { passive: true });
    }

    // ─── MARQUEE pause ────────────────────────────
    const marquee = document.querySelector('.marquee-track');
    if (marquee) {
        marquee.addEventListener('mouseenter', () => marquee.style.animationPlayState = 'paused');
        marquee.addEventListener('mouseleave', () => marquee.style.animationPlayState = 'running');
    }
});
