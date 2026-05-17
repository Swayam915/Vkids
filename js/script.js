/* ============================================
   VKIDS PRE PRIMARY SCHOOL - script.js
   ============================================ */

/* ===== IMAGE SLIDER ===== */
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('sliderDots');

// Build dots
slides.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
});

function goToSlide(n) {
  slides[currentSlide].classList.remove('active');
  dotsContainer.children[currentSlide].classList.remove('active');
  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dotsContainer.children[currentSlide].classList.add('active');
}

function changeSlide(dir) {
  goToSlide(currentSlide + dir);
}

// Auto-play every 4.5 seconds
let autoSlide = setInterval(() => changeSlide(1), 4500);

// Pause on hover
const sliderEl = document.querySelector('.hero-slider');
if (sliderEl) {
  sliderEl.addEventListener('mouseenter', () => clearInterval(autoSlide));
  sliderEl.addEventListener('mouseleave', () => {
    autoSlide = setInterval(() => changeSlide(1), 4500);
  });
}


/* ===== HAMBURGER MOBILE MENU ===== */
const hamBtn   = document.getElementById('hamBtn');
const navLinks = document.getElementById('navLinks');

if (hamBtn) {
  hamBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Close menu when a nav link is clicked
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});


/* ===== LIGHTBOX ===== */
function openLightbox(src, alt) {
  const lb  = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  img.src = src;
  img.alt = alt;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(e) {
  const lb = document.getElementById('lightbox');
  // Close if clicking the backdrop or the ✕ button
  if (!e || e.target === lb || e.target.classList.contains('lightbox-close')) {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});


/* ===== SCROLL REVEAL ===== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* ===== ADMISSION ENQUIRY FORM ===== */
/* WhatsApp number to receive enquiry notifications */
const WHATSAPP_NUMBER = '917821014583'; // Change this to your WhatsApp number (with country code, no + sign)

function submitForm() {
  const parentName = document.getElementById('parentName').value.trim();
  const childName  = document.getElementById('childName').value.trim();
  const mobile     = document.getElementById('mobile').value.trim();
  const className  = document.getElementById('className').value;

  // Simple validation
  if (!parentName || !childName || !mobile || !className) {
    alert('⚠️ Please fill in all the fields before submitting.');
    return;
  }

  // Phone number basic check
  if (mobile.length < 10) {
    alert('⚠️ Please enter a valid mobile number.');
    return;
  }

  // Build WhatsApp message with form details
  const message = `📋 *New Admission Enquiry - V-Kids School*\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    `👤 *Parent/Guardian:* ${parentName}\n` +
    `👶 *Child's Name:* ${childName}\n` +
    `📱 *Mobile:* ${mobile}\n` +
    `🎓 *Program:* ${className}\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    `📅 *Date:* ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}\n` +
    `⏰ *Time:* ${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}\n\n` +
    `_Sent from V-Kids School Website_`;

  // Encode message for URL
  const encodedMsg = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;

  // Show success message
  const msg = document.getElementById('successMsg');
  msg.style.display = 'block';

  // Clear form fields
  document.getElementById('parentName').value = '';
  document.getElementById('childName').value  = '';
  document.getElementById('mobile').value     = '';
  document.getElementById('className').value  = '';

  // Open WhatsApp in new tab with the enquiry message
  window.open(whatsappURL, '_blank');

  // Hide success message after 5 seconds
  setTimeout(() => { msg.style.display = 'none'; }, 5000);
}


/* ===== SMOOTH SCROLL FOR NAV LINKS ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ===== ACTIVE NAV LINK HIGHLIGHT ON SCROLL ===== */
const sections = document.querySelectorAll('section[id], div[id="home"]');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 90;
    if (window.scrollY >= sectionTop) current = section.getAttribute('id');
  });
  navItems.forEach(link => {
    link.style.background = '';
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.background = 'rgba(255,255,255,0.2)';
    }
  });
});
