// ========================================
// OneWay Shipping - Enhanced Animations
// ========================================

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Start intro sequence first
  initIntro();

  // Initialize all features after intro
  setTimeout(() => {
    initNavigation();
    initParticleCanvas();
    initHeroAnimations();
    initCalculator();
    initTracking();
    initPricing();
    initTestimonials();
    initScrollEffects();
    initModals();
    initEnhancedAnimations();
  }, 4500); // Wait for intro animation
});

// ========================================
// Intro Animation Sequence
// ========================================
function initIntro() {
  // Create intro overlay
  const intro = document.createElement('div');
  intro.id = 'intro';
  intro.innerHTML = `
    <div class="lg">
      <svg width="160" height="160" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="40" y="40" width="80" height="80" rx="20" fill="none" stroke="#1e90ff" stroke-width="3"/>
        <circle cx="80" cy="80" r="30" fill="#1e90ff" opacity="0.2"/>
        <path d="M80 50v60M50 80h60" stroke="#6cc4ff" stroke-width="3" stroke-linecap="round"/>
      </svg>
    </div>
    <p>وان واي للشحن الدولي</p>
    <div class="bar"><i></i></div>
  `;

  // Add styles
  const style = document.createElement('style');
  style.textContent = `
    #intro{position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at 50% 50%,#0b2a63,#030712);display:flex;flex-direction:column;align-items:center;justify-content:center;animation:out .8s 3.4s forwards}
    #intro .lg{animation:pop 1.6s cubic-bezier(.2,1.4,.4,1) both;filter:drop-shadow(0 0 40px #1e90ffaa)}
    #intro p{margin-top:18px;letter-spacing:6px;color:#6cc4ff;animation:fade 1s 1.4s both;font-weight:600;font-family:inherit}
    #intro .bar{width:200px;height:3px;background:#1b2f5e;margin-top:22px;border-radius:9px;overflow:hidden}
    #intro .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#1e90ff,#6cc4ff);animation:ld 2.8s .3s forwards}
    @keyframes pop{from{transform:scale(.2) rotate(-25deg);opacity:0;filter:blur(14px)}to{transform:none;opacity:1}}
    @keyframes fade{from{opacity:0;transform:translateY(14px)}}
    @keyframes ld{to{width:100%}}
    @keyframes out{to{opacity:0;visibility:hidden}}
    @keyframes glowPulse{50%{filter:drop-shadow(0 0 60px #1e90ff)}}
    #intro .lg{animation:pop 1.6s cubic-bezier(.2,1.4,.4,1) both, glowPulse 2s 1.6s infinite}
  `;

  document.head.appendChild(style);
  document.body.appendChild(intro);

  // Remove after animation
  setTimeout(() => intro.remove(), 4300);
}

// ========================================
// Navigation
// ========================================
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  // Scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }, { passive: true });

  // Mobile menu toggle
  navToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');
  });

  // Close mobile menu on link click
  navLinks?.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      navToggle.classList.remove('active');
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });
}

// ========================================
// Particle Canvas Background with Waves
// ========================================
function initParticleCanvas() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId = null;
  let mouseX = 0;
  let mouseY = 0;
  let waveOffset = 0;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.5 ? '#1e90ff' : '#6cc4ff';
    }

    update() {
      const dx = mouseX - this.x;
      const dy = mouseY - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 150) {
        const force = (150 - dist) / 150;
        this.x -= dx * force * 0.02;
        this.y -= dy * force * 0.02;
      }

      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function drawWaves() {
    waveOffset += 0.5;

    // Bottom waves
    const waveY = canvas.height - 60;
    const waveHeight = 50;

    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(0, waveY);

      for (let x = 0; x <= canvas.width; x += 5) {
        const y = waveY + Math.sin((x + waveOffset * (i + 1)) * 0.01) * waveHeight * 0.3;
        ctx.lineTo(x, y);
      }

      ctx.lineTo(canvas.width, canvas.height);
      ctx.lineTo(0, canvas.height);
      ctx.closePath();

      const gradient = ctx.createLinearGradient(0, waveY, 0, canvas.height);
      gradient.addColorStop(0, `rgba(30, 144, 255, ${0.1 - i * 0.02})`);
      gradient.addColorStop(1, `rgba(10, 22, 48, ${0.1 - i * 0.02})`);

      ctx.fillStyle = gradient;
      ctx.fill();
    }
  }

  function initParticles() {
    const count = Math.min(150, Math.floor((canvas.width * canvas.height) / 15000));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = particles[i].color;
          ctx.globalAlpha = (1 - dist / 120) * 0.1;
          ctx.lineWidth = 0.5;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    drawWaves();

    animationId = requestAnimationFrame(animate);
  }

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  window.addEventListener('resize', () => {
    resize();
    initParticles();
  });

  resize();
  initParticles();
  animate();

  window.addEventListener('beforeunload', () => {
    if (animationId) cancelAnimationFrame(animationId);
  });
}

