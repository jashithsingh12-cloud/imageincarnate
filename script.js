/* ==========================================================================
   IMAGE INCARNATE — SCRIPT
   Handles: dynamic split-screen (width/opacity/blend per section),
   continuous scroll-driven parallax motion, project/service/testimonial/
   client rendering, project modal, mobile nav, and the contact form.
   ========================================================================== */

/* ============ EDITABLE DATA (placeholders marked clearly) ============ */
const PROJECTS = [
  { id:1, name:'[PROJECT NAME 1]', client:'[CLIENT NAME]', location:'[CITY]', year:'[YEAR]', category:'motorsports', categoryLabel:'Motorsports', description:'[SHORT PROJECT DESCRIPTION — one to two sentences describing the project.]', image:'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80', wide:true },
  { id:2, name:'[PROJECT NAME 2]', client:'[CLIENT NAME]', location:'[CITY]', year:'[YEAR]', category:'exhibitions', categoryLabel:'Exhibition', description:'[SHORT PROJECT DESCRIPTION]', image:'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80', wide:false },
  { id:3, name:'[PROJECT NAME 3]', client:'[CLIENT NAME]', location:'[CITY]', year:'[YEAR]', category:'corporate', categoryLabel:'Corporate Event', description:'[SHORT PROJECT DESCRIPTION]', image:'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80', wide:false },
  { id:4, name:'[PROJECT NAME 4]', client:'[CLIENT NAME]', location:'[CITY]', year:'[YEAR]', category:'retail', categoryLabel:'Retail & Interiors', description:'[SHORT PROJECT DESCRIPTION]', image:'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80', wide:false },
  { id:5, name:'[PROJECT NAME 5]', client:'[CLIENT NAME]', location:'[CITY]', year:'[YEAR]', category:'motorsports', categoryLabel:'Motorsports', description:'[SHORT PROJECT DESCRIPTION]', image:'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80', wide:false },
  { id:6, name:'[PROJECT NAME 6]', client:'[CLIENT NAME]', location:'[CITY]', year:'[YEAR]', category:'exhibitions', categoryLabel:'Exhibition', description:'[SHORT PROJECT DESCRIPTION]', image:'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80', wide:false }
];

const SERVICES = [
  { name:'Motorsports', description:'Complete circuit management, pit lane structures, safety barriers, and track branding.' },
  { name:'Retail & Interiors', description:'Functional commercial interiors, flagship store buildouts, and retail environments.' },
  { name:'Visual Merchandising', description:'Large-format printing on canvas, acrylic, vinyl, and high-fidelity promotional media.' },
  { name:'Corporate Events', description:'End-to-end stage design, annual general meetings, and corporate launches.' },
  { name:'Exhibitions', description:'Custom trade stall fabrication, modular booths, and interactive display pavilions.' }
];

const STATS = [
  { num:'[XX]+', label:'Years of Experience' },
  { num:'[XXX]+', label:'Projects Delivered' },
  { num:'[XX]+', label:'Brands Served' },
  { num:'[XX]+', label:'Cities Covered' }
];

/* Testimonials and clients: placeholders only — do not fabricate. */
const TESTIMONIALS = [
  { quote:'[TESTIMONIAL QUOTE 1 — replace with a real, approved client testimonial.]', name:'[CLIENT CONTACT NAME]', role:'[DESIGNATION], [CLIENT COMPANY]' },
  { quote:'[TESTIMONIAL QUOTE 2 — replace with a real, approved client testimonial.]', name:'[CLIENT CONTACT NAME]', role:'[DESIGNATION], [CLIENT COMPANY]' },
  { quote:'[TESTIMONIAL QUOTE 3 — replace with a real, approved client testimonial.]', name:'[CLIENT CONTACT NAME]', role:'[DESIGNATION], [CLIENT COMPANY]' }
];

const CLIENTS = ['[CLIENT 1]','[CLIENT 2]','[CLIENT 3]','[CLIENT 4]','[CLIENT 5]','[CLIENT 6]','[CLIENT 7]','[CLIENT 8]'];

/* ============ DYNAMIC SPLIT-SCREEN CONFIG ============
   leftWidth / leftOpacity control the left image panel per section.
   blend controls how strongly the panel fades into the page background
   at its right edge (high on Home, low elsewhere, none on Contact). */
