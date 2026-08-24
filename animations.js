/* Page-specific interactions:
   - Animate skill bars and circular progress
   - Project filtering
   - Certificate modal
   - Blog search
   - Stat counters
*/
function initPageAnimations() {

  // Animate skill bars on scroll
  const bars = document.querySelectorAll('.bar-fill');
  if (bars.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.width = e.target.dataset.pct + '%';
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    bars.forEach(b => io.observe(b));
  }

  // Animate circular skills
  const circles = document.querySelectorAll('.circle-skill .progress');
  if (circles.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const pct = +e.target.dataset.pct;
          const circumference = 2 * Math.PI * 54;
          e.target.style.strokeDashoffset = circumference - (circumference * pct / 100);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    circles.forEach(c => io.observe(c));
  }

  // Animate stat counters
  const counters = document.querySelectorAll('.stat .num');
  if (counters.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const target = +e.target.dataset.target;
          const suffix = e.target.dataset.suffix || '';
          let cur = 0;
          const step = Math.max(1, Math.ceil(target / 40));
          const t = setInterval(() => {
            cur += step;
            if (cur >= target) { cur = target; clearInterval(t); }
            e.target.textContent = cur + suffix;
          }, 30);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(c => io.observe(c));
  }

  // Project filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      projectCards.forEach(card => {
        const show = cat === 'all' || card.dataset.cat === cat;
        card.style.display = show ? '' : 'none';
      });
    });
  });

  // Certificate modal
  const modal = document.getElementById('certModal');
  if (modal) {
    document.querySelectorAll('.cert-card').forEach(card => {
      card.addEventListener('click', () => {
        const title = card.querySelector('h3').textContent;
        const issuer = card.querySelector('.issuer').textContent;
        const icon = card.querySelector('.cert-img i').className;
        modal.querySelector('.modal-title').textContent = title;
        modal.querySelector('.modal-issuer').textContent = issuer;
        modal.querySelector('.modal-icon').className = icon;
        modal.classList.add('active');
      });
    });
    modal.querySelector('.modal-close').addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('active'); });
  }

  // Blog search
  const blogSearch = document.getElementById('blogSearch');
  if (blogSearch) {
    blogSearch.addEventListener('input', () => {
      const q = blogSearch.value.toLowerCase();
      document.querySelectorAll('.blog-card').forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(q) ? '' : 'none';
      });
    });
  }

  // Smooth scroll for hero down-arrow
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });
}