// ========================================
// Hero Animations with Word-by-Word Reveal
// ========================================
function initHeroAnimations() {
  // Animate stat counters
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => observer.observe(el));

  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const duration = 2000;
    const start = performance.now();
    const isDecimal = target % 1 !== 0;

    function update(currentTime) {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
      }
    }

    requestAnimationFrame(update);
  }

  // Scroll indicator
  const scrollIndicator = document.getElementById('scrollIndicator');
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
      scrollIndicator.style.opacity = '0';
      scrollIndicator.style.pointerEvents = 'none';
    } else {
      scrollIndicator.style.opacity = '1';
      scrollIndicator.style.pointerEvents = 'auto';
    }
  }, { passive: true });

  // Word-by-word animation for hero title
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    const words = heroTitle.querySelectorAll('.title-line');
    words.forEach((line, i) => {
      line.style.opacity = '0';
      line.style.transform = 'translateY(40px) rotateX(-70deg)';
      line.style.transition = 'all 0.9s cubic-bezier(0.2, 1.2, 0.4, 1)';
      setTimeout(() => {
        line.style.opacity = '1';
        line.style.transform = 'none';
      }, 800 + i * 200);
    });
  }
}

// ========================================
// Shipping Calculator
// ========================================
function initCalculator() {
  const fromCountry = document.getElementById('fromCountry');
  const toCountry = document.getElementById('toCountry');
  const weight = document.getElementById('weight');
  const value = document.getElementById('value');
  const serviceTabs = document.querySelectorAll('.service-tab');
  const swapBtn = document.getElementById('swapBtn');
  const calcSubmit = document.getElementById('calcSubmit');
  const calcResult = document.getElementById('calcResult');
  const priceAmount = document.getElementById('priceAmount');
  const deliveryTime = document.getElementById('deliveryTime');
  const bookNow = document.getElementById('bookNow');
  const successModal = document.getElementById('successModal');
  const modalClose = document.getElementById('modalClose');
  const modalBook = document.getElementById('modalBook');
  const heroCta = document.getElementById('heroCta');

  let selectedService = 'express';

  serviceTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      serviceTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      selectedService = tab.dataset.service;
    });
  });

  swapBtn?.addEventListener('click', () => {
    const fromVal = fromCountry.value;
    const toVal = toCountry.value;
    fromCountry.value = toVal;
    toCountry.value = fromVal;
    swapBtn.style.transform = 'rotate(180deg)';
    setTimeout(() => swapBtn.style.transform = '', 300);
  });

  function calculatePrice() {
    const w = parseFloat(weight.value) || 1;
    const v = parseFloat(value.value) || 100;
    const from = fromCountry.value;
    const to = toCountry.value;

    const baseRates = {
      'SA-US': 15, 'SA-CN': 12, 'SA-DE': 10, 'SA-GB': 11,
      'AE-US': 14, 'AE-CN': 11, 'AE-DE': 9, 'AE-GB': 10,
      'EG-US': 18, 'EG-CN': 14, 'EG-DE': 12, 'EG-GB': 13,
      'KW-US': 16, 'KW-CN': 13, 'KW-DE': 11, 'KW-GB': 12,
    };

    const routeKey = `${from}-${to}`;
    const baseRate = baseRates[routeKey] || 20;

    const serviceMultiplier = {
      express: 1.5,
      standard: 1.0,
      economy: 0.7
    }[selectedService];

    let price = baseRate * serviceMultiplier;
    if (w > 0.5) {
      price += (w - 0.5) * baseRate * 0.6 * serviceMultiplier;
    }

    const insurance = Math.max(v * 0.02, 2);
    price += insurance;

    const dimInputs = document.querySelectorAll('.dim-input');
    const dims = Array.from(dimInputs).map(i => parseFloat(i.value) || 0);
    const volWeight = (dims[0] * dims[1] * dims[2]) / 5000;
    if (volWeight > w) {
      price = price * (volWeight / w);
    }

    const times = {
      express: '1-3 أيام',
      standard: '3-5 أيام',
      economy: '7-14 يوم'
    };

    return { price: Math.round(price * 100) / 100, time: times[selectedService] };
  }

  function setLoading(loading) {
    const btnText = calcSubmit.querySelector('.btn-text');
    const btnLoading = calcSubmit.querySelector('.btn-loading');
    if (loading) {
      btnText.style.display = 'none';
      btnLoading.style.display = 'inline-flex';
      calcSubmit.disabled = true;
    } else {
      btnText.style.display = 'inline';
      btnLoading.style.display = 'none';
      calcSubmit.disabled = false;
    }
  }

  function handleCalculate() {
    setLoading(true);

    setTimeout(() => {
      const { price, time } = calculatePrice();
      priceAmount.textContent = price.toFixed(2);
      deliveryTime.textContent = time;
      calcResult.style.display = 'block';
      calcResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      setLoading(false);

      setTimeout(() => showModal(), 500);
    }, 1200);
  }

  calcSubmit?.addEventListener('click', handleCalculate);
  heroCta?.addEventListener('click', handleCalculate);

  function showModal() {
    successModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function hideModal() {
    successModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalClose?.addEventListener('click', hideModal);
  modalBook?.addEventListener('click', () => {
    hideModal();
    alert('سيتم تحويلك لصفحة الحجز...');
  });

  successModal?.querySelector('.modal-backdrop').addEventListener('click', hideModal);

  [fromCountry, toCountry, weight, value].forEach(input => {
    input?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleCalculate();
    });
  });
}

