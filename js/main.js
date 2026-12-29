/* ==========================================================================
   Samyak Ayurveda — Interactive Animation Engine & Consultation System
   ========================================================================== */

(function () {
  'use strict';

  const CONSULT_EMAIL = 'samyakayurvedhospital@gmail.com';
  const POPUP_STORAGE_KEY = 'samyak_consult_popup_seen';
  const LOADER_STORAGE_KEY = 'samyak_intro_loader_seen';
  const POPUP_DELAY_MS = 10000; // Exact 10-second popup delay

  /* ---------- Full SEO Blog Articles Data ---------- */
  const BLOG_ARTICLES = {
    'digestive-agni': {
      category: 'Digestive & Gut Health',
      readTime: '6 min read',
      date: 'December 2026',
      title: 'Understanding Agni: The Ayurvedic Root of Gut Health, Immunity & Clarity',
      image: 'https://images.pexels.com/photos/34928357/pexels-photo-34928357.jpeg?auto=compress&cs=tinysrgb&w=1200',
      keywords: 'Ayurvedic gut health, Agni digestion, acidity relief, bloating remedy',
      html: `
        <p>In classical Ayurveda, almost every chronic imbalance—from persistent bloating and acidity to fatigue, dull skin, and brain fog—traces back to the strength of <strong>Agni</strong>, your digestive and metabolic fire. Rather than treating isolated symptoms with temporary antacids, Samyak Ayurveda focuses on rekindling balanced digestion so the body can absorb nourishment cleanly.</p>
        <h4>Four Classical States of Digestion</h4>
        <p>Ayurvedic physicians observe how digestion behaves over days rather than guessing from a single lab test:</p>
        <ul>
          <li><strong>Sama Agni (Balanced):</strong> Steady appetite, comfortable digestion after meals, restful sleep, and natural energy.</li>
          <li><strong>Vishama Agni (Irregular — Vata):</strong> Gas, bloating, constipation, and fluctuating appetite.</li>
          <li><strong>Tikshna Agni (Sharp — Pitta):</strong> Heartburn, acid reflux, irritability when hungry, and loose stools.</li>
          <li><strong>Manda Agni (Slow — Kapha):</strong> Heaviness after eating, sluggish metabolism, and morning lethargy.</li>
        </ul>
        <h4>Simple Daily Practices to Support Gut Balance</h4>
        <p>Sipping warm water infused with cumin, coriander, and fennel seeds between meals gently supports digestion without aggravating acidity. Eat your main meal at midday when digestive fire naturally peaks, allow three to four hours between meals, and leave space after dinner before lying down.</p>
        <p>Because every constitution is unique, a personalized consultation with <strong>Vd. Twinkle Ahuja (B.A.M.S.)</strong> helps identify your exact Agni pattern and design sustainable dietary and herbal support tailored to your routine.</p>
      `
    },
    'garbhsanskar-guide': {
      category: 'Garbhsanskar & Maternity',
      readTime: '7 min read',
      date: 'December 2026',
      title: 'Garbhsanskar in Modern Life: Nurturing Mother and Baby Through Ayurveda',
      image: 'https://images.unsplash.com/photo-1676466136470-8df848f84a28?auto=format&fit=crop&w=1200&q=85',
      keywords: 'Garbhsanskar online, Ayurvedic pregnancy care, holistic motherhood',
      html: `
        <p><em>Garbhsanskar</em> literally translates to “educating and nurturing the womb.” Far from being an old ritual detached from modern medicine, it is a deeply compassionate framework that cares for the expecting mother’s physical nourishment, emotional calm, sensory environment, and daily rhythm throughout every trimester.</p>
        <h4>Month-by-Month Nourishment (Masanumasika Garbhini Paricharya)</h4>
        <p>Classical texts describe how the developing fetus receives distinct tissue nourishment each month. Ayurvedic care complements your obstetric checkups with gentle, sattvic foods—warm home-cooked meals, soaked almonds, seasonal fruits, pure cow’s ghee where suitable, and calming herbal infusions approved specifically for pregnancy.</p>
        <h4>Emotional Calm & Nervous System Harmony</h4>
        <ul>
          <li><strong>Breath & Stillness:</strong> Gentle prenatal breathing (Anulom Vilom and Bhramari) eases anxiety and encourages deeper sleep.</li>
          <li><strong>Positive Sensory Diet:</strong> Listening to soothing ragas, reading uplifting stories, and spending quiet mornings in sunlight shape a calm maternal physiology.</li>
          <li><strong>Restorative Routine:</strong> Consistent meal and sleep timings reduce Vata aggravation, back discomfort, and pregnancy fatigue.</li>
        </ul>
        <p>Our online Garbhsanskar consultations make it easy for mothers anywhere to receive personalized trimester guidance, safe wellness practices, and ongoing emotional support from home.</p>
      `
    },
    'womens-hormonal-health': {
      category: "Women's Health",
      readTime: '6 min read',
      date: 'November 2026',
      title: 'PCOS, Irregular Cycles & Hormonal Balance: A Root-Cause Ayurvedic Perspective',
      image: 'https://images.pexels.com/photos/3822454/pexels-photo-3822454.jpeg?auto=compress&cs=tinysrgb&w=1200',
      keywords: 'Ayurveda for PCOS, irregular periods natural care, women hormonal balance',
      html: `
        <p>Many women are told that painful cycles, unpredictable ovulation, acne, or sudden weight gain must simply be masked with long-term pills. In Ayurveda, healthy hormonal rhythm depends on the harmony of <strong>Apana Vata</strong> (the downward-moving energy governing cycles), balanced <strong>Pitta</strong> (hormonal transformation), and unobstructed metabolic channels.</p>
        <h4>Why Root-Cause Assessment Matters</h4>
        <p>Two women with the exact same PCOS diagnosis may have completely different underlying imbalances—one driven by chronic stress and sleep disruption, another by sluggish metabolism and insulin resistance. That is why individualized history-taking is essential before recommending any herbs or diet shifts.</p>
        <h4>Foundational Pillars of Cycle Care</h4>
        <ul>
          <li><strong>Prioritize Sleep Before 10:30 PM:</strong> Late nights directly disturb cortisol and Apana Vata, affecting menstrual regularity.</li>
          <li><strong>Warm, Unprocessed Meals:</strong> Reducing cold smoothies, late-night snacks, and refined sugars eases inflammatory load.</li>
          <li><strong>Gentle Strength & Movement:</strong> Consistent daily walking and restorative yoga improve pelvic circulation without spiking stress hormones.</li>
        </ul>
        <p>Through regular online follow-ups, Samyak Ayurveda tracks your cycle shifts month after month, building long-term, sustainable hormonal wellness.</p>
      `
    },
    'skin-hair-ayurveda': {
      category: 'Skin & Hair Care',
      readTime: '5 min read',
      date: 'November 2026',
      title: 'Beyond Topical Creams: Healing Chronic Acne, Hair Fall & Dullness From Within',
      image: 'https://images.pexels.com/photos/6220709/pexels-photo-6220709.jpeg?auto=compress&cs=tinysrgb&w=1200',
      keywords: 'Ayurvedic hair fall treatment, natural glowing skin, Pitta acne remedy',
      html: `
        <p>In Ayurveda, skin and hair reflect the quality of <em>Rasa</em> (plasma/hydration), <em>Rakta</em> (blood clarity), and <em>Asthi Dhatu</em> (bone and tissue nourishment). When excess internal heat (Pitta) or metabolic toxins accumulate, no serum alone can create lasting clarity.</p>
        <h4>Common Internal Triggers</h4>
        <ul>
          <li><strong>Excess Pitta Heat:</strong> Redness, inflammatory acne, premature greying, and scalp sensitivity—often worsened by spicy food, late nights, and chronic stress.</li>
          <li><strong>Aggravated Vata:</strong> Excessive dryness, flaky scalp, brittle hair ends, and fine lines due to irregular meals or low healthy-fat intake.</li>
          <li><strong>Weak Digestion:</strong> Poor mineral absorption leading to diffuse hair thinning despite expensive supplements.</li>
        </ul>
        <h4>Timeless Rituals Worth Keeping</h4>
        <p>Weekly warm herbal oil massage (Shiroabhyanga) nourishes hair roots while calming the nervous system. Pairing gentle external care with cooling seasonal foods, proper hydration, and targeted internal formulations supports visible, enduring radiance.</p>
      `
    },
    'joint-musculoskeletal': {
      category: 'Joint & Pain Care',
      readTime: '5 min read',
      date: 'October 2026',
      title: 'Stiff Knees, Back Pain & Vata Balance: Natural Ayurvedic Strategies for Mobility',
      image: 'https://images.pexels.com/photos/32038446/pexels-photo-32038446.jpeg?auto=compress&cs=tinysrgb&w=1200',
      keywords: 'Ayurvedic joint pain relief, Abhyanga oil massage, cervical lumbar care',
      html: `
        <p>Long desk hours, cold air conditioning, skipped meals, and chronic stress all elevate <strong>Vata dosha</strong>—the principle of movement and dryness. When Vata settles into joints and the lower spine, it manifests as stiffness, cracking sounds, sciatica-like discomfort, or morning soreness.</p>
        <h4>Nourishing Lubrication Over Quick Suppression</h4>
        <p>Warm medicated oil application (<em>Abhyanga</em> and localized <em>Kati/Janu Basti</em>) restores suppleness to surrounding tissues and calms irritated nerves. Internally, strengthening digestion prevents inflammatory buildup (<em>Ama</em>) that worsens swelling and stiffness during damp or cold weather.</p>
        <ul>
          <li>Apply warm sesame or prescribed herbal oil before a warm shower to nourish muscles and joints.</li>
          <li>Keep the neck, lower back, and feet protected from direct cold drafts.</li>
          <li>Choose warm, freshly cooked soups, ghee, soaked figs, and anti-inflammatory spices like turmeric and dry ginger.</li>
        </ul>
      `
    },
    'stress-sleep-nidra': {
      category: 'Stress & Sleep',
      readTime: '6 min read',
      date: 'October 2026',
      title: 'Restoring Deep Sleep (Nidra): Ayurvedic Rituals for an Overactive Mind',
      image: 'https://images.pexels.com/photos/7445144/pexels-photo-7445144.jpeg?auto=compress&cs=tinysrgb&w=1200',
      keywords: 'Ayurveda for insomnia, stress relief Shirodhara, deep sleep rituals',
      html: `
        <p>Ayurveda regards sleep (<strong>Nidra</strong>) as one of the three pillars of life, alongside nourishing food and mindful energy management. Yet modern screen exposure, late dinners, and constant mental stimulation keep the nervous system locked in high alert long past sunset.</p>
        <h4>Why Evening Routine Beats Midnight Scrolling</h4>
        <p>When your mind races at 1 AM, it is usually a sign of elevated Vata in the nervous system. Instead of forcing sleep with harsh sedatives, Ayurveda invites the body into gradual downregulation after sunset:</p>
        <ul>
          <li><strong>Padabhyanga (Warm Foot Massage):</strong> Gently massaging the soles of your feet with warm sesame oil or cow’s ghee for five minutes signals deep safety to the nervous system.</li>
          <li><strong>Early, Light Dinner:</strong> Finishing dinner at least 2.5 hours before bed prevents restless, fragmented sleep.</li>
          <li><strong>Calming Therapies:</strong> Classical Shirodhara and personalized herbal adaptogens soothe exhaustion, burnout, and chronic tension without morning grogginess.</li>
        </ul>
      `
    }
  };

  /* ---------- DOM Ready ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    initLogoPreloader();
    initScrollProgress();
    initHeaderAndMobileNav();
    initCursorRing();
    initRevealObservers();
    initParallax();
    init3DScrollAndTilt();
    initRippleButtons();
    initHeroFrameLoad();
    initSpecialityHoverPreview();
    initCategoryFilters();
    initFaqAccordion();
    initConsultPopup();
    initForms();
    initBlogReader();
    initPageTransitions();
  });

  /* ---------- 3D Logo Pop-Out Preloader Intro ---------- */
  function initLogoPreloader() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let alreadySeen = false;
    try { alreadySeen = sessionStorage.getItem(LOADER_STORAGE_KEY) === '1'; } catch (_) {}
    if (alreadySeen) return;

    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.setAttribute('aria-label', 'Loading Samyak Ayurveda');
    loader.innerHTML = `
      <div class="page-loader__ring" aria-hidden="true"></div>
      <img src="images/logo.png" alt="Samyak Ayurveda" class="page-loader__logo">
      <div class="page-loader__bar" aria-hidden="true"><span class="page-loader__bar-fill"></span></div>
      <span class="page-loader__caption">स्वस्थस्य स्वास्थ्य रक्षणम्।</span>
    `;
    document.body.appendChild(loader);
    document.body.classList.add('modal-open');

    // Burst logo forward "out of screen" then reveal live website
    setTimeout(() => {
      loader.classList.add('is-exiting');
      document.body.classList.remove('modal-open');
      try { sessionStorage.setItem(LOADER_STORAGE_KEY, '1'); } catch (_) {}
    }, 1680);

    setTimeout(() => {
      loader.classList.add('is-gone');
      loader.remove();
    }, 2480);
  }

  /* ---------- Scroll Progress Bar ---------- */
  function initScrollProgress() {
    let bar = document.querySelector('.scroll-progress');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'scroll-progress';
      document.body.prepend(bar);
    }

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      bar.style.width = pct + '%';
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ---------- Sticky Header & Mobile Drawer ---------- */
  function initHeaderAndMobileNav() {
    const header = document.querySelector('.site-header');
    const toggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');

    if (header) {
      const onScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 36);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    if (toggle && mobileNav) {
      toggle.addEventListener('click', () => {
        const isOpen = mobileNav.classList.toggle('is-open');
        toggle.classList.toggle('is-open', isOpen);
        document.body.classList.toggle('modal-open', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
      });

      mobileNav.querySelectorAll('a, button').forEach((el) => {
        el.addEventListener('click', () => {
          mobileNav.classList.remove('is-open');
          toggle.classList.remove('is-open');
          document.body.classList.remove('modal-open');
        });
      });
    }
  }

  /* ---------- Subtle Magnetic Cursor Ring ---------- */
  function initCursorRing() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    document.body.appendChild(ring);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      ring.classList.add('is-visible');
    }, { passive: true });

    document.addEventListener('mouseleave', () => ring.classList.remove('is-visible'));

    function animate() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);

    const interactiveSel = 'a, button, .speciality-row, .editorial-card, .filter-btn, .faq-trigger';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveSel)) ring.classList.add('is-hover');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveSel)) ring.classList.remove('is-hover');
    });
  }

  /* ---------- Scroll Reveal & Image Curtain Choreography ---------- */
  function initRevealObservers() {
    const targets = document.querySelectorAll('.reveal, .reveal-3d, .image-curtain');
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ---------- Smooth Parallax Depth ---------- */
  function initParallax() {
    const items = document.querySelectorAll('[data-parallax]');
    if (!items.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const vh = window.innerHeight;
        items.forEach((el) => {
          const speed = parseFloat(el.dataset.parallax) || 0.08;
          const rect = el.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < vh) {
            const offset = (rect.top - vh / 2) * speed;
            el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
          }
        });
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 3D Scroll Depth & Interactive Pointer Tilt ---------- */
  function init3DScrollAndTilt() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    // 1. Live 3D scroll-driven tilt on showcase frames
    const scroll3DItems = document.querySelectorAll('[data-scroll-3d]');
    if (scroll3DItems.length) {
      let ticking = false;
      const update3D = () => {
        ticking = false;
        const vh = window.innerHeight;
        scroll3DItems.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < -120 || rect.top > vh + 120) return;
          const progress = (rect.top + rect.height / 2 - vh / 2) / vh; // -0.5 to +0.5
          const rotX = Math.max(-10, Math.min(10, progress * 14));
          const rotY = Math.max(-8, Math.min(8, progress * -9));
          const tz = Math.max(-24, Math.min(18, -Math.abs(progress) * 28));
          const ty = progress * -26;
          el.style.transform = `perspective(1200px) translate3d(0, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
        });
      };
      window.addEventListener('scroll', () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update3D);
        }
      }, { passive: true });
      update3D();
    }

    // 2. Interactive 3D hover tilt with light sheen on cards (desktop fine pointer)
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const tiltTargets = document.querySelectorAll('[data-tilt-3d], .editorial-card, .voice-card, .consult-mode');
    tiltTargets.forEach((card) => {
      card.setAttribute('data-tilt-3d', '');
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = x / rect.width;
        const py = y / rect.height;
        const rx = (0.5 - py) * 9;
        const ry = (px - 0.5) * 11;
        card.classList.add('is-tilting');
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.classList.remove('is-tilting');
        card.style.transform = '';
      });
    });
  }

  /* ---------- Hero Frame Subtle Settle ---------- */
  function initHeroFrameLoad() {
    const frame = document.querySelector('.hero-frame');
    if (!frame) return;
    requestAnimationFrame(() => {
      setTimeout(() => frame.classList.add('is-loaded'), 80);
    });
  }

  /* ---------- Tactile Click Ripple ---------- */
  function initRippleButtons() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn, .filter-btn');
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'ripple-circle';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  }

  /* ---------- Interactive Specialities Preview (Home) ---------- */
  function initSpecialityHoverPreview() {
    const rows = document.querySelectorAll('.speciality-row[data-preview]');
    const imgs = document.querySelectorAll('.speciality-preview__img[data-preview]');
    const captionTitle = document.getElementById('preview-title');
    const captionSub = document.getElementById('preview-sub');
    if (!rows.length || !imgs.length) return;

    function activate(row) {
      const key = row.dataset.preview;
      rows.forEach((r) => r.classList.toggle('is-active', r === row));
      imgs.forEach((img) => img.classList.toggle('is-active', img.dataset.preview === key));
      if (captionTitle && row.dataset.title) captionTitle.textContent = row.dataset.title;
      if (captionSub && row.dataset.sub) captionSub.textContent = row.dataset.sub;
    }

    rows.forEach((row) => {
      row.addEventListener('mouseenter', () => activate(row));
      row.addEventListener('focus', () => activate(row));
      row.addEventListener('click', () => {
        activate(row);
        if (row.dataset.href) window.location.href = row.dataset.href;
      });
    });
  }

  /* ---------- Services & Blog Category Filter Tabs ---------- */
  function initCategoryFilters() {
    document.querySelectorAll('[data-filter-group]').forEach((group) => {
      const targetId = group.dataset.filterGroup;
      const container = document.getElementById(targetId);
      if (!container) return;

      const buttons = group.querySelectorAll('.filter-btn');
      const items = container.querySelectorAll('.filter-item');

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const cat = btn.dataset.filter;
          buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
          items.forEach((item) => {
            const match = cat === 'all' || (item.dataset.category || '').split(' ').includes(cat);
            item.classList.toggle('is-hidden', !match);
            if (match) {
              item.style.animation = 'none';
              item.offsetHeight; // force reflow for crisp re-entrance
              item.style.animation = 'fadeSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
            }
          });
        });
      });
    });
  }

  /* ---------- Smooth FAQ Accordion ---------- */
  function initFaqAccordion() {
    document.querySelectorAll('.faq-item').forEach((item) => {
      const trigger = item.querySelector('.faq-trigger');
      const panel = item.querySelector('.faq-panel');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        document.querySelectorAll('.faq-item.is-open').forEach((other) => {
          if (other !== item) {
            other.classList.remove('is-open');
            const p = other.querySelector('.faq-panel');
            if (p) p.style.maxHeight = null;
          }
        });
        item.classList.toggle('is-open', !isOpen);
        panel.style.maxHeight = !isOpen ? panel.scrollHeight + 'px' : null;
      });
    });
  }

  /* ---------- 10-Second Automatic Consultation Popup Modal ---------- */
  function injectConsultModalIfMissing() {
    if (document.getElementById('consultModal')) return;

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.id = 'consultModal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'consultModalTitle');
    modal.innerHTML = `
      <div class="modal-dialog">
        <button class="modal-close" type="button" aria-label="Close consultation dialog">&times;</button>
        <div class="modal-visual">
          <img src="https://images.pexels.com/photos/16111007/pexels-photo-16111007.jpeg?auto=compress&cs=tinysrgb&w=1000" alt="Serene morning yoga and Ayurvedic wellness" loading="lazy">
          <div class="modal-visual__content">
            <span class="eyebrow" style="color:#f0c4c4;">Online & In-Clinic</span>
            <h3>Begin Your Root-Cause Healing Journey</h3>
            <p>Personalised Ayurvedic consultation with Vd. Twinkle Ahuja, B.A.M.S. (Ayurvedacharya). Available via video, telemedicine, or chat.</p>
          </div>
        </div>
        <div class="modal-body">
          <span class="eyebrow eyebrow--indigo">Consultation Request</span>
          <h3 id="consultModalTitle" style="margin-top:0.5rem;">Book Your Consultation</h3>
          <p class="modal-sub">Share your concern below and our team will reach out from <strong>${CONSULT_EMAIL}</strong>.</p>
          <form class="consult-form" data-form-type="popup">
            <div class="form-grid">
              <div class="form-field">
                <label for="popup-name">Full Name</label>
                <input id="popup-name" name="name" type="text" placeholder="Your full name" required>
              </div>
              <div class="form-field">
                <label for="popup-phone">Phone / WhatsApp</label>
                <input id="popup-phone" name="phone" type="tel" placeholder="+91 98XXX XXXXX" required>
              </div>
              <div class="form-field form-field--full">
                <label for="popup-email">Email Address</label>
                <input id="popup-email" name="email" type="email" placeholder="you@example.com" required>
              </div>
              <div class="form-field">
                <label for="popup-speciality">Primary Concern</label>
                <select id="popup-speciality" name="speciality" required>
                  <option value="Digestive & Gut Health">Digestive &amp; Gut Health</option>
                  <option value="Garbhsanskar">Garbhsanskar</option>
                  <option value="Women's Health">Women's Health</option>
                  <option value="Skin & Hair Care">Skin &amp; Hair Care</option>
                  <option value="Weight & Metabolic Management">Weight &amp; Metabolic Management</option>
                  <option value="Joint & Musculoskeletal Health">Joint &amp; Musculoskeletal Health</option>
                  <option value="Stress & Sleep Management">Stress &amp; Sleep Management</option>
                  <option value="General Ayurvedic Consultation">General Consultation</option>
                </select>
              </div>
              <div class="form-field">
                <label for="popup-mode">Preferred Mode</label>
                <select id="popup-mode" name="mode">
                  <option value="Video Consultation">Video Consultation</option>
                  <option value="Telemedicine Call">Telemedicine Call</option>
                  <option value="Chat Support">Chat Support</option>
                </select>
              </div>
              <div class="form-field form-field--full">
                <label for="popup-message">Brief Note (Optional)</label>
                <textarea id="popup-message" name="message" rows="2" placeholder="Symptoms, duration, or preferred time..."></textarea>
              </div>
            </div>
            <button type="submit" class="btn btn-crimson" style="width:100%; margin-top:1.2rem;">
              Request Consultation <span class="btn-arrow">&rarr;</span>
            </button>
            <div class="form-status" role="status"></div>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  function openConsultModal() {
    const modal = document.getElementById('consultModal');
    if (!modal) return;
    modal.classList.add('is-open');
    document.body.classList.add('modal-open');
  }

  function closeConsultModal() {
    const modal = document.getElementById('consultModal');
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    try { sessionStorage.setItem(POPUP_STORAGE_KEY, '1'); } catch (_) {}
  }

  function initConsultPopup() {
    injectConsultModalIfMissing();
    const modal = document.getElementById('consultModal');
    if (!modal) return;

    modal.querySelector('.modal-close').addEventListener('click', closeConsultModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeConsultModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (modal.classList.contains('is-open')) closeConsultModal();
        closeBlogReader();
      }
    });

    // Manual triggers on any page
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-consult]');
      if (!trigger) return;
      e.preventDefault();
      const preset = trigger.dataset.concern;
      if (preset) {
        const sel = modal.querySelector('#popup-speciality');
        if (sel) sel.value = preset;
      }
      openConsultModal();
    });

    // Auto-show after 10 seconds once per browsing session
    let alreadySeen = false;
    try { alreadySeen = sessionStorage.getItem(POPUP_STORAGE_KEY) === '1'; } catch (_) {}
    if (!alreadySeen) {
      setTimeout(() => {
        if (!document.body.classList.contains('modal-open')) {
          openConsultModal();
        }
      }, POPUP_DELAY_MS);
    }
  }

  /* ---------- Form Handling & Mailto Integration ---------- */
  function initForms() {
    document.addEventListener('submit', (e) => {
      const form = e.target.closest('.consult-form');
      if (!form) return;
      e.preventDefault();

      const data = new FormData(form);
      const name = (data.get('name') || '').toString().trim();
      const phone = (data.get('phone') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const speciality = (data.get('speciality') || 'Ayurvedic Consultation').toString();
      const mode = (data.get('mode') || 'Video Consultation').toString();
      const message = (data.get('message') || '').toString().trim();

      const subject = encodeURIComponent(`Consultation Request: ${speciality} — ${name}`);
      const body = encodeURIComponent(
        `Hello Samyak Ayurveda Team,\n\nI would like to request an Ayurvedic consultation.\n\n` +
        `Name: ${name}\nPhone / WhatsApp: ${phone}\nEmail: ${email}\n` +
        `Speciality: ${speciality}\nPreferred Mode: ${mode}\n` +
        (message ? `Notes: ${message}\n` : '') +
        `\nSent via Samyak Ayurveda Website`
      );

      const status = form.querySelector('.form-status');
      if (status) {
        status.innerHTML = `Thank you, <strong>${escapeHtml(name)}</strong>. Your consultation request for <strong>${escapeHtml(speciality)}</strong> is ready. You can also send it directly via email to <a href="mailto:${CONSULT_EMAIL}?subject=${subject}&body=${body}" style="text-decoration:underline; font-weight:600;">${CONSULT_EMAIL}</a>.`;
        status.classList.add('is-visible');
      }

      form.reset();
    });
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  /* ---------- Full Blog Reader Drawer ---------- */
  function injectBlogReaderIfMissing() {
    if (document.getElementById('readerDrawer')) return;
    const overlay = document.createElement('div');
    overlay.className = 'reader-overlay';
    overlay.id = 'readerOverlay';

    const drawer = document.createElement('aside');
    drawer.className = 'reader-drawer';
    drawer.id = 'readerDrawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.innerHTML = `
      <button class="modal-close" type="button" id="readerClose" aria-label="Close article">&times;</button>
      <div id="readerBody" class="reader-content"></div>
      <div style="margin-top:2.4rem; padding-top:1.8rem; border-top:1px solid var(--border-hairline); display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:1rem;">
        <p style="font-size:0.9rem; color:var(--ink-muted); margin:0;">Want guidance tailored to your body constitution?</p>
        <button type="button" class="btn btn-primary" data-open-consult>Book Consultation <span class="btn-arrow">&rarr;</span></button>
      </div>
    `;
    document.body.appendChild(overlay);
    document.body.appendChild(drawer);

    overlay.addEventListener('click', closeBlogReader);
    drawer.querySelector('#readerClose').addEventListener('click', closeBlogReader);
  }

  function openBlogReader(articleId) {
    const article = BLOG_ARTICLES[articleId];
    if (!article) return;
    injectBlogReaderIfMissing();

    const body = document.getElementById('readerBody');
    body.innerHTML = `
      <span class="eyebrow eyebrow--indigo">${article.category}</span>
      <h2 style="margin-top:0.65rem;">${article.title}</h2>
      <p style="font-size:0.84rem; color:var(--ink-muted);">${article.date} &middot; ${article.readTime} &middot; Reviewed by Vd. Twinkle Ahuja, B.A.M.S.</p>
      <img class="reader-hero-img" src="${article.image}" alt="${article.title}">
      ${article.html}
      <p style="margin-top:1.5rem; font-size:0.8rem; color:var(--ink-muted);"><em>Topics: ${article.keywords}</em></p>
    `;

    document.getElementById('readerOverlay').classList.add('is-open');
    document.getElementById('readerDrawer').classList.add('is-open');
    document.body.classList.add('modal-open');
  }

  function closeBlogReader() {
    const overlay = document.getElementById('readerOverlay');
    const drawer = document.getElementById('readerDrawer');
    if (overlay) overlay.classList.remove('is-open');
    if (drawer) drawer.classList.remove('is-open');
    if (!document.getElementById('consultModal')?.classList.contains('is-open')) {
      document.body.classList.remove('modal-open');
    }
  }

  function initBlogReader() {
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-read-blog]');
      if (!trigger) return;
      e.preventDefault();
      openBlogReader(trigger.dataset.readBlog);
    });
  }

  /* ---------- Smooth Page Exit Transition ---------- */
  function initPageTransitions() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('http') ||
        link.target === '_blank' ||
        e.metaKey || e.ctrlKey || e.shiftKey
      ) {
        return;
      }
      e.preventDefault();
      document.body.classList.add('page-leaving');
      setTimeout(() => {
        window.location.href = href;
      }, 260);
    });
  }
})();