const SECTION_CONFIG = {
  'home':          { leftWidth: '46%', leftOpacity: 1,    blend: 0.55 },
  'projects':      { leftWidth: '30%', leftOpacity: 1,    blend: 0.15 },
  'services':      { leftWidth: '48%', leftOpacity: 1,    blend: 0.12 },
  'social-proof':  { leftWidth: '36%', leftOpacity: 1,    blend: 0.15 },
  'clients':       { leftWidth: '36%', leftOpacity: 1,    blend: 0.15 },
  'founder':       { leftWidth: '50%', leftOpacity: 1,    blend: 0.1  },
  'contact':       { leftWidth: '0%',  leftOpacity: 0,    blend: 0    }
};

/* ============ RENDER FUNCTIONS ============ */
function renderProjects(filter) {
  filter = filter || 'all';
  const grid = document.getElementById('projectsGrid');
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === filter);
  grid.innerHTML = list.map(p => `
    <div class="project-tile${p.wide ? ' wide' : ''}" data-cat="${p.category}" onclick="openModal(${p.id})">
      <div class="project-tile-inner">
        <img src="${p.image}" alt="${p.name}" class="project-tile-img" loading="lazy">
        <div class="project-tile-overlay">
          <span class="project-tile-cat">${p.categoryLabel}</span>
          <h3 class="project-tile-name">${p.name}</h3>
          <p class="project-tile-meta">${p.client} · ${p.location} · ${p.year}</p>
        </div>
      </div>
    </div>
  `).join('');
}

function renderServices() {
  document.getElementById('servicesGrid').innerHTML = SERVICES.map(s => `
    <div class="inner-card">
      <h4>${s.name}</h4>
      <p>${s.description}</p>
      <button class="service-cta" onclick="preselectService('${s.name}')">Enquire About This Service</button>
    </div>
  `).join('');
}

function renderStats() {
  document.getElementById('statsStrip').innerHTML = STATS.map(s => `
    <div class="stat-box">
      <div class="num">${s.num}</div>
      <div class="label">${s.label}</div>
    </div>
  `).join('');
}

function renderTestimonials() {
  document.getElementById('testimonialsGrid').innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-mark">&ldquo;</div>
      <p class="testimonial-text">${t.quote}</p>
      <div class="testimonial-author">
        <div class="testimonial-avatar">PHOTO</div>
        <div>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderClients() {
  document.getElementById('clientsGrid').innerHTML = CLIENTS.map(c => `
    <div class="client-logo-box"><span>${c}</span></div>
  `).join('');
}

/* Filter chips */
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('filter-chip')) {
    document.querySelectorAll('.filter-chip').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    renderProjects(e.target.dataset.filter);
  }
});

/* ============ PROJECT MODAL ============ */
function openModal(id) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;
  document.getElementById('modalImg').src = p.image;
  document.getElementById('modalImg').alt = p.name;
  document.getElementById('modalCategory').textContent = p.categoryLabel;
  document.getElementById('modalTitle').textContent = p.name;
  document.getElementById('modalClient').textContent = p.client;
  document.getElementById('modalMeta').innerHTML = `
    <div class="modal-meta-item"><strong>Client</strong>${p.client}</div>
    <div class="modal-meta-item"><strong>Location</strong>${p.location}</div>
    <div class="modal-meta-item"><strong>Year</strong>${p.year}</div>
  `;
  document.getElementById('modalDescription').textContent = p.description;
  document.getElementById('projectModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('projectModal').classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('projectModal').addEventListener('click', e => {
  if (e.target === document.getElementById('projectModal')) closeModal();
});
document.getElementById('modalEnquireBtn').addEventListener('click', () => {
  closeModal();
  setTimeout(() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }), 100);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ============ SERVICE PRESELECT ============ */
function preselectService(name) {
  const sel = document.getElementById('fservice');
  for (let i = 0; i < sel.options.length; i++) {
    if (sel.options[i].value === name) { sel.selectedIndex = i; break; }
  }
  setTimeout(() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }), 50);
}