// ========================================
// Tracking System
// ========================================
function initTracking() {
  const trackingInput = document.getElementById('trackingInput');
  const trackBtn = document.getElementById('trackBtn');
  const exampleBtns = document.querySelectorAll('.example-btn');
  const shipmentInfo = document.getElementById('shipmentInfo');
  const shipmentStatus = document.getElementById('shipmentStatus');
  const statusText = document.querySelector('.status-text');
  const statusIndicator = document.querySelector('.status-indicator');
  const shipmentProgress = document.getElementById('shipmentProgress');
  const progressFill = document.getElementById('progressFill');
  const shipmentDetails = document.getElementById('shipmentDetails');
  const currentLocation = document.getElementById('currentLocation');
  const eta = document.getElementById('eta');
  const carrier = document.getElementById('carrier');
  const trackingTimeline = document.getElementById('trackingTimeline');
  const timeline = document.getElementById('timeline');

  const trackingData = {
    'OW123456789': {
      status: 'في الطريق',
      statusClass: 'active',
      progress: 65,
      location: 'دبي، الإمارات - مركز التوزيع',
      eta: '2024-12-15، 14:00',
      carrier: 'DHL Express',
      timeline: [
        { time: '2024-12-10 09:30', title: 'تم الاستلام', location: 'الرياض، السعودية - مستودع المرسل', completed: true },
        { time: '2024-12-10 14:00', title: 'تم الفرز', location: 'الرياض، السعودية - مركز الفرز الرئيسي', completed: true },
        { time: '2024-12-11 02:00', title: 'غادر البلد الأصلي', location: 'مطار الملك خالد الدولي، الرياض', completed: true },
        { time: '2024-12-11 08:00', title: 'وصل إلى مركز الترانزيت', location: 'دبي، الإمارات - مركز DHL', completed: true },
        { time: '2024-12-12 10:00', title: 'قيد المعالجة الجمركية', location: 'دبي، الإمارات - الجمارك', completed: true, active: true },
        { time: '2024-12-13', title: 'إطلاق من الجمارك', location: 'دبي، الإمارات', completed: false },
        { time: '2024-12-14', title: 'التوصيل النهائي', location: 'نيويورك، الولايات المتحدة', completed: false },
        { time: '2024-12-15', title: 'تم التسليم', location: 'نيويورك، الولايات المتحدة - العنوان النهائي', completed: false }
      ]
    },
    'OW987654321': {
      status: 'تم التسليم',
      statusClass: 'completed',
      progress: 100,
      location: 'لندن، المملكة المتحدة - تم التسليم',
      eta: 'تم التسليم في 2024-12-08، 16:30',
      carrier: 'UPS',
      timeline: [
        { time: '2024-12-01 10:00', title: 'تم الاستلام', location: 'جدة، السعودية', completed: true },
        { time: '2024-12-02 08:00', title: 'غادر البلد الأصلي', location: 'مطار الملك عبدالعزيز، جدة', completed: true },
        { time: '2024-12-04 12:00', title: 'وصل مركز التوزيع', location: 'دبي، الإمارات', completed: true },
        { time: '2024-12-05 15:00', title: 'وصل المملكة المتحدة', location: 'لندن، هيثرو', completed: true },
        { time: '2024-12-07 09:00', title: 'قيد التوصيل', location: 'لندن، المملكة المتحدة', completed: true },
        { time: '2024-12-08 16:30', title: 'تم التسليم', location: 'لندن، المملكة المتحدة - تم الاستلام بواسطة: جون س.', completed: true, active: true }
      ]
    },
    'OW555666777': {
      status: 'في الانتظار',
      statusClass: '',
      progress: 15,
      location: 'القاهرة، مصر - مستودع المرسل',
      eta: '2024-12-20، 10:00',
      carrier: 'Aramex',
      timeline: [
        { time: '2024-12-12 14:00', title: 'تم إنشاء الشحنة', location: 'القاهرة، مصر', completed: true, active: true },
        { time: '2024-12-13', title: 'سيتم الاستلام', location: 'القاهرة، مصر - مستودع المرسل', completed: false },
        { time: '2024-12-14', title: 'المغادرة', location: 'مطار القاهرة الدولي', completed: false },
        { time: '2024-12-16', title: 'الوصول', location: 'إسطنبول، تركيا - ترانزيت', completed: false },
        { time: '2024-12-18', title: 'المعالجة الجمركية', location: 'فرانكفورت، ألمانيا', completed: false },
        { time: '2024-12-20', title: 'التسليم المتوقع', location: 'برلين، ألمانيا', completed: false }
      ]
    }
  };

  function trackShipment(trackNumber) {
    const data = trackingData[trackNumber];
    if (!data) {
      alert('رقم تتبع غير صحيح. جرب أحد الأرقام المقترحة.');
      return;
    }

    trackingInput.value = trackNumber;

    statusText.textContent = data.status;
    statusIndicator.className = 'status-indicator ' + data.statusClass;

    shipmentProgress.style.display = 'block';
    shipmentDetails.style.display = 'block';
    progressFill.style.width = data.progress + '%';

    currentLocation.textContent = data.location;
    eta.textContent = data.eta;
    carrier.textContent = data.carrier;

    timeline.innerHTML = '';
    data.timeline.forEach((item, index) => {
      const li = document.createElement('div');
      li.className = 'timeline-item' + (item.completed ? ' completed' : '') + (item.active ? ' active' : '');
      li.innerHTML = `
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <div class="timeline-time">${item.time}</div>
          <div class="timeline-title">${item.title}</div>
          <div class="timeline-location">${item.location}</div>
        </div>
      `;
      timeline.appendChild(li);
    });

    trackingTimeline.style.display = 'block';
  }

  trackBtn?.addEventListener('click', () => {
    const value = trackingInput.value.trim().toUpperCase();
    if (value) trackShipment(value);
  });

  trackingInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const value = trackingInput.value.trim().toUpperCase();
      if (value) trackShipment(value);
    }
  });

  exampleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      trackShipment(btn.dataset.track);
    });
  });

  setTimeout(() => trackShipment('OW123456789'), 1000);
}

