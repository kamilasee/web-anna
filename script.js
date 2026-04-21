/* ================================================
   ANNA BELLA FOTO – script.js
   Interaktivita, animace, galerie, cookie lišta
================================================ */

'use strict';

// ------------------------------------------------
// 1. NAVIGACE – scroll chování + aktivní sekce
// ------------------------------------------------
(function initNav() {
  const header    = document.getElementById('site-header');
  const hamburger = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('.mobile-link') : [];

  // Scroll: přidat třídu .scrolled po 40px
  function onScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Inicializace při načtení

  // Hamburger – otevření/zavření mobilního menu
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen.toString());
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Zavřít mobilní menu při kliknutí na odkaz
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Zavřít při kliknutí mimo menu
    mobileMenu.addEventListener('click', function (e) {
      if (e.target === mobileMenu) {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });

    // Zavřít při stisknutí Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  // Aktivní sekce v navigaci
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a[href^="#"]');

  function highlightNav() {
    const scrollPos = window.scrollY + window.innerHeight / 3;
    sections.forEach(function (section) {
      const top    = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id     = section.getAttribute('id');
      const link   = document.querySelector('.nav-links a[href="#' + id + '"]');
      if (link) {
        if (scrollPos >= top && scrollPos < bottom) {
          navLinks.forEach(function (l) { l.classList.remove('active'); });
          link.classList.add('active');
        }
      }
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });
})();


// ------------------------------------------------
// 2. HERO SLIDESHOW
// ------------------------------------------------
(function initHeroSlideshow() {
  const slides     = document.querySelectorAll('.hero-slide');
  const INTERVAL   = 5500; // ms mezi snímky
  let   currentIdx = 0;
  let   timer      = null;

  function showSlide(idx) {
    slides[currentIdx].classList.remove('active');
    currentIdx = (idx + slides.length) % slides.length;
    slides[currentIdx].classList.add('active');
  }

  function nextSlide() {
    showSlide(currentIdx + 1);
  }

  function startSlideshow() {
    if (slides.length < 2) return;
    timer = setInterval(nextSlide, INTERVAL);
  }

  // Restartovat slideshow vždy od Hero1 při přechodu na sekci
  const heroSection = document.getElementById('hero');
  if (heroSection && slides.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Reset na první snímek
          slides[currentIdx].classList.remove('active');
          currentIdx = 0;
          slides[0].classList.add('active');
          clearInterval(timer);
          startSlideshow();
        } else {
          clearInterval(timer);
        }
      });
    }, { threshold: 0.3 });

    observer.observe(heroSection);
    startSlideshow();
  }
})();


// ------------------------------------------------
// 3. SCROLL REVEAL ANIMACE
// ------------------------------------------------
(function initReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  if (!elements.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const el    = entry.target;
        const delay = el.dataset.delay ? parseInt(el.dataset.delay, 10) : 0;
        setTimeout(function () {
          el.classList.add('visible');
        }, delay);
        observer.unobserve(el);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(function (el) { observer.observe(el); });
})();


// ------------------------------------------------
// 4. FILTROVATELNÁ GALERIE
// ------------------------------------------------
var currentFilter = 'svatby';
var lightboxImages = [];
var lightboxIdx    = 0;

function filterGallery(category) {
  currentFilter = category || 'svatby';

  // Scroll na galerii (s ohledem na fixní navigaci)
  var galerie = document.getElementById('fotogalerie');
  if (galerie) {
    setTimeout(function () {
      var navH = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-height'),
        10
      ) || 80;
      var top = galerie.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }, 100);
  }

  // Aktivovat správné tlačítko
  var filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(function (btn) {
    var isActive = btn.dataset.filter === currentFilter;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', isActive.toString());
  });

  // Zobrazit/skrýt položky
  var items = document.querySelectorAll('.gallery-item');
  lightboxImages = [];

  items.forEach(function (item) {
    var cat = item.dataset.category;
    if (cat === currentFilter) {
      item.classList.remove('hidden');
      lightboxImages.push({
        src: item.dataset.src || item.querySelector('img').src,
        alt: item.querySelector('img').alt
      });
    } else {
      item.classList.add('hidden');
    }
  });
}

(function initGallery() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items      = document.querySelectorAll('.gallery-item');

  // Počáteční stav (zobrazit jen svatby)
  items.forEach(function (item) {
    var cat = item.dataset.category;
    if (cat === currentFilter) {
        item.classList.remove('hidden');
        lightboxImages.push({
          src: item.dataset.src || item.querySelector('img').src,
          alt: item.querySelector('img').alt
        });
    } else {
        item.classList.add('hidden');
    }
  });

  // Filter kliknutí
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterGallery(btn.dataset.filter);
    });
  });

  // Lightbox otevření
  items.forEach(function (item) {
    item.addEventListener('click', function () {
      openLightbox(item);
    });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(item);
      }
    });
  });
})();


