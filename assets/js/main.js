/*=============== MOBILE NAV MENU ===============*/
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

if (navToggle) {
  navToggle.addEventListener('click', () => navMenu.classList.add('show-menu'));
}
if (navClose) {
  navClose.addEventListener('click', () => navMenu.classList.remove('show-menu'));
}
document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => navMenu && navMenu.classList.remove('show-menu'));
});

/*=============== HEADER SCROLL BLUR ===============*/
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (!header) return;
  header.classList.toggle('scroll-header', window.scrollY >= 40);
});

/*=============== CUSTOM CURSOR ===============*/
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

if (cursorDot && cursorOutline && window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('mousemove', e => {
    cursorDot.style.left = `${e.clientX}px`;
    cursorDot.style.top = `${e.clientY}px`;
    cursorOutline.animate(
      { left: `${e.clientX}px`, top: `${e.clientY}px` },
      { duration: 240, fill: 'forwards' }
    );
  });

  document.addEventListener('mouseover', e => {
    const interactive = e.target.closest('a, button, .project-card, .gallery__item');
    document.body.classList.toggle('cursor-hover', Boolean(interactive));
  });
}

/*=============== SCROLL REVEAL ===============*/
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.01 }
);
document.querySelectorAll('.reveal').forEach(el => {
  if (el.id === 'projects-grid' || el.closest('#projects')) {
    el.classList.add('visible');
  } else {
    observer.observe(el);
  }
});

/*=============== RENDER PROJECTS GRID (index.html) ===============*/
const projectsGrid = document.getElementById('projects-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderProjects(filter = 'all') {
  if (!projectsGrid || typeof PROJECTS === 'undefined') return;
  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  projectsGrid.innerHTML = filtered
    .map(
      project => `
      <a href="project.html?id=${encodeURIComponent(project.id)}" class="project-card">
        <div class="project-card__media">
          <img src="${project.cover}" alt="${project.title}" loading="lazy" />
          <span class="project-card__tag">${project.categoryLabel}</span>
        </div>
        <div class="project-card__body">
          <h3 class="project-card__title">${project.title}</h3>
          <p class="project-card__desc">${project.shortDesc}</p>
          <div class="project-card__tools">
            ${project.tools.map(t => `<span class="tool-pill">${t}</span>`).join('')}
          </div>
          <div class="project-card__footer">
            <span>View Project & Gallery</span>
            <span>↗</span>
          </div>
        </div>
      </a>
    `
    )
    .join('');
}

if (projectsGrid) {
  renderProjects('all');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active-filter'));
      btn.classList.add('active-filter');
      renderProjects(btn.dataset.filter);
    });
  });
}

/*=============== RENDER PROJECT DETAIL PAGE (project.html) ===============*/
const detailRoot = document.getElementById('project-detail-root');
if (detailRoot && typeof PROJECTS !== 'undefined') {
  const params = new URLSearchParams(window.location.search);
  const projectId = params.get('id');
  const currentIndex = PROJECTS.findIndex(p => p.id === projectId);
  const project = PROJECTS[currentIndex >= 0 ? currentIndex : 0];
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  document.title = `${project.title} | Shivamani — 3D Artist`;

  detailRoot.innerHTML = `
    <a href="index.html#projects" class="back-link">← Back to All Projects</a>
    <span class="section__subtitle">${project.categoryLabel}</span>
    <h1 class="home__title" style="font-size: clamp(2rem, 4.5vw, 3.4rem); margin-bottom: 1rem;">
      ${project.title}
    </h1>
    <p style="max-width: 780px; color: var(--text-color-light); margin-bottom: 2rem;">
      ${project.fullDesc}
    </p>

    <div class="detail-banner">
      <img src="${project.cover}" alt="${project.title}" />
    </div>

    <div class="detail-meta-grid">
      <div class="meta-box">
        <span>Client / Context</span>
        <strong>${project.client}</strong>
      </div>
      <div class="meta-box">
        <span>Role</span>
        <strong>${project.role}</strong>
      </div>
      <div class="meta-box">
        <span>Year</span>
        <strong>${project.year}</strong>
      </div>
      <div class="meta-box">
        <span>Deliverables</span>
        <strong>${project.deliverables}</strong>
      </div>
    </div>

    <div class="glass-card" style="margin-top: 1.5rem;">
      <h3 style="margin-bottom: 0.9rem;">Software & Pipeline</h3>
      <div class="skills__tags">
        ${project.tools.map(t => `<span class="skill-tag">${t}</span>`).join('')}
      </div>
    </div>

    <section style="margin-top: 3.5rem;">
      <h2 class="section__title" style="font-size: 1.65rem;">Project <span class="gradient-text">Gallery</span></h2>
      <p style="color: var(--text-color-light); font-size: 0.9rem; margin-top: 0.35rem;">
        Click any image to open full-screen HD viewer.
      </p>
      <div class="gallery__grid">
        ${project.gallery
          .map(
            (img, idx) => `
          <div class="gallery__item" data-index="${idx}">
            <img src="${img.src}" alt="${img.caption}" loading="lazy" />
            <div class="gallery__caption">${img.caption}</div>
          </div>
        `
          )
          .join('')}
      </div>
    </section>

    <div class="project-nav">
      <a href="project.html?id=${encodeURIComponent(prevProject.id)}" class="btn btn--ghost">← ${prevProject.title.split('—')[0].trim()}</a>
      <a href="project.html?id=${encodeURIComponent(nextProject.id)}" class="btn btn--primary">${nextProject.title.split('—')[0].trim()} →</a>
    </div>
  `;

  // Lightbox logic
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  let activeImg = 0;

  function showImage(index) {
    activeImg = (index + project.gallery.length) % project.gallery.length;
    lightboxImg.src = project.gallery[activeImg].src;
    lightboxCaption.textContent = project.gallery[activeImg].caption;
    lightbox.classList.add('open');
  }

  detailRoot.querySelectorAll('.gallery__item').forEach(item => {
    item.addEventListener('click', () => showImage(Number(item.dataset.index)));
  });

  if (closeBtn) closeBtn.addEventListener('click', () => lightbox.classList.remove('open'));
  if (prevBtn) prevBtn.addEventListener('click', () => showImage(activeImg - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showImage(activeImg + 1));
  if (lightbox) {
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox) lightbox.classList.remove('open');
    });
  }
  window.addEventListener('keydown', e => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') lightbox.classList.remove('open');
    if (e.key === 'ArrowLeft') showImage(activeImg - 1);
    if (e.key === 'ArrowRight') showImage(activeImg + 1);
  });
}

/*=============== CONTACT FORM (MAILTO HANDOFF) ===============*/
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    const subject = encodeURIComponent(`3D Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:mokkashivamani@gmail.com?subject=${subject}&body=${body}`;
  });
}
