/**
 * Modern Micro-interactions and Dynamic Effects
 * Saadeddine Metenani Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Welcome Intro Preloader Effect
    const preloader = document.getElementById('welcome-preloader');
    const fillBar = document.getElementById('preloader-fill'); 
    const percentageText = document.getElementById('preloader-percentage');
    const statusText = document.getElementById('preloader-status-text'); 

    let progress = 0;
    const statusMessages = [
        { threshold: 0, text: 'Initializing workspace...' },
        { threshold: 35, text: 'Loading engineering modules...' },
        { threshold: 70, text: 'Calibrating interface...' },
        { threshold: 95, text: 'Welcome!' }
    ];

    function updatePreloaderStatus(val) {
        if (!statusText) return;
        for (let i = statusMessages.length - 1; i >= 0; i--) {
            if (val >= statusMessages[i].threshold) {
                statusText.textContent = statusMessages[i].text;
                break;
            }
        }
    }

    const progressInterval = setInterval(() => {
        // Dynamic smooth increment
        const increment = Math.floor(Math.random() * 8) + 4;
        progress = Math.min(progress + increment, 100);

        if (fillBar) fillBar.style.width = `${progress}%`;
        if (percentageText) percentageText.textContent = `${progress}%`;
        updatePreloaderStatus(progress);

        if (progress >= 100) {
            clearInterval(progressInterval);
            setTimeout(revealPortfolio, 350);
        }
    }, 45);

    function revealPortfolio() {
        if (preloader) {
            preloader.classList.add('preloader-hidden');
            setTimeout(() => {
                preloader.remove();
            }, 800);
        }

        // Staggered card appearance
        const cards = document.querySelectorAll('.profile-card, .social-card, .stat-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(16px)';
            card.style.transition = 'opacity 0.6s ease-out, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';

            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 80 * index);
        });
    }

    // 2. 3D Tilt Effect on Social and Stat Cards for desktop devices
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const interactiveCards = document.querySelectorAll('.social-card, .stat-card');

        interactiveCards.forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -5;
                const rotateY = ((x - centerX) / centerX) * 5;

                card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }
});

