/* ===== PARIS ATELIER — Script ===== */
(function () {
    'use strict';

    // ---- Petal Fall Effect ----
    const canvas = document.getElementById('petalCanvas');
    const ctx = canvas.getContext('2d');
    let petals = [];
    const PETAL_COUNT = 18;
    const petalColors = ['#E8B4B8', '#F5E6CC', '#C9ADA7', '#f4c2c2'];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Petal {
        constructor() { this.reset(true); }
        reset(init) {
            this.x = Math.random() * canvas.width;
            this.y = init ? Math.random() * -canvas.height : -20;
            this.size = Math.random() * 8 + 4;
            this.speedY = Math.random() * 0.8 + 0.3;
            this.speedX = Math.random() * 0.6 - 0.3;
            this.rotation = Math.random() * 360;
            this.rotSpeed = Math.random() * 2 - 1;
            this.opacity = Math.random() * 0.4 + 0.15;
            this.color = petalColors[Math.floor(Math.random() * petalColors.length)];
        }
        update() {
            this.y += this.speedY;
            this.x += this.speedX + Math.sin(this.y * 0.008) * 0.4;
            this.rotation += this.rotSpeed;
            if (this.y > canvas.height + 20) this.reset(false);
        }
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, this.size, this.size * 0.5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    for (let i = 0; i < PETAL_COUNT; i++) petals.push(new Petal());

    function animatePetals() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        petals.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animatePetals);
    }
    animatePetals();

    // ---- Cart Counter ----
    let cartCount = 0;
    const cartCountEl = document.querySelector('.cart-count');

    // ---- Color Selectors ----
    document.querySelectorAll('.product-card').forEach(card => {
        card.querySelectorAll('.color-dot').forEach(dot => {
            dot.addEventListener('click', () => {
                card.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
            });
        });

        // ---- Size Selectors ----
        card.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                card.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });

        // ---- Add to Cart ----
        card.querySelector('.add-to-cart').addEventListener('click', function () {
            cartCount++;
            cartCountEl.textContent = cartCount;
            this.classList.add('added');
            this.textContent = 'Ajouté ✓';
            setTimeout(() => {
                this.classList.remove('added');
                this.textContent = 'Ajouter au Panier';
            }, 1500);
        });
    });

    // ---- Scroll Reveal ----
    const revealCards = document.querySelectorAll('[data-reveal]');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('revealed'), i * 120);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    revealCards.forEach(el => revealObserver.observe(el));

    // ---- Mobile Menu ----
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    // ---- Smooth Scroll ----
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                navLinks.classList.remove('open');
            }
        });
    });
})();
