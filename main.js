/* =====================================================
   main.js — shared layout (navbar, footer, whatsapp,
   chatbot mount), AOS init, typed init, helpers.
   Edit personal info in the CONFIG object below.
   ===================================================== */

const CONFIG = {
  name: "Your Name",
  shortName: "Portfolio",
  role: "fronted Developer",
  whatsapp: "923433244739",      // <-- replace with your number (no + or spaces)
  email: "uqbakhan2006@gmail.com",
  location: "Pakistan",
  social: {
    github: "https://github.com/Uqbakhan307",
    linkedin: "www.linkedin.com/in/uqba-khan-77589532b",
    twitter: "https://twitter.com/",
    instagram: "https://www.instagram.com/code_book90/",
  },
};

// ===== Navbar =====
function buildNavbar(activePage) {
  const pages = [
    ["index.html", "Home"],
    ["about.html", "About"],
    ["skills.html", "Skills"],
    ["projects.html", "Projects"],
    ["services.html", "Services"],
    ["certifications.html", "Certifications"],
    ["blog.html", "Blog"],
    ["contact.html", "Contact"],
  ];
  return `
    <nav class="navbar">
      <div class="nav-container">
        <a href="index.html" class="nav-logo">${CONFIG.shortName}<span>.</span></a>
        <ul class="nav-menu" id="navMenu">
          ${pages.map(([href, label]) => `
            <li><a href="${href}" class="${href === activePage ? 'active' : ''}">${label}</a></li>
          `).join('')}
        </ul>
        <button class="hamburger" id="hamburger" aria-label="Toggle menu">
          <i class="fa-solid fa-bars"></i>
        </button>
      </div>
    </nav>
  `;
}

// ===== Footer =====
function buildFooter() {
  return `
    <footer class="footer">
      <div class="footer-grid">
        <div>
          <h4>${CONFIG.shortName}.</h4>
          <p style="color: var(--text-soft); font-size: 0.9rem; max-width: 320px;">
            Crafting modern, elegant web experiences. Available for freelance projects worldwide.
          </p>
          <div class="social-row">
            <a href="${CONFIG.social.github}" target="_blank" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
            <a href="${CONFIG.social.linkedin}" target="_blank" aria-label="LinkedIn"><i class="fa-brands fa-linkedin"></i></a>
            <a href="${CONFIG.social.twitter}" target="_blank" aria-label="Twitter"><i class="fa-brands fa-x-twitter"></i></a>
            <a href="${CONFIG.social.instagram}" target="_blank" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
          </div>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="about.html">About</a></li>
            <li><a href="projects.html">Projects</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="blog.html">Blog</a></li>
          </ul>
        </div>
        <div>
          <h4>Get In Touch</h4>
          <ul>
            <li><a href="mailto:${CONFIG.email}"><i class="fa-solid fa-envelope"></i> ${CONFIG.email}</a></li>
            <li><a href="https://wa.me/${CONFIG.whatsapp}" target="_blank"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a></li>
            <li><a href="contact.html"><i class="fa-solid fa-location-dot"></i> ${CONFIG.location}</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        © ${new Date().getFullYear()} ${CONFIG.name}. All rights reserved.
      </div>
    </footer>
  `;
}

// ===== WhatsApp Floating Button =====
function buildWhatsApp() {
  return `
    <a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" class="whatsapp-float" aria-label="Chat on WhatsApp">
      <i class="fa-brands fa-whatsapp"></i>
      <span class="tooltip">Chat with me on WhatsApp</span>
    </a>
  `;
}

// ===== Chatbot mount =====
function buildChatbot() {
  return `
    <button class="chatbot-toggle" id="chatbotToggle" aria-label="Open chat">
      <i class="fa-solid fa-comment-dots"></i>
    </button>
    <div class="chatbot-window glass" id="chatbotWindow" role="dialog" aria-label="Chat assistant">
      <div class="chatbot-header">
        <div class="avatar"><i class="fa-solid fa-robot"></i></div>
        <div class="info">
          <h4>AI Assistant</h4>
          <span>Online</span>
        </div>
        <button class="chatbot-close" id="chatbotClose" aria-label="Close chat">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
      <div class="chat-messages" id="chatMessages"></div>
      <div class="quick-replies" id="quickReplies"></div>
      <div class="chat-input-row">
        <input type="text" id="chatInput" placeholder="Type a message..." autocomplete="off" />
        <button id="chatSend" aria-label="Send">
          <i class="fa-solid fa-paper-plane"></i>
        </button>
      </div>
    </div>
  `;
}

// ===== Scroll progress + back to top =====
function buildScrollHelpers() {
  return `
    <div class="scroll-progress" id="scrollProgress"></div>
    <button class="back-top" id="backTop" aria-label="Back to top">
      <i class="fa-solid fa-arrow-up"></i>
    </button>
  `;
}

// ===== Mount on DOM ready =====
document.addEventListener('DOMContentLoaded', () => {
  const activePage = window.location.pathname.split('/').pop() || 'index.html';

  document.getElementById('navbar-mount')?.insertAdjacentHTML('beforeend', buildNavbar(activePage));
  document.getElementById('footer-mount')?.insertAdjacentHTML('beforeend', buildFooter());

  document.body.insertAdjacentHTML('beforeend', buildScrollHelpers());
  document.body.insertAdjacentHTML('beforeend', buildWhatsApp());
  document.body.insertAdjacentHTML('beforeend', buildChatbot());

  // Hamburger
  document.getElementById('hamburger')?.addEventListener('click', () => {
    document.getElementById('navMenu').classList.toggle('active');
  });

  // Close menu on link click (mobile)
  document.querySelectorAll('.nav-menu a').forEach(a => {
    a.addEventListener('click', () => document.getElementById('navMenu')?.classList.remove('active'));
  });

  // Scroll progress + back-to-top
  const progress = document.getElementById('scrollProgress');
  const backTop = document.getElementById('backTop');
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    if (progress) progress.style.width = pct + '%';
    if (backTop) backTop.style.display = h.scrollTop > 600 ? 'flex' : 'none';
  });
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // AOS
  if (window.AOS) AOS.init({ duration: 800, once: true, offset: 60 });

  // Typed (only if element exists)
  if (window.Typed && document.getElementById('typed')) {
    new Typed('#typed', {
      strings: ['Web Developer', 'Frontend Developer', 'Computer Science Student', 'UI Enthusiast'],
      typeSpeed: 60,
      backSpeed: 35,
      backDelay: 1500,
      loop: true,
    });
  }

  // Init chatbot + contact handlers (defined in their own files if loaded)
  if (typeof initChatbot === 'function') initChatbot(CONFIG);
  if (typeof initContact === 'function') initContact();
  if (typeof initPageAnimations === 'function') initPageAnimations();
});

// Expose for other scripts
window.PORTFOLIO_CONFIG = CONFIG;