// ------------------------------------------------
// 5. LIGHTBOX
// ------------------------------------------------
(function initLightbox() {
  const lightbox    = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn    = document.getElementById('lightbox-close');
  const prevBtn     = document.getElementById('lightbox-prev');
  const nextBtn     = document.getElementById('lightbox-next');

  if (!lightbox) return;

  window.openLightbox = function (item) {
    const visibleItems = Array.from(document.querySelectorAll('.gallery-item:not(.hidden)'));
    lightboxIdx = visibleItems.indexOf(item);
    lightboxImages = visibleItems.map(function (el) {
      return {
        src: el.dataset.src || el.querySelector('img').src,
        alt: el.querySelector('img').alt
      };
    });
    showLightboxImg(lightboxIdx);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  function showLightboxImg(idx) {
    if (!lightboxImages[idx]) return;
    lightboxImg.src = lightboxImages[idx].src;
    lightboxImg.alt = lightboxImages[idx].alt;
    lightboxIdx = idx;
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      showLightboxImg((lightboxIdx - 1 + lightboxImages.length) % lightboxImages.length);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      showLightboxImg((lightboxIdx + 1) % lightboxImages.length);
    });
  }

  // Klávesnice
  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   showLightboxImg((lightboxIdx - 1 + lightboxImages.length) % lightboxImages.length);
    if (e.key === 'ArrowRight')  showLightboxImg((lightboxIdx + 1) % lightboxImages.length);
  });

  // Kliknutí mimo obrázek
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  // Swipe na mobilu
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', function (e) {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener('touchend', function (e) {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) {
      if (dx > 0) showLightboxImg((lightboxIdx - 1 + lightboxImages.length) % lightboxImages.length);
      else        showLightboxImg((lightboxIdx + 1) % lightboxImages.length);
    }
  }, { passive: true });
})();


// ------------------------------------------------
// 6. KONTAKTNÍ FORMULÁŘ (Web3Forms + Turnstile)
// ------------------------------------------------
(function initContactForm() {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  const errorBox = document.getElementById('form-error');
  const errorMsg = document.getElementById('form-error-msg');
  const submit  = document.getElementById('cf-submit');

  if (!form) return;

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    if (success) success.style.display = 'none';
    if (errorBox) errorBox.style.display = 'none';

    // Honeypot kontrola
    const hp = form.querySelector('input[name="website"]');
    if (hp && hp.value.trim() !== '') {
      return;
    }

    const name    = form.querySelector('#cf-name');
    const email   = form.querySelector('#cf-email');
    const message = form.querySelector('#cf-message');

    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      return;
    }

    submit.disabled = true;
    submit.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Odesílám…';

    try {
      const formData = new FormData(form);
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: formData
      });
      
      const data = await response.json();

      if (response.status === 200) {
        form.reset();
        if (success) {
          success.style.display = 'block';
          setTimeout(function () { success.style.display = 'none'; }, 8000);
        }

      } else {
        if (errorBox) {
          errorMsg.textContent = data.message || "Něco se pokazilo. Zkontrolujte formulář a zkuste to znovu.";
          errorBox.style.display = 'block';
        }
      }
    } catch (error) {
      if (errorBox) {
        errorMsg.textContent = "Chyba připojení. Zkontrolujte přes internetové připojení a zkuste to znovu.";
        errorBox.style.display = 'block';
      }
    } finally {
      submit.disabled = false;
      submit.innerHTML = '<i class="fa-solid fa-paper-plane" aria-hidden="true"></i> Odeslat zprávu';
    }
  });
})();


// ------------------------------------------------
// 7. COOKIE LIŠTA
// ------------------------------------------------
(function initCookie() {
  const bar       = document.getElementById('cookie-bar');
  const acceptBtn = document.getElementById('cookie-accept-btn');
  const declineBtn= document.getElementById('cookie-decline-btn');
  const waFloat   = document.getElementById('wa-float');

  if (!bar) return;

  const accepted = localStorage.getItem('anna_cookie_consent');

  if (!accepted) {
    // Zobrazit lištu s mírným zpožděním
    setTimeout(function () {
      bar.classList.add('visible');
      if (waFloat) waFloat.classList.add('cookie-visible');
    }, 1200);
  }

  function hideCookieBar() {
    bar.classList.remove('visible');
    if (waFloat) waFloat.classList.remove('cookie-visible');
  }

  if (acceptBtn) {
    acceptBtn.addEventListener('click', function () {
      localStorage.setItem('anna_cookie_consent', 'accepted');
      hideCookieBar();
    });
  }

  if (declineBtn) {
    declineBtn.addEventListener('click', function () {
      localStorage.setItem('anna_cookie_consent', 'declined');
      hideCookieBar();
    });
  }
})();


// ------------------------------------------------
// 8. SMOOTH SCROLL pro kotvy (polyfill jistota)
// ------------------------------------------------
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      // Karty „Co fotím" – scroll + filtr
      if (link.classList.contains('photo-card-link')) {
        e.preventDefault();
        var category = link.dataset.filter;
        if (category) {
          filterGallery(category);
        }
        return; // filterGallery() se postará o scroll
      }

      // Ostatní kotvy – klasický smooth scroll
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var navH = parseInt(
          getComputedStyle(document.documentElement).getPropertyValue('--nav-height'),
          10
        ) || 80;
        var top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });
})();
