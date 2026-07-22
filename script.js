/* ==========================================
   PORTFOLIO INTERACTIVE LOGIC (VANILLA JS)
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    /* ------------------------------------------
       1. THEME TOGGLER (DARK / LIGHT MODE)
       ------------------------------------------ */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('portfolio-theme') || 'dark';

    document.documentElement.setAttribute('data-theme', currentTheme);

    themeToggleBtn.addEventListener('click', () => {
        const theme = document.documentElement.getAttribute('data-theme');
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
    });

    /* ------------------------------------------
       2. MOBILE MENU TOGGLE
       ------------------------------------------ */
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }

    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }

    // Close menu when clicking link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    });

    /* ------------------------------------------
       3. HEADER SCROLL & ACTIVE LINK INDICATOR
       ------------------------------------------ */
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section[id]');

    function scrollHeader() {
        if (window.scrollY >= 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    function scrollActive() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    }

    window.addEventListener('scroll', () => {
        scrollHeader();
        scrollActive();
    });

    /* ------------------------------------------
       4. TYPEWRITER EFFECT (HERO TITLE)
       ------------------------------------------ */
    const typingTextEl = document.getElementById('typing-text');
    const roles = [
        'Full-Stack Developer',
        'UI/UX Specialist',
        'React & Node Architect',
        'Cloud Solutions Engineer'
    ];
    
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const delayBetweenRoles = 2000;

    function typeEffect() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typingTextEl.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingTextEl.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            setTimeout(typeEffect, delayBetweenRoles);
            return;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }

        const nextSpeed = isDeleting ? erasingSpeed : typingSpeed;
        setTimeout(typeEffect, nextSpeed);
    }

    if (typingTextEl) {
        setTimeout(typeEffect, 1000);
    }

    /* ------------------------------------------
       5. ANIMATED STATS COUNTER
       ------------------------------------------ */
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimatedStats = false;

    function animateStats() {
        statNumbers.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const speed = 200; // lower is faster
            const increment = target / speed;

            let count = 0;
            const updateCount = () => {
                count += increment;
                if (count < target) {
                    stat.innerText = Math.ceil(count);
                    setTimeout(updateCount, 15);
                } else {
                    stat.innerText = target;
                }
            };
            updateCount();
        });
    }

    // Trigger stats counter on scroll into view
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasAnimatedStats) {
                hasAnimatedStats = true;
                animateStats();
            }
        }, { threshold: 0.3 });

        observer.observe(aboutSection);
    }

    /* ------------------------------------------
       6. PROJECTS FILTER SYSTEM
       ------------------------------------------ */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === cardCategory) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    /* ------------------------------------------
       7. PROJECT MODAL DETAILS
       ------------------------------------------ */
    const modal = document.getElementById('project-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalBody = document.getElementById('modal-body');

    const projectData = {
        '1': {
            title: 'Nexus AI Analytics Dashboard',
            category: 'Web App',
            img: 'assets/images/project1.png',
            description: 'Nexus AI is a modern SaaS dashboard providing real-time data visualizer, custom KPI widgets, and AI-driven predictive insights. Designed for enterprise scalability and high-throughput data analysis.',
            tech: ['React.js', 'TypeScript', 'Node.js', 'Chart.js', 'TailwindCSS', 'PostgreSQL'],
            features: [
                'Real-time WebSocket data updates',
                'Customizable drag-and-drop dashboard widgets',
                'Predictive AI forecasting charts',
                'Multi-tenant role management & export tools'
            ],
            demoUrl: 'https://example.com'
        },
        '2': {
            title: 'PulseFit Health Tracker',
            category: 'Mobile App',
            img: 'assets/images/project2.png',
            description: 'PulseFit is an intuitive cross-platform health application that tracks daily workouts, sleep metrics, and calorie intake with gamified milestones.',
            tech: ['React Native', 'Redux Toolkit', 'Firebase', 'GraphQL', 'Tailwind Native'],
            features: [
                'Apple Health & Google Fit API synchronization',
                'Custom workout builder and interval timer',
                'Social leaderboard with friends',
                'Offline storage & automated cloud backup'
            ],
            demoUrl: 'https://example.com'
        },
        '3': {
            title: 'Aura Design Studio Experience',
            category: 'UI/UX Design',
            img: 'assets/images/project3.png',
            description: 'Complete UI/UX design system and landing experience developed for a top-tier digital luxury agency in London.',
            tech: ['Figma', 'Design Tokens', 'GSAP Animations', 'CSS3 Grid/Flex'],
            features: [
                'Full responsive design system with 100+ components',
                'Interactive fluid 3D animations',
                'Optimized dark/light adaptive color scheme',
                'Complete interactive Figma prototype'
            ],
            demoUrl: 'https://example.com'
        }
    };

    function openModal(projectId) {
        const data = projectData[projectId];
        if (!data) return;

        modalBody.innerHTML = `
            <div style="margin-bottom: 1.5rem;">
                <img src="${data.img}" alt="${data.title}" style="width: 100%; border-radius: var(--radius-md); max-height: 320px; object-fit: cover; margin-bottom: 1.5rem;">
                <span class="project-tag" style="display:inline-block; margin-bottom: 0.5rem;">${data.category}</span>
                <h2 style="font-size: 1.8rem; margin-bottom: 1rem;">${data.title}</h2>
                <p style="color: var(--text-secondary); line-height: 1.7; margin-bottom: 1.5rem;">${data.description}</p>
            </div>

            <div style="margin-bottom: 1.5rem;">
                <h4 style="margin-bottom: 0.75rem; color: var(--accent-cyan); font-size: 1.1rem;"><i class="fa-solid fa-list-check"></i> Key Features</h4>
                <ul style="list-style: none; padding-left: 0;">
                    ${data.features.map(f => `<li style="margin-bottom: 0.5rem; color: var(--text-primary); display: flex; align-items: center; gap: 0.5rem;"><i class="fa-solid fa-check" style="color: var(--accent-emerald);"></i> ${f}</li>`).join('')}
                </ul>
            </div>

            <div style="margin-bottom: 2.0rem;">
                <h4 style="margin-bottom: 0.75rem; color: var(--accent-purple); font-size: 1.1rem;"><i class="fa-solid fa-code"></i> Technologies Used</h4>
                <div class="project-tech">
                    ${data.tech.map(t => `<span style="padding: 0.4rem 0.8rem; background: rgba(255,255,255,0.08); border-radius: var(--radius-sm); font-size: 0.85rem; color: var(--text-primary);">${t}</span>`).join('')}
                </div>
            </div>

            <div style="display: flex; gap: 1rem;">
                <a href="${data.demoUrl}" target="_blank" rel="noopener" class="btn btn-primary" style="flex: 1;">
                    <span>Live Preview</span>
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
            </div>
        `;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    document.querySelectorAll('.open-modal-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.project-card');
            if (card) {
                const projectId = card.getAttribute('data-project-id');
                openModal(projectId);
            }
        });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    /* ------------------------------------------
       8. CONTACT FORM VALIDATION & TOAST
       ------------------------------------------ */
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    function showToast(msg) {
        toastMessage.innerText = msg;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');

            // Reset error states
            document.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));

            // Name check
            if (!name.value.trim()) {
                name.closest('.form-group').classList.add('error');
                isValid = false;
            }

            // Email check
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                email.closest('.form-group').classList.add('error');
                isValid = false;
            }

            // Subject check
            if (!subject.value.trim()) {
                subject.closest('.form-group').classList.add('error');
                isValid = false;
            }

            // Message check
            if (message.value.trim().length < 10) {
                message.closest('.form-group').classList.add('error');
                isValid = false;
            }

            if (isValid) {
                const submitBtn = document.getElementById('submit-btn');
                submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
                submitBtn.disabled = true;

                setTimeout(() => {
                    submitBtn.innerHTML = `<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>`;
                    submitBtn.disabled = false;
                    contactForm.reset();
                    showToast('Your message has been sent successfully! I will reply soon.');
                }, 1500);
            }
        });
    }
});
