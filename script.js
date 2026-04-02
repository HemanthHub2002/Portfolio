document.addEventListener('DOMContentLoaded', () => {
    // 0. Force scroll to top on refresh
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // 1. Hide Loader
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    });

    // 2. Typing Effect
    const roles = ["Modern Web Apps", "Responsive Layouts", "Stylish UI/UX", "Scalable Backends"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeRole = document.getElementById('type-role');

    function type() {
        const currentRole = roles[roleIndex];
        if (isDeleting) {
            typeRole.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typeRole.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            setTimeout(type, 2000);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(type, 500);
        } else {
            setTimeout(type, isDeleting ? 50 : 100);
        }
    }
    type();

    // 3. GitHub API Integration
    const githubContainer = document.getElementById('github-projects');
    const username = 'HemanthHub2002';

    // Image mapping for featured repos
    const projectImages = {
        'Aira-Beauty': 'assets/projects/aira.png',
        'Figa-django': 'assets/projects/figa.png',
        'JS-Fashion': 'assets/projects/fashion.png',
        'WeatherApp': 'assets/projects/weather.png'
    };

    const fallbackGradient = 'linear-gradient(45deg, #e5e7eb, #d1d5db)';

    async function fetchProjects() {
        try {
            const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=12`);
            const repos = await response.json();
            
            githubContainer.innerHTML = ''; // Clear loader

            const featuredNames = Object.keys(projectImages);
            
            repos.sort((a, b) => {
                const aFeatured = featuredNames.includes(a.name);
                const bFeatured = featuredNames.includes(b.name);
                if (aFeatured && !bFeatured) return -1;
                if (!aFeatured && bFeatured) return 1;
                return 0;
            });

            repos.forEach(repo => {
                if (repo.name.toLowerCase() === username.toLowerCase()) return;

                const card = document.createElement('div');
                card.className = 'project-card animate-on-scroll';
                
                const imageSrc = projectImages[repo.name] || '';
                const tags = [];
                if (repo.language) tags.push(repo.language);
                if (repo.name.toLowerCase().includes('react')) tags.push('React');
                if (repo.name.toLowerCase().includes('django')) tags.push('Django');

                card.innerHTML = `
                    <div class="project-img-container">
                        ${imageSrc ? `<img src="${imageSrc}" alt="${repo.name}" class="project-img">` : `<div style="width:100%; height:100%; background:${fallbackGradient}"></div>`}
                        <div class="project-overlay"></div>
                    </div>
                    <div class="project-content">
                        <div class="project-header">
                            <div class="project-icon">📂</div>
                            <div class="project-links">
                                <a href="${repo.html_url}" target="_blank" title="View Code"><i>Code</i></a>
                                ${repo.homepage ? `<a href="${repo.homepage}" target="_blank" title="Live Demo"><i>Live</i></a>` : ''}
                            </div>
                        </div>
                        <h4 class="project-title">${repo.name.replace(/-/g, ' ')}</h4>
                        <p class="project-desc">${repo.description || 'A stylish project exploring modern web technologies and clean design implementations.'}</p>
                        <div class="project-tags">
                            ${tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                        </div>
                    </div>
                `;
                githubContainer.appendChild(card);
            });

            // Re-trigger observer for new elements
            initObserver();

        } catch (error) {
            console.error('Error fetching GitHub projects:', error);
            githubContainer.innerHTML = '<p>Oops! Failed to load projects. Please visit my GitHub profile.</p>';
        }
    }
    fetchProjects();

    // 4. Intersection Observer for Scroll Animations
    function initObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('appear');
                    
                    // Specific logic for skill progress bars
                    if (entry.target.id === 'skills' || entry.target.classList.contains('skills-grid')) {
                        const bars = entry.target.querySelectorAll('.skill-progress');
                        bars.forEach((bar, index) => {
                            const percent = bar.getAttribute('data-percent');
                            setTimeout(() => {
                                bar.style.width = `${percent}%`;
                            }, index * 100); // Staggered animation
                        });
                    }
                }
            });
        }, observerOptions);

        document.querySelectorAll('.animate-on-scroll, #skills').forEach(el => observer.observe(el));
    }
    initObserver();

    // 5. Navigation Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '0.7rem 0';
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.05)';
        } else {
            header.style.padding = '1.2rem 0';
            header.style.background = 'rgba(255, 255, 255, 0.8)';
            header.style.boxShadow = 'none';
        }
    });

    // 6. Active Nav Link on Scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 7. Email Button Click-to-Copy
    const emailBtn = document.getElementById('email-btn');
    if (emailBtn) {
        emailBtn.addEventListener('click', (e) => {
            const email = 'hemanthkgr2002@gmail.com';
            
            // Try to copy to clipboard
            if (navigator.clipboard) {
                navigator.clipboard.writeText(email).then(() => {
                    showToast('Email Copied to Clipboard!');
                }).catch(err => {
                    console.error('Failed to copy: ', err);
                });
            }
        });
    }

    function showToast(message) {
        let toast = document.querySelector('.toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'toast';
            document.body.appendChild(toast);
        }
        
        toast.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // 8. Background Parallax & Element Tilt
    const blobs = document.querySelectorAll('.blob');
    const tiltElements = document.querySelectorAll('.profile-frame, .project-card, .cert-card');
    
    window.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        // Parallax blobs
        blobs.forEach((blob, index) => {
            const speed = (index + 1) * 20;
            const xOffset = (x - 0.5) * speed;
            const yOffset = (y - 0.5) * speed;
            blob.style.translate = `${xOffset}px ${yOffset}px`;
        });

        // Magnetic Tilt
        tiltElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const deltaX = (e.clientX - centerX) / (window.innerWidth / 2);
                const deltaY = (e.clientY - centerY) / (window.innerHeight / 2);
                
                // Very subtle rotation for premium feel
                const rotateX = deltaY * 5; 
                const rotateY = -deltaX * 5;
                el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
            }
        });

        // 9. Custom Cursor (Desktop Only)
        if (cursorDot && cursorOutline && !isTouchDevice) {
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top = `${e.clientY}px`;
            cursorOutline.style.left = `${e.clientX}px`;
            cursorOutline.style.top = `${e.clientY}px`;
        }
    });

    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    const interactables = document.querySelectorAll('a, button, .btn, .project-card, .cert-card, .skill-card');
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (!isTouchDevice) {
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => cursorOutline.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => cursorOutline.classList.remove('cursor-hover'));
        });
    } else {
        if (cursorDot) cursorDot.style.display = 'none';
        if (cursorOutline) cursorOutline.style.display = 'none';
    }

    // 10. Cinematic Staggered Entrance
    const hero = document.querySelector('.hero');
    const heroElements = document.querySelectorAll('.hero-content > *');
    
    if (hero) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                hero.classList.add('loaded');
                heroElements.forEach((el, index) => {
                    el.style.transitionDelay = `${index * 0.1}s`;
                });
            }, 500);
        });
    }

    // 11. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinksList = document.querySelector('.nav-links');
    const navItemsList = document.querySelectorAll('.nav-links li a');

    if (hamburger && navLinksList) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinksList.classList.toggle('active');
        });

        navItemsList.forEach(item => {
            item.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinksList.classList.remove('active');
            });
        });
    }
});