// ========================================
// Pricing Toggle
// ========================================
function initPricing() {
  const billingToggle = document.getElementById('billingToggle');
  const priceAmounts = document.querySelectorAll('.price-amount.monthly');

  billingToggle?.addEventListener('change', () => {
    const isYearly = billingToggle.checked;
    priceAmounts.forEach(el => {
      const price = isYearly ? el.dataset.yearly : el.dataset.monthly;
      el.textContent = price;
    });
    document.querySelector('.price-period').textContent = isYearly ? '/السنة' : '/الشهر';
  });
}

// ========================================
// Testimonials Slider
// ========================================
function initTestimonials() {
  const track = document.getElementById('testimonialsTrack');
  const cards = track?.querySelectorAll('.testimonial-card');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  const dotsContainer = document.getElementById('sliderDots');

  if (!track || !cards.length) return;

  let currentIndex = 0;
  const cardCount = cards.length;

  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.slider-dot');

  function updateSlider() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
  }

  function goToSlide(index) {
    currentIndex = (index + cardCount) % cardCount;
    updateSlider();
  }

  prevBtn?.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextBtn?.addEventListener('click', () => goToSlide(currentIndex + 1));

  let autoSlide = setInterval(() => goToSlide(currentIndex + 1), 5000);

  track.addEventListener('mouseenter', () => clearInterval(autoSlide));
  track.addEventListener('mouseleave', () => {
    autoSlide = setInterval(() => goToSlide(currentIndex + 1), 5000);
  });

  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => touchStartX = e.touches[0].clientX, { passive: true });
  track.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      goToSlide(currentIndex + (diff > 0 ? 1 : -1));
    }
  }, { passive: true });
}

