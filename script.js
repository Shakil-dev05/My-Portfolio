const projectsData = [
    {
        number: "01",
        category: "News Website",
        title: "Sky TV Bangla News Portal",
        description: "A modern Bangla news portal featuring breaking news, category-based articles, responsive design, and a clean user interface for real-time updates.",
        tech: ["Html", "Css", "Javascript","Firebase"],
        link: "https://shakil-dev05.github.io/Sky-TV/", 
        image: "images/project-1.png.png",
        fallbackImage: "https://via.placeholder.com/400x280/667eea/ffffff?text=Sky+TV+News",
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        featured: true
    },
    {
        number: "02",
        category: "College Website UI",
        title: "Kendua Government College Website UI",
        description: "A responsive web portal for Kendua Government College featuring online admission, fee payment, and real-time notice updates to digitize campus management.",
        tech: ["Html", "Css", "Javascript", "Firebase"],
        link: "https://shakil-dev05.github.io/Collage-site-Demo/",
        image: "images/project-2.png.png",
        fallbackImage: "https://via.placeholder.com/400x280/f093fb/ffffff?text=College+Website",
        gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        featured: true
    },
    {
        number: "03",
        category: "Web Utility",
        title: "Health Calculator Pro",
        description: "A sleek health tool featuring a BMI and Age calculator. Designed with a modern UI to help users track body mass index and personal health metrics efficiently.",
        tech: ["Html", "Css", "Javascript"],
        link: "https://shakil-dev05.github.io/BMI-Age-Calculator/",
        image: "images/project-3.png.png",
        fallbackImage: "https://via.placeholder.com/400x280/4facfe/ffffff?text=Health+Calculator",
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        featured: true
    },
    {
        number: "04",
        category: "Web Utility",
        title: "Neumorphic Calculator",
        description: "A clean and functional web calculator with a modern Neumorphic UI design. It supports all basic arithmetic operations with a responsive, user-friendly interface.",
        tech: ["Html", "Css", "Javascript"],
        link: "https://shakil-dev05.github.io/Calculator/",
        image: "images/project-4.png.png",
        fallbackImage: "https://via.placeholder.com/400x280/fa709a/ffffff?text=Calculator",
        gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        featured: false
    },
    {
        number: "05",
        category: "Web Game",
        title: "Snake: Ultimate Edition",
        description: "A classic Snake game with a neon-themed UI, featuring multiple difficulty levels (Easy, Medium, Hard) and high-score tracking.",
        tech: ["Html", "Css", "Javascript"],
        link: "https://shakil-dev05.github.io/Snake-Game/",
        image: "images/project-5.png.png",
        fallbackImage: "https://via.placeholder.com/400x280/30cfd0/ffffff?text=Snake+Game",
        gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
        featured: false
    },
    {
        number: "06",
        category: "Web Utility",
        title: "Interactive Quiz App",
        description: "A clean and responsive quiz application featuring timer-based questions, multiple-choice options, and progress tracking for an engaging user experience.",
        tech: ["Html", "Css", "Javascript"],
        link: "https://shakil-dev05.github.io/QUIZ-APP/",
        image: "images/project-6.png.png",
        fallbackImage: "https://via.placeholder.com/400x280/a8edea/ffffff?text=Quiz+App",
        gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        featured: false
    }
];


window.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    loadProfileData();
    animateSkills();
});


// উন্নত Fallback সহ Project Render Function
function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    
    grid.innerHTML = projectsData.map((project, index) => `
        <div class="project-card" onclick="openProject('${project.link}')">
            <div class="project-image-wrapper">
                ${project.featured ? '<div class="project-featured-badge">⭐ Featured</div>' : ''}
                ${project.image ? 
                    `<img src="${project.image}" 
                         alt="${project.title}" 
                         class="project-image" 
                         loading="lazy"
                         data-fallback="${project.fallbackImage || ''}"
                         data-gradient="${project.gradient}"
                         data-title="${project.title}"
                         onerror="handleImageError(this)">
                     <div class="project-placeholder" style="background: ${project.gradient}; display: none;">
                        <div class="project-placeholder-icon">🖼️</div>
                        <div class="project-placeholder-text">Loading...</div>
                    </div>` :
                    `<div class="project-placeholder" style="background: ${project.gradient};">
                        <div class="project-placeholder-icon">🖼️</div>
                        <div class="project-placeholder-text">No Image</div>
                    </div>`
                }
            </div>
            <div class="project-content">
                <div class="project-meta">
                    <span class="project-number">PROJECT ${project.number}</span>
                    <span class="project-category">${project.category}</span>
                </div>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-footer">
                    <div class="project-tech-stack">
                        ${project.tech.map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
                    </div>
                    <span class="project-link-btn"><span>View →</span></span>
                </div>
            </div>
        </div>
    `).join('');
}

// উন্নত Image Error Handling Function
function handleImageError(img) {
    const fallbackImage = img.getAttribute('data-fallback');
    const gradient = img.getAttribute('data-gradient');
    const title = img.getAttribute('data-title');
    const placeholder = img.nextElementSibling;
    
    // প্রথম চেষ্টা: Fallback image দেখান
    if (fallbackImage && !img.hasAttribute('data-fallback-tried')) {
        img.setAttribute('data-fallback-tried', 'true');
        img.src = fallbackImage;
        return;
    }
    
    // দ্বিতীয় চেষ্টা: Gradient placeholder দেখান
    img.style.display = 'none';
    if (placeholder) {
        placeholder.style.display = 'flex';
        placeholder.innerHTML = `
            <div class="project-placeholder-icon">📸</div>
            <div class="project-placeholder-text">${title}</div>
        `;
    }
}

