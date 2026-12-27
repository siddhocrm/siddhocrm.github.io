document.addEventListener('DOMContentLoaded', () => {

  // =============================================
  // Mobile Nav Toggle
  // =============================================
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  const closeMenu = () => {
    if (!navMenu) return;
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
    const icon = mobileToggle && mobileToggle.querySelector('i');
    if (icon) icon.className = 'fa-solid fa-bars';
  };

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (isOpen) {
        icon.className = 'fa-solid fa-xmark';
        document.body.style.overflow = 'hidden';
      } else {
        icon.className = 'fa-solid fa-bars';
        document.body.style.overflow = '';
      }
    });

    // Close on nav link click
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Close on outside click / tap
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('active') &&
        !navMenu.contains(e.target) &&
        !mobileToggle.contains(e.target)) {
        closeMenu();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }


  // =============================================
  // FAQ Accordion
  // =============================================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });


  // =============================================
  // ROI Calculator (50% Savings vs Market)
  // =============================================
  const softwareSlider = document.getElementById('software-count');
  const moduleDisplay = document.getElementById('module-display');
  const accountingToggle = document.getElementById('accounting-toggle');
  const toggleStatus = document.getElementById('toggle-status');
  const accFeeLine = document.getElementById('acc-fee-line');
  const setupFeeDisplay = document.getElementById('setup-fee-display');
  const marketCostDisplay = document.getElementById('market-cost-display');
  const siddhoCostDisplay = document.getElementById('siddho-cost-display');
  const savingsDisplay = document.getElementById('savings-display');

  const updateCalculator = () => {
    if (!softwareSlider || !accountingToggle) return;

    const counters = parseInt(softwareSlider.value, 10);
    moduleDisplay.textContent = counters;

    const includeShopInABox = accountingToggle.checked;
    accFeeLine.style.display = includeShopInABox ? 'flex' : 'none';
    if (setupFeeDisplay) {
      setupFeeDisplay.textContent = includeShopInABox ? '₹999' : '₹499';
    }

    if (toggleStatus) {
      if (includeShopInABox) {
        toggleStatus.textContent = 'ENABLED (₹599/mo)';
        toggleStatus.className = 'toggle-status-badge badge-on';
      } else {
        toggleStatus.textContent = 'STARTER ONLY (₹999/yr)';
        toggleStatus.className = 'toggle-status-badge badge-off';
      }
    }

    const extraCounters = Math.max(0, counters - 1);
    let marketYearly = 4500 + (extraCounters * 4000);
    if (includeShopInABox) marketYearly += 13500; // Local accountant (~₹1,125/mo avg)

    let siddhoYearly = includeShopInABox
      ? (999 + (599 * 12) + (extraCounters * 2999))
      : (499 + 999 + (extraCounters * 2999));

    const savingsYearly = Math.max(0, marketYearly - siddhoYearly);
    const formatINR = (val) => '₹' + val.toLocaleString('en-IN') + ' / yr';

    marketCostDisplay.textContent = formatINR(marketYearly);
    siddhoCostDisplay.textContent = formatINR(siddhoYearly);
    savingsDisplay.textContent = formatINR(savingsYearly);
  };

  if (softwareSlider && accountingToggle) {
    softwareSlider.addEventListener('input', updateCalculator);
    accountingToggle.addEventListener('change', updateCalculator);
    updateCalculator();
  }

  // =============================================
  // Project Estimator
  // =============================================
  const estimateServiceSelect = document.getElementById('estimate-service');
  const estimateFeatureOptions = document.getElementById('estimate-feature-options');
  const estimateTotal = document.getElementById('estimate-total');
  const estimateRecurring = document.getElementById('estimate-recurring');
  const estimateSummary = document.getElementById('estimate-summary');
  const estimateRequestButton = document.getElementById('estimator-request-quote');
  const projectEstimateInput = document.getElementById('project-estimate');

  const projectServices = {
    billing: {
      name: 'Billing software',
      contactValue: 'Billing',
      setup: 499,
      monthly: 29,
      features: [
        { name: 'Custom business reports', price: 3000 },
        { name: 'Additional branch setup', price: 7500 }
      ]
    },
    accounting: {
      name: 'Accounting & GST',
      contactValue: 'Accounting',
      setup: 499,
      monthly: 828,
      note: 'Monthly total includes the ₹29 software plan and ₹799 accounting service.',
      features: [
        { name: 'Historical ledger review', price: 5000 },
        { name: 'Additional business entity setup', price: 7500 }
      ]
    },
    ecommerce: {
      name: 'E-commerce store',
      contactValue: 'Ecommerce',
      setup: 14999,
      features: [
        { name: 'Payment gateway integration', price: 5000 },
        { name: 'Courier or delivery integration', price: 4000 },
        { name: 'Coupons and loyalty features', price: 3000 }
      ]
    },
    'web-app': {
      name: 'Full-stack web app',
      contactValue: 'Full-stack web app',
      setup: 29999,
      features: [
        { name: 'User accounts and role permissions', price: 4000 },
        { name: 'Admin dashboard', price: 5000 },
        { name: 'Payment integration', price: 5000 },
        { name: 'External API integration', price: 4000 },
        { name: 'Custom reports and analytics', price: 3000 }
      ]
    },
    backend: {
      name: 'Backend & API development',
      contactValue: 'Backend/API development',
      setup: 14999,
      features: [
        { name: 'Authentication and role permissions', price: 4000 },
        { name: 'Third-party API integrations', price: 5000 },
        { name: 'Audit trail and event logging', price: 4000 }
      ]
    },
    'mobile-app': {
      name: 'Android mobile app',
      contactValue: 'Mobile app development',
      setup: 24999,
      features: [
        { name: 'Backend/API integration', price: 6000 },
        { name: 'Push notifications', price: 4000 },
        { name: 'Payment integration', price: 5000 }
      ]
    },
    'custom-software': {
      name: 'Custom business software',
      contactValue: 'Custom business software',
      setup: 19999,
      features: [
        { name: 'User roles and permissions', price: 4000 },
        { name: 'Custom reports', price: 3000 },
        { name: 'Multi-branch workflows', price: 7500 },
        { name: 'Third-party integrations', price: 5000 }
      ]
    }
  };

  const formatINR = (amount) => `₹${amount.toLocaleString('en-IN')}`;
  let currentEstimate = '';
  let lastEstimateService = '';

  const updateProjectEstimate = () => {
    if (!estimateServiceSelect || !estimateFeatureOptions) return;
    const service = projectServices[estimateServiceSelect.value];
    if (!service) return;

    const selectedFeatureNames = estimateServiceSelect.value === lastEstimateService
      ? new Set(Array.from(
        estimateFeatureOptions.querySelectorAll('input:checked')
      ).map((feature) => feature.value))
      : new Set();
    estimateFeatureOptions.replaceChildren();
    service.features.forEach((feature) => {
      const label = document.createElement('label');
      label.className = 'estimate-feature-option';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.name = 'estimate-feature';
      checkbox.value = feature.name;
      checkbox.dataset.price = String(feature.price);
      checkbox.checked = selectedFeatureNames.has(feature.name);
      checkbox.addEventListener('change', updateProjectEstimate);

      const description = document.createElement('span');
      description.append(document.createTextNode(feature.name));
      const priceNote = document.createElement('small');
      priceNote.textContent = `Indicative add-on: ${formatINR(feature.price)} one-time`;
      description.append(priceNote);
      label.append(checkbox, description);
      estimateFeatureOptions.append(label);
    });
    lastEstimateService = estimateServiceSelect.value;

    const selectedFeatures = Array.from(
      estimateFeatureOptions.querySelectorAll('input:checked')
    );
    const extraCost = selectedFeatures.reduce(
      (total, feature) => total + Number(feature.dataset.price),
      0
    );
    const estimate = service.setup + extraCost;
    const featureNames = selectedFeatures.map((feature) => feature.value);
    const estimateText = service.monthly
      ? `${formatINR(estimate)} setup`
      : `${formatINR(estimate)}+ one-time estimate`;

    estimateTotal.textContent = estimateText;
    estimateRecurring.textContent = service.monthly
      ? `${formatINR(service.monthly)} / month`
      : 'One-time development estimate';
    estimateSummary.textContent = service.note ||
      (featureNames.length
        ? `Includes: ${featureNames.join(', ')}.`
        : 'Starting estimate; select optional features to adjust the estimate.');
    currentEstimate = `${service.name}: ${estimateText}` +
      (service.monthly ? ` + ${formatINR(service.monthly)}/month` : '') +
      (featureNames.length ? `; features: ${featureNames.join(', ')}` : '');
  };

  if (estimateServiceSelect && estimateFeatureOptions) {
    const requestedService = new URLSearchParams(window.location.search).get('service');
    if (requestedService && projectServices[requestedService]) {
      estimateServiceSelect.value = requestedService;
    }
    estimateServiceSelect.addEventListener('change', updateProjectEstimate);
    updateProjectEstimate();
  }

  if (estimateRequestButton && estimateServiceSelect && projectEstimateInput) {
    estimateRequestButton.addEventListener('click', () => {
      const service = projectServices[estimateServiceSelect.value];
      const serviceCheckbox = Array.from(
        document.querySelectorAll('input[name="service"]')
      ).find((checkbox) => checkbox.value === service.contactValue);
      if (serviceCheckbox) serviceCheckbox.checked = true;
      projectEstimateInput.value = currentEstimate;
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
  }


  // =============================================
  // Lead Form → Google Sheets
  // =============================================

  const SHEETS_URL = 'https://script.google.com/macros/s/AKfycbznVdLH0a06BGHe31J_1efdOD1bYshMEHhhnW3sebdbIqlAQEZOvFK6LfrK7LHjrhEhlg/exec';

  const leadForm = document.getElementById('lead-form');
  const formStatus = document.getElementById('form-status');
  const appointmentDateInput = document.getElementById('appointment-date');
  const appointmentTimeInput = document.getElementById('appointment-time');
  if (appointmentDateInput) {
    appointmentDateInput.min = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(new Date());
  }

  // Helper: show styled status message
  function showStatus(type, html) {
    if (!formStatus) return;
    formStatus.innerHTML = html;
    formStatus.style.display = 'block';
    formStatus.style.color = type === 'error' ? '#f87171' : '#10b981';
    formStatus.style.background = type === 'error'
      ? 'rgba(248,113,113,0.08)'
      : 'rgba(16,185,129,0.08)';
    formStatus.style.border = type === 'error'
      ? '1px solid rgba(248,113,113,0.3)'
      : '1px solid rgba(16,185,129,0.3)';
    formStatus.style.padding = '12px 16px';
    formStatus.style.borderRadius = '10px';
    formStatus.style.marginTop = '16px';
    formStatus.style.fontSize = '0.95rem';
  }

  function sendToGoogleSheets(payload) {
    if (!SHEETS_URL) return;
    
    const urlParams = new URLSearchParams(payload);

    fetch(SHEETS_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: urlParams.toString()
    }).catch(error => console.error('Error sending to Sheets:', error));
  }

  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Collect values
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const business = document.getElementById('business').value.trim();

      const contactPlanEl = document.getElementById('contact-plan');
      const selectedServices = contactPlanEl
        ? [contactPlanEl.value]
        : Array.from(document.querySelectorAll('input[name="service"]:checked')).map(cb => cb.value);
      const appointmentDate = appointmentDateInput ? appointmentDateInput.value : '';
      const appointmentTime = appointmentTimeInput ? appointmentTimeInput.value : '';
      const estimateDetails = projectEstimateInput ? projectEstimateInput.value.trim() : '';

      // ---- Validation ----
      if (!name) {
        showStatus('error', '\u26a0\ufe0f Please enter your name before submitting.');
        document.getElementById('name').focus();
        return;
      }
      const cleanPhone = phone.replace(/\s+/g, '');
      if (!cleanPhone || !/^\d{10}$/.test(cleanPhone)) {
        showStatus('error', '\u26a0\ufe0f Please enter a valid 10-digit mobile number.');
        document.getElementById('phone').focus();
        return;
      }
      if (Boolean(appointmentDate) !== Boolean(appointmentTime)) {
        showStatus('error', 'Please select both a preferred date and time, or leave both blank.');
        (appointmentDate ? appointmentTimeInput : appointmentDateInput).focus();
        return;
      }

      // ---- Build payload and send ----
      const now = new Date();
      const dateStr = now.toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric'
      });
      const timeStr = now.toLocaleTimeString('en-IN', {
        hour: '2-digit', minute: '2-digit', hour12: true
      });
      
      const appointmentDetails = appointmentDate
        ? `Preferred consultation: ${appointmentDate}, ${appointmentTime} IST (pending confirmation)`
        : '';
      const serviceDetails = [
        selectedServices.length > 0 ? selectedServices.join(', ') : 'Not specified',
        estimateDetails,
        appointmentDetails
      ].filter(Boolean).join(' | ');

      const payload = {
        timestamp: dateStr + ' ' + timeStr,
        name: name,
        phone: cleanPhone,
        business: business || 'Not specified',
        services: serviceDetails
      };

      sendToGoogleSheets(payload);

      // ---- Show success confirmation ----
      showStatus('success',
        '<i class="fa-solid fa-circle-check"></i>&nbsp; Thank you, <strong>' +
        name + '</strong>! ' + (appointmentDate
          ? 'Your preferred consultation time has been requested, not confirmed. Our team will contact you to confirm.'
          : 'Your request has been received. Our team will call you back shortly.') + ' \uD83D\uDCCA'
      );

      // Reset form after brief delay
      setTimeout(() => {
        leadForm.reset();
        setTimeout(() => {
          if (formStatus) {
            formStatus.innerHTML = '';
            formStatus.style.display = 'none';
          }
        }, 5000);
      }, 1500);
    });
  }


  // =============================================
  // Lead-Capture Modal & Pre-filled WhatsApp Links
  // =============================================
  const leadModal = document.getElementById('lead-modal');
  const leadModalClose = document.getElementById('lead-modal-close');
  const modalPlanSelect = document.getElementById('modal-plan');
  const modalWaBtn = document.getElementById('modal-wa-btn');
  const modalLeadForm = document.getElementById('modal-lead-form');
  const modalFormStatus = document.getElementById('modal-form-status');

  const updateModalWhatsAppLink = (planName) => {
    if (!modalWaBtn) return;
    const chosen = planName || (modalPlanSelect ? modalPlanSelect.value : 'Shop-in-a-Box');
    const msg = encodeURIComponent(`Hi Siddho team, I want to claim the 50% off ${chosen}`);
    modalWaBtn.href = `https://wa.me/919933345387?text=${msg}`;
  };

  const openLeadModal = (planName) => {
    if (!leadModal) return;
    if (modalPlanSelect && planName) {
      const hasOption = Array.from(modalPlanSelect.options).some(opt => opt.value === planName);
      if (hasOption) modalPlanSelect.value = planName;
    }
    updateModalWhatsAppLink(planName);
    leadModal.hidden = false;
    document.body.style.overflow = 'hidden';
    const nameInput = document.getElementById('modal-name');
    if (nameInput) setTimeout(() => nameInput.focus(), 50);
  };

  const closeLeadModal = () => {
    if (!leadModal) return;
    leadModal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.open-lead-modal').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openLeadModal(trigger.dataset.plan || 'Complete Shop-in-a-Box');
    });
  });

  if (modalPlanSelect) {
    modalPlanSelect.addEventListener('change', () => updateModalWhatsAppLink(modalPlanSelect.value));
  }

  if (leadModalClose) {
    leadModalClose.addEventListener('click', closeLeadModal);
  }

  if (leadModal) {
    leadModal.addEventListener('click', (e) => {
      if (e.target === leadModal) closeLeadModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !leadModal.hidden) closeLeadModal();
    });
  }

  if (modalLeadForm) {
    modalLeadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('modal-name').value.trim();
      const phone = document.getElementById('modal-phone').value.trim().replace(/\s+/g, '');
      const business = document.getElementById('modal-business').value.trim();
      const plan = modalPlanSelect ? modalPlanSelect.value : 'Shop-in-a-Box';

      const setModalStatus = (type, html) => {
        if (!modalFormStatus) return;
        modalFormStatus.innerHTML = html;
        modalFormStatus.style.display = 'block';
        modalFormStatus.style.color = type === 'error' ? '#f87171' : '#10b981';
        modalFormStatus.style.background = type === 'error' ? 'rgba(248,113,113,0.08)' : 'rgba(16,185,129,0.08)';
        modalFormStatus.style.border = type === 'error' ? '1px solid rgba(248,113,113,0.3)' : '1px solid rgba(16,185,129,0.3)';
        modalFormStatus.style.padding = '12px 14px';
        modalFormStatus.style.borderRadius = '10px';
        modalFormStatus.style.marginTop = '14px';
        modalFormStatus.style.fontSize = '0.9rem';
      };

      if (!name) {
        setModalStatus('error', '⚠️ Please enter your name.');
        return;
      }
      if (!/^\d{10}$/.test(phone)) {
        setModalStatus('error', '⚠️ Please enter a valid 10-digit mobile number.');
        return;
      }

      const now = new Date();
      sendToGoogleSheets({
        timestamp: now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' +
          now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
        name,
        phone,
        business: business || 'Not specified',
        services: `Modal Lead: ${plan}`
      });

      setModalStatus('success', `<i class="fa-solid fa-circle-check"></i> Thank you, <strong>${name}</strong>! Our team will call you during Mon–Sat (10 AM – 6:30 PM) to set up your <strong>${plan}</strong>.`);
      setTimeout(() => {
        modalLeadForm.reset();
      }, 1200);
    });
  }


  // =============================================
  // Navbar scroll shadow
  // =============================================
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.8)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });


  // =============================================
  // Dark / Light Theme Toggle
  // =============================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const body = document.body;
  const themeLogos = document.querySelectorAll('[data-light-logo][data-dark-logo]');

  const applyTheme = (theme) => {
    const isLight = theme === 'light';
    body.classList.toggle('light-theme', isLight);
    body.classList.toggle('dark-theme', !isLight);
    themeLogos.forEach((logo) => {
      logo.src = isLight ? logo.dataset.lightLogo : logo.dataset.darkLogo;
    });
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-pressed', String(!isLight));
      themeToggleBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
      themeToggleBtn.title = isLight ? 'Switch to dark mode' : 'Switch to light mode';
    }
  };

  const savedTheme = localStorage.getItem('siddho-theme');
  applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const nextTheme = body.classList.contains('light-theme') ? 'dark' : 'light';
      applyTheme(nextTheme);
      localStorage.setItem('siddho-theme', nextTheme);
    });
  }


  // =============================================
  // Scroll To Top Button
  // =============================================
  const scrollToTopBtn = document.getElementById('scroll-to-top');

  if (scrollToTopBtn) {
    // Show / hide based on scroll position
    window.addEventListener('scroll', () => {
      if (window.scrollY > 350) {
        scrollToTopBtn.classList.add('visible');
      } else {
        scrollToTopBtn.classList.remove('visible');
      }
    }, { passive: true });

    // Smooth scroll to top on click
    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  // =============================================
  // Particle / Star Background (Hero Canvas)
  // =============================================
  const heroCanvas = document.getElementById('hero-canvas');
  if (heroCanvas) {
    const ctx2d = heroCanvas.getContext('2d');
    const STAR_COUNT = 110;
    let stars = [];

    const resizeCanvas = () => {
      const section = heroCanvas.parentElement;
      heroCanvas.width = section.offsetWidth;
      heroCanvas.height = section.offsetHeight;
    };

    class Star {
      constructor(initial) {
        this.reset(initial);
      }
      reset(initial = false) {
        this.x = Math.random() * heroCanvas.width;
        this.y = initial ? Math.random() * heroCanvas.height : (Math.random() > 0.5 ? 0 : heroCanvas.height);
        this.r = Math.random() * 1.4 + 0.2;
        this.vx = (Math.random() - 0.5) * 0.25;
        this.vy = (Math.random() - 0.5) * 0.25;
        this.baseAlpha = Math.random() * 0.5 + 0.1;
        this.alpha = this.baseAlpha;
        this.twinkle = (Math.random() * 0.006 + 0.002) * (Math.random() > 0.5 ? 1 : -1);
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha += this.twinkle;
        if (this.alpha > this.baseAlpha + 0.3 || this.alpha < 0.04) this.twinkle *= -1;
        const pad = 5;
        if (this.x < -pad || this.x > heroCanvas.width + pad ||
          this.y < -pad || this.y > heroCanvas.height + pad) {
          this.reset(false);
        }
      }
      draw() {
        const isLight = document.body.classList.contains('light-theme');
        const rgba = isLight
          ? `rgba(29,78,216,${(this.alpha * 0.55).toFixed(3)})`
          : `rgba(255,255,255,${this.alpha.toFixed(3)})`;
        ctx2d.beginPath();
        ctx2d.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx2d.fillStyle = rgba;
        ctx2d.fill();
      }
    }

    resizeCanvas();
    window.addEventListener('resize', () => {
      resizeCanvas();
      stars = Array.from({ length: STAR_COUNT }, () => new Star(true));
    });

    stars = Array.from({ length: STAR_COUNT }, () => new Star(true));

    const animateStars = () => {
      ctx2d.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
      stars.forEach(s => { s.update(); s.draw(); });
      requestAnimationFrame(animateStars);
    };
    animateStars();
  }


  // =============================================
  // Typewriter Effect (Hero)
  // =============================================
  const typewriterEl = document.getElementById('typewriter-text');
  const businessTypes = [
    'Retail & Kirana Shops',
    'Hardware & Wholesalers',
    'Pharmacies & Clinics',
    'Coaching Centers & Services',
    'Restaurants & Sweet Shops',
  ];

  if (typewriterEl) {
    let twIdx = 0;
    let twChar = 0;
    let twDelete = false;
    let twPaused = false;
    let twTimer = null;

    const tick = () => {
      if (twPaused) return;
      const word = businessTypes[twIdx];
      if (!twDelete) {
        twChar++;
        typewriterEl.textContent = word.slice(0, twChar);
        if (twChar === word.length) {
          twPaused = true;
          setTimeout(() => { twPaused = false; twDelete = true; tick(); }, 2200);
          return;
        }
        twTimer = setTimeout(tick, 65);
      } else {
        twChar--;
        typewriterEl.textContent = word.slice(0, twChar);
        if (twChar === 0) {
          twDelete = false;
          twIdx = (twIdx + 1) % businessTypes.length;
        }
        twTimer = setTimeout(tick, 38);
      }
    };

    setTimeout(tick, 900);
  }


  // =============================================
  // Animated Number Counters
  // =============================================
  const counterItems = document.querySelectorAll('.stat-counter-item');

  const runCounter = (item) => {
    const valEl = item.querySelector('.counter-val');
    const suffixEl = item.querySelector('.counter-suffix');
    const target = parseInt(item.dataset.target, 10);
    const isRating = target === 48; // special case: show 4.8★
    const duration = 1800;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = Math.min(now - startTime, duration);
      const progress = elapsed / duration;
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      if (isRating) {
        // Display as  4.9 ★  (target 49 → 4.9)
        valEl.textContent = (current / 10).toFixed(1);
        if (suffixEl) suffixEl.textContent = ' ★';
      } else {
        valEl.textContent = current;
      }

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        valEl.textContent = isRating ? '4.8' : target;
        if (suffixEl && isRating) suffixEl.textContent = ' ★';
      }
    };
    requestAnimationFrame(step);
  };

  if (counterItems.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    counterItems.forEach(item => counterObserver.observe(item));
  }

});