/* ============ MOBILE MENU ============ */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
function closeMobile() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
}

/* ============ INDICATOR DOTS: click to scroll ============ */
document.querySelectorAll('.tab-dot').forEach(dot => {
  dot.addEventListener('click', () => {
    const target = document.getElementById(dot.dataset.goto);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

/* ============================================================
   DYNAMIC SPLIT-SCREEN + CONTINUOUS PARALLAX MOTION
   Runs on scroll (rAF-throttled): determines the active section,
   smoothly resizes/fades the left panel to match it, cross-fades
   the matching background frame, and applies a subtle continuous
   parallax drift to each section's heading block.
   ============================================================ */
const splitLayout   = document.getElementById('splitLayout');
const leftPanel      = document.getElementById('leftPanel');
const blendOverlay   = document.getElementById('blendOverlay');
const frames         = document.querySelectorAll('.image-frame');
const dots           = document.querySelectorAll('.tab-dot');
const captions       = document.querySelectorAll('.left-caption span');
const sectionEls     = document.querySelectorAll('.content-section[id]');
const parallaxEls    = document.querySelectorAll('.parallax');

let ticking = false;
let currentActive = 'home';

function isMobile() {
  return window.innerWidth <= 900;
}

function applySectionConfig(sectionId) {
  const cfg = SECTION_CONFIG[sectionId];
  if (!cfg || isMobile()) return;
  splitLayout.style.setProperty('--left-width', cfg.leftWidth);
  splitLayout.style.setProperty('--left-opacity', cfg.leftOpacity);
  splitLayout.style.setProperty('--blend-opacity', cfg.blend);
}

function updateOnScroll() {
  const viewportCenter = window.scrollY + window.innerHeight / 3;
  let activeId = 'home';

  sectionEls.forEach(section => {
    const top = section.offsetTop;
    if (viewportCenter >= top) activeId = section.id;
  });

  if (activeId !== currentActive) {
    currentActive = activeId;

    frames.forEach(frame => frame.classList.toggle('active', frame.dataset.frame === activeId));
    dots.forEach(dot => dot.classList.toggle('active', dot.dataset.goto === activeId));
    captions.forEach(cap => cap.classList.toggle('active', cap.classList.contains('cap-' + activeId)));
    applySectionConfig(activeId);
  }

  /* Continuous parallax drift for each section's inner content */
  parallaxEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    const clamped = Math.max(0, Math.min(1, progress));
    const drift = (0.5 - clamped) * 26; /* px of vertical drift */
    el.style.transform = `translateY(${drift}px)`;
  });

  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(updateOnScroll);
    ticking = true;
  }
}, { passive: true });

window.addEventListener('resize', () => {
  if (!isMobile()) applySectionConfig(currentActive);
});

/* ============ CONTACT FORM SUBMISSION ============ */
const contactForm = document.getElementById('contactForm');
const successMsg   = document.getElementById('successMsg');
const errorMsg     = document.getElementById('errorMsg');
const submitBtn    = document.getElementById('submitBtn');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name    = document.getElementById('fname').value.trim();
  const email   = document.getElementById('femail').value.trim();
  const reqs    = document.getElementById('frequirements').value.trim();
  const service = document.getElementById('fservice').value;

  if (!name || !email || !reqs || !service) {
    errorMsg.textContent = 'Please fill in all required fields.';
    errorMsg.style.display = 'block';
    successMsg.style.display = 'none';
    return;
  }

  document.getElementById('replyToField').value = email;

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';
  successMsg.style.display = 'none';
  errorMsg.style.display = 'none';

  try {
    const res = await fetch(contactForm.action, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { 'Accept': 'application/json' }
    });

    if (res.ok) {
      successMsg.style.display = 'block';
      contactForm.reset();
      submitBtn.style.display = 'none';
    } else {
      throw new Error('Submission failed');
    }
  } catch (err) {
    errorMsg.textContent = 'Something went wrong. Please email us directly at jashith.singh@gmail.com.';
    errorMsg.style.display = 'block';
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
  }
});

/* ============ INIT ============ */
renderProjects();
renderServices();
renderStats();
renderTestimonials();
renderClients();
applySectionConfig('home');
updateOnScroll();