document.addEventListener('DOMContentLoaded', () => {
    
    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    function toggleMenu() {
        mobileToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        
        // Prevent scrolling when menu is open
        if (mobileMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    mobileToggle.addEventListener('click', toggleMenu);
    
    // Close menu when clicking a link
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // --- Intersection Observer for Scroll Animations ---
    const revealElements = document.querySelectorAll('.reveal-card, .reveal-up, .reveal-left, .reveal-right');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- Stats Counter Animation ---
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasCounted = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasCounted) {
                hasCounted = true;
                
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    const duration = 2000; // 2 seconds
                    const frameRate = 1000 / 60; // 60fps
                    const totalFrames = Math.round(duration / frameRate);
                    let currentFrame = 0;
                    
                    const counter = setInterval(() => {
                        currentFrame++;
                        // Easing function (easeOutExpo)
                        const progress = currentFrame / totalFrames;
                        const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
                        
                        const currentVal = Math.round(target * easeProgress);
                        stat.textContent = currentVal;
                        
                        if (currentFrame === totalFrames) {
                            stat.textContent = target;
                            clearInterval(counter);
                        }
                    }, frameRate);
                });
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.getElementById('statsGrid');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // --- Hero Canvas Particle Effect (Floating Lights) ---
    const canvas = document.getElementById('heroParticles');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        
        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = document.querySelector('.hero').offsetHeight;
        }
        
        window.addEventListener('resize', resize);
        resize();
        
        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 3 + 1;
                this.speedY = Math.random() * -0.5 - 0.2; // Float upwards
                this.speedX = Math.random() * 0.4 - 0.2; // Drift sideways
                // Warm amber/gold color scheme for lights
                this.color = `rgba(212, 168, 67, ${Math.random() * 0.5 + 0.1})`;
                this.alpha = Math.random() * 0.5 + 0.1;
            }
            
            update() {
                this.y += this.speedY;
                this.x += this.speedX;
                
                // Fade effect
                if (this.y < height / 2) {
                    this.alpha -= 0.002;
                }
                
                // Reset when off screen or faded out
                if (this.y < -10 || this.alpha <= 0 || this.x < -10 || this.x > width + 10) {
                    this.y = height + 10;
                    this.x = Math.random() * width;
                    this.alpha = Math.random() * 0.5 + 0.1;
                }
            }
            
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color.replace(/[^,]+(?=\))/, this.alpha);
                
                // Add glow
                ctx.shadowBlur = 10;
                ctx.shadowColor = 'rgba(212, 168, 67, 0.8)';
                
                ctx.fill();
                
                // Reset shadow for performance
                ctx.shadowBlur = 0;
            }
        }
        
        function initParticles() {
            particles = [];
            const particleCount = window.innerWidth < 768 ? 30 : 70; // Less on mobile
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        }
        
        function animate() {
            ctx.clearRect(0, 0, width, height);
            
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
            }
            
            requestAnimationFrame(animate);
        }
        
        // Respect prefers-reduced-motion
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (!prefersReducedMotion.matches) {
            initParticles();
            animate();
        }
    }
});
