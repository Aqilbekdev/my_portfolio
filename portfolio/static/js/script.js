/* Aqilbek Seyilbekov - Portfolio Script (Optimized Version) */

document.addEventListener('DOMContentLoaded', () => {

    // 1. AOS & Typed.js ishga tushirish
    AOS.init({ duration: 1000, once: true });

    if (document.querySelector('#typed')) {
        new Typed('#typed', {
            strings: ['Django Developer', 'Python Expert', 'Bot Creator'],
            typeSpeed: 60,
            backSpeed: 40,
            loop: true
        });
    }

    // 2. DARK/LIGHT MODE LOGIC (Tuzatildi)
    const themeToggle = document.querySelector('#theme-toggle');
    const themeIcon = document.querySelector('#theme-icon');
    const body = document.body;

    const updateThemeIcon = (theme) => {
        if (theme === 'light') {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        }
    };

    // Saqlangan rejimni yuklash
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    body.setAttribute('data-theme', savedTheme);
    if (themeIcon) updateThemeIcon(savedTheme);

    // Click hodisasi
    if (themeToggle) {
        themeToggle.addEventListener('click', (e) => {
            e.preventDefault();
            const currentTheme = body.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            body.setAttribute('data-theme', newTheme);
            localStorage.setItem('portfolio-theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    // 3. Navbar Scroll Animatsiyasi (Dinamik ranglar bilan)
    const header = document.querySelector(".glass-header");
    window.addEventListener("scroll", () => {
        if (header) {
            const isDark = body.getAttribute('data-theme') === 'dark';
            if (window.scrollY > 50) {
                header.style.padding = "10px 0";
                header.style.background = isDark ? "rgba(8, 10, 18, 0.95)" : "rgba(255, 255, 255, 0.95)";
            } else {
                header.style.padding = "15px 0";
                header.style.background = isDark ? "rgba(8, 10, 18, 0.85)" : "rgba(255, 255, 255, 0.85)";
            }
        }
    });

    // 4. Progress Bar Animatsiyasi
    const initProgressBars = () => {
        const bars = document.querySelectorAll('.progress-bar, .anim-bar');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    let target = bar.getAttribute('aria-valuenow');
                    if (!target) {
                        const inlineStyle = bar.getAttribute('style') || "";
                        const match = inlineStyle.match(/--v:\s*(\d+)/);
                        if (match) target = match[1];
                    }
                    if (target) {
                        setTimeout(() => {
                            bar.style.setProperty('width', target + '%', 'important');
                        }, 200);
                    }
                    observer.unobserve(bar);
                }
            });
        }, { threshold: 0.1 });

        bars.forEach(bar => {
            bar.style.setProperty('width', '0', 'important');
            observer.observe(bar);
        });
    };
    initProgressBars();

    // 5. 3D Tilt Effect
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".glass-card"), {
            max: 10,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
        });
    }
});