// ========================================
// Scroll Effects
// ========================================
function initScrollEffects() {
  const revealElements = document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card, .glass-card');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    revealObserver.observe(el);
  });

  const heroVisual = document.querySelector('.hero-visual');
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    if (heroVisual && scrolled < window.innerHeight) {
      heroVisual.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
  }, { passive: true });
}

// ========================================
// Modals
// ========================================
function initModals() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal.active').forEach(modal => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      });
    }
  });
}

// ========================================
// Enhanced Animations
// ========================================
function initEnhancedAnimations() {
  // Ship sailing animation
  createSailingShip();

  // Flying airplane element
  createFlyingAirplane();

  // Moving transport truck
  createMovingTruck();

  // 3D rotating orbs enhancement
  init3DRotatingOrbs();

  // Magnetic button effect
  initMagneticButtons();

  // Glowing card border effect
  initGlowingCards();

  // Smooth page load animations
  initPageLoad();

  // Scroll progress bar
  createScrollProgress();

  // Initialize slow motion mode
  initSlowMotionMode();
}

// Sailing Ship
function createSailingShip() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const ship = document.createElement('div');
  ship.className = 'sailing-ship';
  ship.innerHTML = '⛵';
  ship.style.cssText = `
    position: absolute;
    bottom: 70px;
    font-size: 44px;
    animation: sail 22s linear infinite;
    right: -80px;
    z-index: 1;
  `;

  const style = document.createElement('style');
  style.textContent = `
    @keyframes sail {
      to { right: 110%; }
    }
  `;

  document.head.appendChild(style);
  hero.appendChild(ship);
}

// Magnetic Buttons
function initMagneticButtons() {
  const buttons = document.querySelectorAll('.btn-primary');

  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// Glowing Cards
function initGlowingCards() {
  const cards = document.querySelectorAll('.feature-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const angleX = (x - centerX) / 20;
      const angleY = (y - centerY) / 20;

      card.style.transform = `perspective(1000px) rotateX(${angleY}deg) rotateY(${angleX}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// Page Load
function initPageLoad() {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.8s ease';

  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
}

// Scroll Progress
function createScrollProgress() {
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    right: 0;
    height: 3px;
    width: 0;
    background: linear-gradient(90deg, #1e90ff, #6cc4ff, #fff);
    z-index: 99999;
    box-shadow: 0 0 12px #1e90ff;
    transition: width 0.1s;
  `;

  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const winHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const scrolled = window.pageYOffset;
    const percent = scrolled / (docHeight - winHeight);

    progressBar.style.width = `${percent * 100}%`;
  }, { passive: true });
}

// ========================================
// Utility Functions
// ========================================
function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

function throttle(fn, limit) {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

function preloadImages() {
  // No external images to preload
}

// 3D Rotating Orbs
function init3DRotatingOrbs() {
  const orbs = document.querySelectorAll('.orb');

  orbs.forEach((orb, index) => {
    let rotationX = 0;
    let rotationY = 0;
    let lastMoveX = 0;
    let lastMoveY = 0;

    document.addEventListener('mousemove', (e) => {
      const moveX = e.clientX - lastMoveX;
      const moveY = e.clientY - lastMoveY;
      lastMoveX = e.clientX;
      lastMoveY = e.clientY;

      rotationX = rotationX + moveY * 0.05;
      rotationY = rotationY + moveX * 0.05;

      orb.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
    });
  });
}

// Flying Airplane
function createFlyingAirplane() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const airplane = document.createElement('div');
  airplane.className = 'flying-airplane';
  airplane.innerHTML = '✈️';
  airplane.style.cssText = `
    position: absolute;
    font-size: 32px;
    pointer-events: none;
    z-index: 100;
    animation: flyAirplane 18s linear infinite;
  `;

  const style = document.createElement('style');
  style.textContent = `
    @keyframes flyAirplane {
      0% { top: 100px; right: -100px; transform: rotate(0deg); }
      25% { top: 50px; right: 50%; transform: rotate(20deg); }
      50% { top: 30px; right: 150%; transform: rotate(45deg); }
      75% { top: 80px; right: 200%; transform: rotate(20deg); }
      100% { top: 120px; right: 300%; transform: rotate(0deg); }
    }
  `;

  document.head.appendChild(style);
  hero.appendChild(airplane);
}