// Image Loading Retry System with timeout
function retryImageLoad(img, retries = 3, delay = 2000) {
    let attempts = 0;
    
    const tryLoad = () => {
        if (attempts >= retries) {
            handleImageError(img);
            return;
        }
        
        const newImg = new Image();
        newImg.onload = () => {
            img.src = newImg.src;
        };
        newImg.onerror = () => {
            attempts++;
            setTimeout(tryLoad, delay);
        };
        newImg.src = img.src + '?retry=' + attempts;
    };
    
    tryLoad();
}


function openProject(url) {
    if (url && !url.includes('yourproject')) {
        window.open(url, '_blank');
    } else {
        alert('এই প্রজেক্টের লিংক এখনও যোগ করা হয়নি!');
    }
}

function animateSkills() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = document.querySelectorAll('.skill-progress');
                progressBars.forEach(bar => {
                    const progress = bar.getAttribute('data-progress');
                    setTimeout(() => {
                        bar.style.width = progress + '%';
                    }, 100);
                });
                observer.disconnect();
            }
        });
    }, { threshold: 0.3 });

    const skillsSection = document.querySelector('.skills-section');
    if (skillsSection) {
        observer.observe(skillsSection);
    }
}


function saveAllData() {
    const data = {
        brand: document.querySelector('.brand').textContent,
        profile: {
            greeting: document.querySelector('.profile-title span:first-child').textContent,
            name: document.querySelector('.gradient-text').textContent,
            subtitle: document.querySelector('.profile-subtitle').textContent
        },
        skills: [],
        footer: {
            title: document.querySelector('.footer-title').textContent,
            subtitle: document.querySelector('.footer-subtitle').textContent,
            copyright: document.querySelector('.footer-bottom p').textContent,
            social: []
        }
    };

    document.querySelectorAll('.skill-item').forEach(item => {
        data.skills.push({
            name: item.querySelector('.skill-name').textContent,
            percentage: item.querySelector('.skill-percentage').textContent
        });
    });

    document.querySelectorAll('.social-icon').forEach(icon => {
        data.footer.social.push(icon.getAttribute('href'));
    });

    localStorage.setItem('portfolioData', JSON.stringify(data));
    showNotification('✅ সব পরিবর্তন সেভ হয়েছে!');
}


function loadProfileData() {
    const profileImage = localStorage.getItem('profileImage');
    if (profileImage) {
        const placeholder = document.getElementById('profileImagePlaceholder');
        if (placeholder) {
            placeholder.outerHTML = `<img src="${profileImage}" alt="Profile" class="profile-image" id="profileImagePlaceholder">`;
        }
    }

    const data = JSON.parse(localStorage.getItem('portfolioData') || '{}');
    
    if (data.brand) {
        const brandEl = document.querySelector('.brand');
        if (brandEl) brandEl.textContent = data.brand;
    }
    
    if (data.profile) {
        const greetingEl = document.querySelector('.profile-title span:first-child');
        const nameEl = document.querySelector('.gradient-text');
        const subtitleEl = document.querySelector('.profile-subtitle');
        
        if (greetingEl) greetingEl.textContent = data.profile.greeting;
        if (nameEl) nameEl.textContent = data.profile.name;
        if (subtitleEl) subtitleEl.textContent = data.profile.subtitle;
    }

    if (data.skills) {
        const skillItems = document.querySelectorAll('.skill-item');
        data.skills.forEach((skill, i) => {
            if (skillItems[i]) {
                skillItems[i].querySelector('.skill-name').textContent = skill.name;
                skillItems[i].querySelector('.skill-percentage').textContent = skill.percentage;
                const progress = parseInt(skill.percentage);
                skillItems[i].querySelector('.skill-progress').setAttribute('data-progress', progress);
            }
        });
    }

    if (data.footer) {
        const footerTitleEl = document.querySelector('.footer-title');
        const footerSubtitleEl = document.querySelector('.footer-subtitle');
        const copyrightEl = document.querySelector('.footer-bottom p');
        
        if (footerTitleEl) footerTitleEl.textContent = data.footer.title;
        if (footerSubtitleEl) footerSubtitleEl.textContent = data.footer.subtitle;
        if (copyrightEl) copyrightEl.textContent = data.footer.copyright;
        
        if (data.footer.social) {
            const socialIcons = document.querySelectorAll('.social-icon');
            data.footer.social.forEach((url, i) => {
                if (socialIcons[i]) {
                    socialIcons[i].setAttribute('href', url);
                }
            });
        }
    }
}


document.querySelectorAll('.skill-percentage').forEach(el => {
    el.addEventListener('blur', function() {
        const percentage = parseInt(this.textContent);
        if (!isNaN(percentage) && percentage >= 0 && percentage <= 100) {
            const progressBar = this.closest('.skill-item').querySelector('.skill-progress');
            progressBar.setAttribute('data-progress', percentage);
            progressBar.style.width = percentage + '%';
        }
    });
});


function toggleMenu() {
    const menu = document.getElementById('navMenu');
    if (menu) {
        menu.classList.toggle('active');
    }
}

function closeMenu() {
    const menu = document.getElementById('navMenu');
    if (menu) {
        menu.classList.remove('active');
    }
}


function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});


document.querySelectorAll('.social-icon').forEach(icon => {
    icon.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        const newUrl = prompt('নতুন লিংক দিন:', this.getAttribute('href'));
        if (newUrl && newUrl.trim()) {
            this.setAttribute('href', newUrl);
            showNotification('✅ লিংক আপডেট হয়েছে!');
        }
    });
});

// Preload images for better performance
window.addEventListener('load', () => {
    projectsData.forEach(project => {
        if (project.image) {
            const img = new Image();
            img.src = project.image;
        }
    });
});