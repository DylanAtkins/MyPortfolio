document.addEventListener('DOMContentLoaded', () => {
    
    // --- 0. Mobile Navigation ---
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-links a');

    if (hamburger && mobileMenu) {
        // Toggle Menu
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            
            // Optional: Prevent scrolling when menu is open
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
        });

        // Close Menu when link is clicked
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }


    // --- 1. Kinetic Typography (Desktop Only) ---
    const heroSection = document.querySelector('.hero');
    const texts = document.querySelectorAll('.kinetic-text');

    if(heroSection && texts.length > 0) {
        heroSection.addEventListener('mousemove', (e) => {
            // 1. Check for Reduced Motion (Accessibility)
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            
            // 2. Check for Device Size (Responsiveness)
            // We match the CSS breakpoint: only animate if wider than 1024px
            const isDesktop = window.matchMedia('(min-width: 1025px)').matches;

            // If user wants reduced motion OR it's a tablet/mobile, stop here.
            if (prefersReducedMotion || !isDesktop) return;

            const x = (window.innerWidth / 2 - e.pageX) / 15;
            const y = (window.innerHeight / 2 - e.pageY) / 15;

            texts.forEach(text => {
                const speed = text.getAttribute('data-speed');
                text.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });
        });

        // Reset positions when mouse leaves the area
        heroSection.addEventListener('mouseleave', () => {
            texts.forEach(text => {
                text.style.transform = `translate(0px, 0px)`;
            });
        });
    }


    // --- 2. Scroll Reveal & Score Animation ---
    
    const animateScore = (circle) => {
        if (circle.dataset.timer) {
            clearInterval(parseInt(circle.dataset.timer));
        }

        const target = parseInt(circle.getAttribute('data-score'));
        const numberSpan = circle.querySelector('.score-number');
        let current = 0;
        const stepTime = 20; 
        
        const timer = setInterval(() => {
            current += 2;
            if (current > target) {
                current = target;
                clearInterval(timer);
            }
            
            circle.style.background = `conic-gradient(#050505 ${current}%, #e5e5e5 0deg)`;
            if (numberSpan) {
                numberSpan.textContent = current;
            }
        }, stepTime);

        circle.dataset.timer = timer;
    };

    const resetScore = (circle) => {
        if (circle.dataset.timer) {
            clearInterval(parseInt(circle.dataset.timer));
            circle.dataset.timer = "";
        }

        const numberSpan = circle.querySelector('.score-number');
        circle.style.background = `conic-gradient(#050505 0%, #e5e5e5 0deg)`;
        if (numberSpan) {
            numberSpan.textContent = '0';
        }
    };

    const observerOptions = {
        threshold: 0.15 
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const card = entry.target;
            const scores = card.querySelectorAll('.score-circle');

            if (entry.isIntersecting) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
                
                scores.forEach((score, index) => {
                    setTimeout(() => {
                        animateScore(score);
                    }, index * 100); 
                });

            } else {
                scores.forEach(score => {
                    resetScore(score);
                });
            }
        });
    }, observerOptions);

    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (!prefersReducedMotion) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px)';
            card.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        } else {
             card.style.opacity = '1';
             card.style.transform = 'none';
        }
        
        observer.observe(card);
    });
});