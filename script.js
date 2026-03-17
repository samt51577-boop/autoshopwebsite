document.addEventListener('DOMContentLoaded', () => {

    // ═══════════════════════════════════════════
    //  HERO CANVAS — Frame Sequence Animation
    // ═══════════════════════════════════════════
    const canvas = document.getElementById('hero-canvas');
    const context = canvas.getContext('2d');
    const frameCount = 192;

    const currentFrame = index => {
        const paddedIndex = index.toString().padStart(3, '0');
        return `./car images/frame_${paddedIndex}_delay-0.041s.jpg`;
    };

    const images = [];
    const preloadImages = () => {
        for (let i = 0; i < frameCount; i++) {
            images[i] = new Image();
            images[i].src = currentFrame(i);
        }
    };

    const img = new Image();
    img.src = currentFrame(0);

    const setCanvasSize = (image) => {
        canvas.width = image.naturalWidth || 1920;
        canvas.height = image.naturalHeight || 1080;
    };

    img.onload = function () {
        setCanvasSize(img);
        context.drawImage(img, 0, 0, canvas.width, canvas.height);
    };

    window.addEventListener('scroll', () => {
        const html = document.documentElement;
        const heroSection = document.getElementById('hero');
        const scrollHeight = heroSection.offsetHeight - window.innerHeight;
        const scrollTop = html.scrollTop;

        let scrollFraction = scrollTop / scrollHeight;
        if (scrollFraction < 0) scrollFraction = 0;
        if (scrollFraction > 1) scrollFraction = 1;

        const frameIndex = Math.min(
            frameCount - 1,
            Math.floor(scrollFraction * frameCount)
        );

        requestAnimationFrame(() => updateImage(frameIndex + 1));
    });

    const updateImage = index => {
        if (images[index - 1] && images[index - 1].complete) {
            setCanvasSize(images[index - 1]);
            context.drawImage(images[index - 1], 0, 0, canvas.width, canvas.height);
        } else {
            img.src = currentFrame(index - 1);
            setCanvasSize(img);
            context.drawImage(img, 0, 0, canvas.width, canvas.height);
        }
    };

    preloadImages();

    window.addEventListener('resize', () => {
        window.dispatchEvent(new Event('scroll'));
    });


    // ═══════════════════════════════════════════
    //  HEADER — Scroll State
    // ═══════════════════════════════════════════
    const header = document.getElementById('main-header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScroll = scrollY;
    });


    // ═══════════════════════════════════════════
    //  INTERSECTION OBSERVER — Animate on Scroll
    // ═══════════════════════════════════════════
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                // Also trigger in-view for the transformation image
                if (entry.target.classList.contains('transformation-bg')) {
                    entry.target.classList.add('in-view');
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe pillars with staggered delay
    const pillars = document.querySelectorAll('.pillar');
    pillars.forEach((pillar, index) => {
        pillar.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(pillar);
    });

    // Observe the transformation image
    const transformImg = document.getElementById('transform-img');
    if (transformImg) {
        observer.observe(transformImg);
    }

    // Observe section eyebrows and overlays
    const revealElements = document.querySelectorAll('.transformation-overlay, .cta-content');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });

    const contentObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                contentObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    revealElements.forEach(el => contentObserver.observe(el));


    // ═══════════════════════════════════════════
    //  TRUST NUMBERS — Count Up Animation
    // ═══════════════════════════════════════════
    const trustNumbers = document.querySelectorAll('.trust-number');
    let numbersAnimated = false;

    const animateNumbers = () => {
        if (numbersAnimated) return;
        numbersAnimated = true;

        trustNumbers.forEach(numEl => {
            const target = parseInt(numEl.getAttribute('data-target'));
            const duration = 2000; // ms
            const startTime = performance.now();

            const easeOutQuart = t => 1 - Math.pow(1 - t, 4);

            const tick = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easedProgress = easeOutQuart(progress);
                const current = Math.floor(easedProgress * target);

                numEl.textContent = current;

                if (progress < 1) {
                    requestAnimationFrame(tick);
                } else {
                    numEl.textContent = target;
                }
            };

            requestAnimationFrame(tick);
        });
    };

    const ctaSection = document.getElementById('cta-final');
    if (ctaSection) {
        const numberObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateNumbers();
                    numberObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        numberObserver.observe(ctaSection);
    }


    // ═══════════════════════════════════════════
    //  SMOOTH PARALLAX on transformation image
    // ═══════════════════════════════════════════
    const transformSection = document.querySelector('.transformation-hero');
    if (transformSection) {
        const transformBg = transformSection.querySelector('.transformation-bg');
        window.addEventListener('scroll', () => {
            const rect = transformSection.getBoundingClientRect();
            const scrollPercent = -rect.top / (rect.height + window.innerHeight);
            if (scrollPercent >= -0.3 && scrollPercent <= 1.3) {
                const parallaxY = scrollPercent * 40; // subtle
                transformBg.style.transform = `scale(1.05) translateY(${parallaxY}px)`;
            }
        });
    }

});
