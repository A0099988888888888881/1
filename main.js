/* ==========================================================================
   Arabinda Hatua Portfolio - Interactive Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  initTypingEffect();
  initScrollAnimations();
  initStatsCounter();
  initProjectFilters();
  initProjectModal();
  initContactForm();
  initThemeToggle();
  initMobileMenu();
  initNavbarScroll();
});

/* --------------------------------------------------------------------------
   1. Interactive Particle Canvas Background
   -------------------------------------------------------------------------- */
function initParticleCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2.2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.6;
      this.speedY = (Math.random() - 0.5) * 0.6;
      this.alpha = Math.random() * 0.5 + 0.2;
      this.goldColor = Math.random() > 0.3;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.goldColor
        ? `rgba(212, 175, 55, ${this.alpha})`
        : `rgba(255, 255, 255, ${this.alpha * 0.6})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = 'rgba(212, 175, 55, 0.4)';
      ctx.fill();
    }
  }

  const particleCount = Math.min(Math.floor(window.innerWidth / 15), 70);
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          const opacity = (1 - dist / 120) * 0.15;
          ctx.strokeStyle = `rgba(212, 175, 55, ${opacity})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    drawConnections();
    requestAnimationFrame(animate);
  }

  animate();
}

/* --------------------------------------------------------------------------
   2. Typing Effect for Subtitle
   -------------------------------------------------------------------------- */
function initTypingEffect() {
  const typingElement = document.querySelector('.typing-text');
  if (!typingElement) return;

  const phrases = [
    "Senior Full-Stack Engineer",
    "Creative Tech Lead & Innovator",
    "AI & Cloud Solution Architect",
    "UI/UX Visual Sculptor"
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 90;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      typeSpeed = 1800; // Pause at full phrase
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 400;
    }

    setTimeout(type, typeSpeed);
  }

  setTimeout(type, 800);
}

/* --------------------------------------------------------------------------
   3. Scroll Animations & Progress Bars
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const observerOptions = { threshold: 0.2 };

  const skillBars = document.querySelectorAll('.skill-progress');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const targetWidth = entry.target.getAttribute('data-level') || '85%';
        entry.target.style.width = targetWidth;
      }
    });
  }, observerOptions);

  skillBars.forEach(bar => skillObserver.observe(bar));

  // Section highlight navigation link
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. Stats Counter Animation
   -------------------------------------------------------------------------- */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statNumbers.forEach(stat => {
          const target = parseInt(stat.getAttribute('data-target') || '0', 10);
          let count = 0;
          const step = Math.max(1, Math.ceil(target / 40));
          const interval = setInterval(() => {
            count += step;
            if (count >= target) {
              stat.textContent = target + (stat.getAttribute('data-suffix') || '');
              clearInterval(interval);
            } else {
              stat.textContent = count + (stat.getAttribute('data-suffix') || '');
            }
          }, 30);
        });
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) observer.observe(heroStats);
}

/* --------------------------------------------------------------------------
   5. Filterable Projects Gallery
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');

        if (filterValue === 'all' || category === filterValue) {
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
}

/* --------------------------------------------------------------------------
   6. Interactive Project Modal
   -------------------------------------------------------------------------- */
const projectsData = {
  1: {
    title: "Apex Cloud Orchestrator",
    category: "Full Stack & DevOps",
    tags: ["React", "Node.js", "Docker", "Kubernetes", "GraphQL"],
    description: "An enterprise-grade multi-cloud management dashboard enabling real-time microservices orchestration, metrics monitoring, and automated deployment pipelines with zero-downtime releases.",
    features: [
      "Real-time WebSocket telemetry metrics dashboard",
      "Automated Kubernetes cluster horizontal auto-scaling",
      "Role-based ACL access control with OAuth2 / SAML",
      "Interactive topology visualizer canvas"
    ]
  },
  2: {
    title: "Aura Neural Vision AI",
    category: "AI & Machine Learning",
    tags: ["Python", "PyTorch", "FastAPI", "Tailwind", "WebGL"],
    description: "Deep learning computer vision platform delivering high-speed object recognition, generative canvas synthesis, and automated image segmentation for creative digital studios.",
    features: [
      "Sub-50ms real-time inference API endpoints",
      "Custom fine-tuned PyTorch vision models",
      "WebGL accelerated canvas overlay viewer",
      "Batch dataset labeling and pipeline exports"
    ]
  },
  3: {
    title: "OmniPay FinTech Ecosystem",
    category: "Full Stack & Security",
    tags: ["TypeScript", "Next.js", "PostgreSQL", "Stripe API", "Redis"],
    description: "Ultra-secure global payment gateway and financial analytics portal serving multi-currency transactions, instant invoice generation, and fraud prevention filters.",
    features: [
      "End-to-end AES-256 encrypted payload handling",
      "Automated fraud anomaly detection engine",
      "Interactive revenue forecasting charts",
      "Multi-currency conversion with live FX rates"
    ]
  },
  4: {
    title: "Lumina UX Design System",
    category: "UI/UX & Design",
    tags: ["Figma", "CSS3 / Tokens", "Storybook", "Accessibility"],
    description: "A comprehensive component design system crafted for high-performance enterprise applications, featuring WCAG AA accessibility, tokenized theme switching, and smooth motion physics.",
    features: [
      "100+ accessible React/Vue UI components",
      "Tokenized color & typography design variables",
      "Integrated Storybook documentation portal",
      "Smooth micro-interaction animation suite"
    ]
  }
};

function initProjectModal() {
  const modalOverlay = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalCategory = document.getElementById('modal-category');
  const modalDescription = document.getElementById('modal-description');
  const modalFeatures = document.getElementById('modal-features');
  const modalTags = document.getElementById('modal-tags');
  const closeBtn = document.querySelector('.modal-close');

  document.querySelectorAll('.view-project-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const data = projectsData[id];
      if (!data) return;

      modalTitle.textContent = data.title;
      modalCategory.textContent = data.category;
      modalDescription.textContent = data.description;

      modalTags.innerHTML = data.tags.map(t => `<span class="project-tag">${t}</span>`).join('');
      modalFeatures.innerHTML = data.features.map(f => `<li><i class="fas fa-check-circle gold-text"></i> ${f}</li>`).join('');

      modalOverlay.classList.add('active');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
      }
    });
  }
}

/* --------------------------------------------------------------------------
   7. Contact Form Handler with Toast
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      showToast("Please complete all required fields.", "error");
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      form.reset();
      showToast(`Thank you, ${name}! Your message has been sent successfully. Arabinda will contact you shortly.`);
    }, 1200);
  });
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="${type === 'success' ? 'fas fa-check-circle gold-text' : 'fas fa-exclamation-circle'}"></i> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

/* --------------------------------------------------------------------------
   8. Theme Toggle Switcher
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.setAttribute('data-theme', newTheme);
    toggleBtn.innerHTML = newTheme === 'light' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
    showToast(`Switched to ${newTheme} luxury theme mode.`);
  });
}

/* --------------------------------------------------------------------------
   9. Mobile Menu & Navbar Scroll Effect
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const isVisible = navLinks.style.display === 'flex';
      navLinks.style.display = isVisible ? 'none' : 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '80px';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = 'rgba(10, 12, 18, 0.98)';
      navLinks.style.padding = '20px';
      navLinks.style.borderBottom = '1px solid var(--border-glass)';
    });
  }
}

function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}
