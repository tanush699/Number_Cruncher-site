/* ============================================================
   NUMBER CRUNCHER — script.js
============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ── NAVBAR: scroll class + hamburger ── */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  /* ── SMOOTH SCROLLING ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var offset = navbar.offsetHeight + 12;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ── ANIMATED COUNTERS ── */
  var counters = document.querySelectorAll('.counter-num');
  var counterStarted = false;

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-target'), 10);
    var duration = 2000;
    var start = 0;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(ease * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(step);
  }

  function checkCounters() {
    if (counterStarted) return;
    var heroSection = document.querySelector('.hero-counters');
    if (!heroSection) return;
    var rect = heroSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      counterStarted = true;
      counters.forEach(function (counter) {
        animateCounter(counter);
      });
    }
  }

  window.addEventListener('scroll', checkCounters);
  checkCounters();

  /* ── TESTIMONIAL SLIDER ── */
  var slides = document.querySelectorAll('.testimonial-slide');
  var dotsContainer = document.getElementById('testiDots');
  var prevBtn = document.getElementById('prevBtn');
  var nextBtn = document.getElementById('nextBtn');
  var currentSlide = 0;
  var autoplayTimer = null;

  // Build dots
  slides.forEach(function (_, i) {
    var dot = document.createElement('button');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Slide ' + (i + 1));
    dot.addEventListener('click', function () { goToSlide(i); });
    dotsContainer.appendChild(dot);
  });

  function goToSlide(n) {
    slides[currentSlide].classList.remove('active');
    dotsContainer.children[currentSlide].classList.remove('active');
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dotsContainer.children[currentSlide].classList.add('active');
    resetAutoplay();
  }

  prevBtn.addEventListener('click', function () { goToSlide(currentSlide - 1); });
  nextBtn.addEventListener('click', function () { goToSlide(currentSlide + 1); });

  function startAutoplay() {
    autoplayTimer = setInterval(function () {
      goToSlide(currentSlide + 1);
    }, 4500);
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  startAutoplay();

  /* ── FAQ ACCORDION ── */
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      // Close all
      faqItems.forEach(function (fi) { fi.classList.remove('open'); });
      // Toggle clicked
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });

  /* ── ENQUIRY FORM SUBMIT ── */
  var form = document.getElementById('enquiryForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      btn.textContent = '✓ Enquiry Sent! We\'ll contact you soon.';
      btn.style.background = 'linear-gradient(135deg, #25D366, #128C7E)';
      btn.style.color = '#fff';
      btn.disabled = true;
      setTimeout(function () {
        form.reset();
        btn.textContent = 'Send Enquiry ✦';
        btn.style.background = '';
        btn.style.color = '';
        btn.disabled = false;
      }, 4000);
    });
  }

  /* ── SCROLL REVEAL (lightweight) ── */
  var revealEls = document.querySelectorAll(
    '.course-card, .why-card, .founder-card, .faq-item, .gstat'
  );

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach(function (el, i) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease ' + (i * 0.06) + 's, transform 0.6s ease ' + (i * 0.06) + 's';
    revealObserver.observe(el);
  });

  /* ── GLOBAL DOT ANIMATION (stagger glow) ── */
  var glowDots = document.querySelectorAll('.glow-dot:not(.active)');
  glowDots.forEach(function (dot, i) {
    setTimeout(function () {
      dot.style.animationDelay = (i * 0.3) + 's';
    }, i * 200);
  });

});