// Moving Transport Truck
function createMovingTruck() {
  const featuresSection = document.querySelector('.features');
  if (!featuresSection) return;

  const truck = document.createElement('div');
  truck.className = 'moving-truck';
  truck.innerHTML = '🚚';
  truck.style.cssText = `
    position: absolute;
    bottom: 20px;
    left: -200px;
    font-size: 28px;
    z-index: 5;
    animation: truckRoute 20s linear infinite;
  `;

  const style = document.createElement('style');
  style.textContent = `
    @keyframes truckRoute {
      0% { left: -200px; bottom: 20px; transform: rotate(0deg); }
      20% { left: 50%; bottom: 20px; transform: rotate(0deg); }
      40% { left: 50%; bottom: 60px; transform: rotate(5deg); }
      60% { left: 50%; bottom: 60px; transform: rotate(-5deg); }
      80% { left: 50%; bottom: 20px; transform: rotate(0deg); }
      100% { left: 110%; bottom: 20px; transform: rotate(0deg); }
    }
  `;

  document.head.appendChild(style);
  featuresSection.appendChild(truck);
}

// Ship sailing animation
function createSailingShip() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const ship = document.createElement('div');
  ship.className = 'sailing-ship';
  ship.innerHTML = '⛵';
  ship.style.cssText = `
    position: absolute;
    bottom: 70px;
    font-size: 44px;
    animation: sail 22s linear infinite;
    right: -80px;
    z-index: 1;
  `;

  const style = document.createElement('style');
  style.textContent = `
    @keyframes sail {
      to { right: 110%; }
    }
  `;

  document.head.appendChild(style);
  hero.appendChild(ship);
}

// Slow Motion Mode
function initSlowMotionMode() {
  let slowMode = false;
  let originalSpeed = 1;
  let scrollPositions = [];
  let timeoutIds = [];

  // Create slow mode indicator
  const indicator = document.createElement('div');
  indicator.className = 'slow-mode-indicator' ;
  indicator.id = 'slowModeIndicator';
  indicator.textContent = 'slow motion';
  document.body.appendChild(indicator);

  // Create speed controller
  const controller = document.createElement('div');
  controller.className = 'speed-controller';
  controller.innerHTML = `
    <button class="speed-btn" id="speedBtn" aria-label="تقليل السرعة">−</button>
    <span class="speed-value" id="speedValue">1x</span>
    <button class="speed-btn" id="speedReset" aria-label="إعادة الضبط السرعة">↻</button>
  `;
  document.body.appendChild(controller);

  const speedBtn = document.getElementById('speedBtn');
  const speedReset = document.getElementById('speedReset');
  const speedValue = document.getElementById('speedValue');

  function setSpeed(multiplier) {
    slowMode = multiplier < 1;
    originalSpeed = multiplier;
    speedValue.textContent = `${multiplier}x`;
    indicator.classList.toggle('active', slowMode);
    document.body.style.userSelect = slowMode ? 'none' : '';

    // Save and override scroll positions
    if (slowMode) {
      scrollPositions = [window.pageYOffset];
      timeoutIds.forEach(id => clearTimeout(id));
      timeoutIds = [];

      // Override scroll
      const originalScroll = window.scrollTo;
      window.scrollTo = (...args) => {
        if (slowMode) {
          // Slow down scroll by 75%
          originalScroll(...args.map((arg, i) => i % 2 === 0 ? arg * 0.25 : arg));
        } else {
          window.scrollTo = originalScroll;
        }
      };
    } else {
      window.scrollTo = originalScrollTo;
      indicator.classList.remove('active');
    }
  }

  function originalScrollTo(x, y) {
    window.scrollTo(x, y);
  }

  speedBtn.addEventListener('click', () => {
    const current = parseFloat(speedValue.textContent);
    setSpeed(current === 1 ? 0.5 : 1);
  });

  speedReset.addEventListener('click', () => {
    setSpeed(1);
  });

  // Initialize at half speed
  setSpeed(0.5);
}