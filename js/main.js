/* =====================================================================
   DEEPZ MAKEOVER — MAIN SCRIPT
   Reads all content from SITE_CONFIG (js/config.js) and renders it,
   then wires up interactivity. Edit js/config.js to change content —
   you should not need to edit this file for normal content updates.
   ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  const cfg = SITE_CONFIG;

  /* ---------------------------------------------------------------
     1. INJECT CONTACT / BUSINESS DETAILS THROUGHOUT THE PAGE
  ---------------------------------------------------------------- */
  const waMessageDefault = encodeURIComponent(
    `Hi ${cfg.business.name}, I would like to know more about your beauty & bridal makeup services.`
  );
  const waLink = `https://wa.me/${cfg.contact.whatsapp}?text=${waMessageDefault}`;

  document.getElementById('whatsappFloat').href = waLink;
  document.getElementById('contactWhatsapp').href = waLink;
  document.getElementById('contactWhatsapp').textContent = cfg.contact.mobileDisplay;

  document.getElementById('contactPhone').href = `tel:+91${cfg.contact.mobile}`;
  document.getElementById('contactPhone').textContent = cfg.contact.mobileDisplay;
  document.getElementById('footerPhone').textContent = cfg.contact.mobileDisplay;
  document.getElementById('footerPhone').href = `tel:+91${cfg.contact.mobile}`;

  document.getElementById('contactEmail').href = `mailto:${cfg.contact.email}`;
  document.getElementById('contactEmail').textContent = cfg.contact.email;
  document.getElementById('footerEmail').textContent = cfg.contact.email;
  document.getElementById('footerEmail').href = `mailto:${cfg.contact.email}`;

  document.getElementById('contactAddress').href = cfg.contact.mapLinkUrl;
  document.getElementById('contactAddress').textContent = cfg.contact.address;
  document.getElementById('footerAddress').textContent = cfg.contact.address;

  document.getElementById('mapFrame').src = cfg.contact.mapEmbedUrl;

  const timingsHtml = cfg.timings.map(t => `<div>${t.day}: <strong>${t.hours}</strong></div>`).join('');
  document.getElementById('contactTimings').innerHTML = timingsHtml;

  document.getElementById('aboutTitle').textContent = cfg.business.aboutTitle;
  document.getElementById('aboutText').textContent = cfg.business.aboutText;

  document.getElementById('heroSub').textContent =
    `By ${cfg.business.name} — ${cfg.business.tagline}. Serving brides across Srirangam & Tiruchirappalli with bespoke, long-lasting bridal artistry.`;

  document.getElementById('heroPortrait').style.backgroundImage = `url('images/owner-portrait.jpg')`;

  document.getElementById('footerYear').textContent = new Date().getFullYear();

  // Social icons (contact section + footer)
  function socialIconsHtml() {
    let html = `<a href="${cfg.contact.instagramUrl}" target="_blank" rel="noopener" aria-label="Instagram"><i class="bi bi-instagram"></i></a>`;
    if (cfg.contact.facebookUrl) {
      html += `<a href="${cfg.contact.facebookUrl}" target="_blank" rel="noopener" aria-label="Facebook"><i class="bi bi-facebook"></i></a>`;
    }
    html += `<a href="${waLink}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a>`;
    return html;
  }
  document.getElementById('contactSocials').innerHTML = socialIconsHtml();
  document.getElementById('footerSocials').innerHTML = socialIconsHtml();

  // Offer strip
  if (cfg.offer && cfg.offer.active) {
    document.getElementById('offerStrip').textContent = cfg.offer.text;
  } else {
    document.getElementById('offerStrip').style.display = 'none';
  }

  /* ---------------------------------------------------------------
     2. RENDER SERVICES
  ---------------------------------------------------------------- */
  const servicesGrid = document.getElementById('servicesGrid');
  cfg.services.forEach((s, i) => {
    servicesGrid.innerHTML += `
      <div class="col-md-6 col-lg-4 reveal reveal-delay-${(i % 3) + 1}">
        <div class="service-card">
          <div class="service-icon"><i class="bi ${s.icon}"></i></div>
          <h4>${s.name}</h4>
          <p>${s.desc}</p>
          <div class="service-price">${s.price}</div>
        </div>
      </div>`;
  });

  /* ---------------------------------------------------------------
     3. RENDER BRIDAL PACKAGES
  ---------------------------------------------------------------- */
  const packagesGrid = document.getElementById('packagesGrid');
  cfg.packages.forEach((p, i) => {
    const featured = p.highlighted ? 'featured' : '';
    const ribbon = p.highlighted ? `<div class="pkg-ribbon">Most Popular</div>` : '';
    const features = p.features.map(f => `<li><i class="bi bi-check2"></i> ${f}</li>`).join('');
    packagesGrid.innerHTML += `
      <div class="col-md-6 col-lg-4 reveal reveal-delay-${i + 1}">
        <div class="pkg-card ${featured}">
          ${ribbon}
          <div class="pkg-name">${p.name}</div>
          <div class="pkg-price">${p.price}<span> onwards</span></div>
          <ul>${features}</ul>
          <a href="#booking" class="btn-luxury w-100 justify-content-center"><i class="bi bi-calendar-heart"></i> Choose Package</a>
        </div>
      </div>`;
  });

  /* ---------------------------------------------------------------
     4. RENDER GALLERY (with filtering + lightbox)
  ---------------------------------------------------------------- */
  const galleryGrid = document.getElementById('galleryGrid');
  cfg.gallery.forEach((g, i) => {
    galleryGrid.innerHTML += `
      <div class="col-6 col-md-4 col-lg-3 gallery-item-wrap" data-category="${g.category}">
        <div class="gallery-item reveal" data-lb-index="${i}">
          <img src="${g.src}" alt="${g.alt}" loading="lazy">
          <div class="gallery-overlay"><span>${g.alt}</span></div>
        </div>
      </div>`;
  });

  // Friendly "coming soon" labels for categories that currently have no photos
  const emptyStateLabels = {
    mehendi: 'Mehendi portfolio coming soon — check back shortly.',
    skincare: 'Skin Care portfolio coming soon — check back shortly.',
  };

  // Empty-state element shown when a filtered category has zero images
  const galleryEmptyState = document.createElement('div');
  galleryEmptyState.className = 'gallery-empty-state';
  galleryEmptyState.style.cssText = 'display:none;width:100%;text-align:center;padding:60px 20px;color:#948b88;font-size:1rem;';
  galleryGrid.parentNode.insertBefore(galleryEmptyState, galleryGrid.nextSibling);

  // Gallery filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      let visibleCount = 0;
      document.querySelectorAll('.gallery-item-wrap').forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = '';
          visibleCount++;
        } else {
          item.style.display = 'none';
        }
      });

      if (visibleCount === 0 && emptyStateLabels[filter]) {
        galleryEmptyState.textContent = emptyStateLabels[filter];
        galleryEmptyState.style.display = 'block';
        galleryGrid.style.display = 'none';
      } else {
        galleryEmptyState.style.display = 'none';
        galleryGrid.style.display = '';
      }
    });
  });

  /* ---------------------------------------------------------------
     5. LIGHTBOX
  ---------------------------------------------------------------- */
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lbImage');
  let currentLbIndex = 0;

  function openLightbox(index) {
    currentLbIndex = index;
    lbImage.src = cfg.gallery[index].src;
    lbImage.alt = cfg.gallery[index].alt;
    lightbox.classList.add('active');
  }
  function closeLightbox() { lightbox.classList.remove('active'); }
  function showLbOffset(offset) {
    currentLbIndex = (currentLbIndex + offset + cfg.gallery.length) % cfg.gallery.length;
    lbImage.src = cfg.gallery[currentLbIndex].src;
    lbImage.alt = cfg.gallery[currentLbIndex].alt;
  }

  document.addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (item) openLightbox(parseInt(item.dataset.lbIndex, 10));
  });
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', () => showLbOffset(-1));
  document.getElementById('lbNext').addEventListener('click', () => showLbOffset(1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLbOffset(-1);
    if (e.key === 'ArrowRight') showLbOffset(1);
  });

  /* ---------------------------------------------------------------
     6. RENDER BEFORE & AFTER — clean side-by-side premium cards
  ---------------------------------------------------------------- */
  const baGrid = document.getElementById('baGrid');
  // Grid width adapts so a single featured comparison stays centered
  // and nicely sized, while still supporting multiple cards later.
  baGrid.classList.add(cfg.transformations.length === 1 ? 'ba-grid-single' : 'ba-grid-multi');

  cfg.transformations.forEach((t, i) => {
    baGrid.innerHTML += `
      <div class="ba-col reveal reveal-delay-${i + 1}">
        <div class="ba-card">
          <div class="ba-card-images">
            <div class="ba-card-img-wrap">
              <img src="${t.before}" alt="Before — ${t.label}" loading="lazy">
              <span class="ba-tag before-tag">Before</span>
            </div>
            <div class="ba-card-img-wrap">
              <img src="${t.after}" alt="After — ${t.label}" loading="lazy">
              <span class="ba-tag after-tag">After</span>
            </div>
          </div>
          <p class="ba-caption">${t.label}</p>
        </div>
      </div>`;
  });

  /* ---------------------------------------------------------------
     7. RENDER TESTIMONIALS CAROUSEL
  ---------------------------------------------------------------- */
  const tCarousel = document.getElementById('testimonialCarousel');
  const tDots = document.getElementById('testimonialDots');
  let tIndex = 0;

  function renderTestimonial(i) {
    const t = cfg.testimonials[i];
    const stars = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);
    tCarousel.innerHTML = `
      <div class="testimonial-card">
        <div class="quote-icon"><i class="bi bi-quote"></i></div>
        <p class="t-text">"${t.text}"</p>
        <div class="stars">${stars}</div>
        <div class="t-name">${t.name}</div>
        <div class="t-role">${t.role}</div>
      </div>`;
    document.querySelectorAll('.t-dot').forEach((d, idx) => d.classList.toggle('active', idx === i));
  }

  cfg.testimonials.forEach((t, i) => {
    tDots.innerHTML += `<button class="t-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Show testimonial ${i + 1}"></button>`;
  });
  renderTestimonial(0);

  tDots.addEventListener('click', (e) => {
    const dot = e.target.closest('.t-dot');
    if (!dot) return;
    tIndex = parseInt(dot.dataset.index, 10);
    renderTestimonial(tIndex);
  });

  setInterval(() => {
    tIndex = (tIndex + 1) % cfg.testimonials.length;
    renderTestimonial(tIndex);
  }, 6000);

  /* ---------------------------------------------------------------
     8. RENDER PRICING TABLE
  ---------------------------------------------------------------- */
  const pricingTable = document.getElementById('pricingTable');
  cfg.services.forEach(s => {
    pricingTable.innerHTML += `<tr><td>${s.name}</td><td>${s.price}</td></tr>`;
  });

  /* ---------------------------------------------------------------
     9. RENDER FAQ ACCORDION
  ---------------------------------------------------------------- */
  const faqAccordion = document.getElementById('faqAccordion');
  cfg.faqs.forEach((f, i) => {
    faqAccordion.innerHTML += `
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button ${i !== 0 ? 'collapsed' : ''}" type="button" data-bs-toggle="collapse" data-bs-target="#faq${i}">
            ${f.q}
          </button>
        </h2>
        <div id="faq${i}" class="accordion-collapse collapse ${i === 0 ? 'show' : ''}" data-bs-parent="#faqAccordion">
          <div class="accordion-body">${f.a}</div>
        </div>
      </div>`;
  });

  /* ---------------------------------------------------------------
     10. POPULATE BOOKING FORM SERVICE DROPDOWN
  ---------------------------------------------------------------- */
  const bkService = document.getElementById('bkService');
  cfg.services.forEach(s => {
    bkService.innerHTML += `<option value="${s.name}">${s.name}</option>`;
  });
  bkService.innerHTML += `<option value="Bridal Package">Bridal Package (see packages above)</option>`;

  // Prevent selecting a past date
  const bkDate = document.getElementById('bkDate');
  const today = new Date().toISOString().split('T')[0];
  bkDate.setAttribute('min', today);

  /* ---------------------------------------------------------------
     11. NAVBAR SCROLL STATE + ACTIVE LINK
  ---------------------------------------------------------------- */
  const navbar = document.getElementById('mainNavbar');
  const navLinks = document.querySelectorAll('.nav-link-luxury');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    let currentSection = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) currentSection = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
    });

    document.getElementById('backToTop').classList.toggle('show', window.scrollY > 500);
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  // Close mobile menu after clicking a link
  document.querySelectorAll('.nav-link-luxury, .nav-book-btn').forEach(link => {
    link.addEventListener('click', () => {
      const menu = document.getElementById('navMenu');
      if (menu.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  /* ---------------------------------------------------------------
     12. BACK TO TOP
  ---------------------------------------------------------------- */
  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------------------------------------------------------
     13. SCROLL REVEAL ANIMATIONS
  ---------------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Observe items rendered dynamically (services, packages, etc.) too
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.in-view)').forEach(el => revealObserver.observe(el));
  }, 100);

  /* ---------------------------------------------------------------
     14. PRELOADER
  ---------------------------------------------------------------- */
  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('preloader').classList.add('hide'), 400);
  });
  // Fallback in case load event already fired
  setTimeout(() => document.getElementById('preloader').classList.add('hide'), 2500);

  /* ---------------------------------------------------------------
     15. BOOKING FORM SUBMISSION
     - Opens WhatsApp with a pre-filled message
     - Sends booking details to the salon email via PHP/PHPMailer
  ---------------------------------------------------------------- */
  const bookingForm = document.getElementById('bookingForm');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('bookingSubmitBtn');

  bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!bookingForm.checkValidity()) {
      e.stopPropagation();
      bookingForm.classList.add('was-validated');
      return;
    }

    const data = {
      name: document.getElementById('bkName').value.trim(),
      phone: document.getElementById('bkPhone').value.trim(),
      email: document.getElementById('bkEmail').value.trim(),
      service: document.getElementById('bkService').value,
      date: document.getElementById('bkDate').value,
      time: document.getElementById('bkTime').value,
      message: document.getElementById('bkMessage').value.trim(),
    };

    // Build WhatsApp pre-filled message
    const waText = encodeURIComponent(
      `New Appointment Booking Request\n\n` +
      `Name: ${data.name}\n` +
      `Phone: ${data.phone}\n` +
      `Email: ${data.email}\n` +
      `Service: ${data.service}\n` +
      `Preferred Date: ${data.date}\n` +
      `Preferred Time: ${data.time}\n` +
      `Message: ${data.message || '-'}\n\n` +
      `(Sent from the Deepz Makeover website)`
    );
    const waBookingLink = `https://wa.me/${cfg.contact.whatsapp}?text=${waText}`;

    // Open WhatsApp in a new tab
    window.open(waBookingLink, '_blank');

    // Send booking details to salon email via PHP + PHPMailer
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="bi bi-hourglass-split"></i> Sending...`;
    formStatus.className = 'form-submit-status';
    formStatus.style.display = 'none';

    fetch('php/send-booking.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
      .then(res => res.json())
      .then(result => {
        if (result.success) {
          formStatus.textContent = 'Thank you! Your booking request has been sent. We will confirm shortly via WhatsApp or call.';
          formStatus.className = 'form-submit-status success';
          bookingForm.reset();
          bookingForm.classList.remove('was-validated');
        } else {
          formStatus.textContent = result.message || 'Something went wrong while emailing your request, but your WhatsApp message was sent — we will still see it!';
          formStatus.className = 'form-submit-status error';
        }
      })
      .catch(() => {
        formStatus.textContent = 'Your WhatsApp message was sent. We could not confirm the email was delivered (backend not connected) — please call us if you don\'t hear back soon.';
        formStatus.className = 'form-submit-status error';
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<i class="bi bi-whatsapp"></i> Send Booking Request`;
      });
  });

});
