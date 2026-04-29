/* ========================================
   HEADER SCROLL EFFECT
======================================== */
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

/* ========================================
   HAMBURGER MENU
======================================== */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  hamburger.setAttribute('aria-expanded', isOpen);
});

// ナビリンクをクリックしたらメニューを閉じる
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

/* ========================================
   COUNTER ANIMATION
======================================== */
function animateCounter(el, target, duration = 1800) {
  let start = null;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const numberItems = document.querySelectorAll('.number-item');
let countersStarted = false;

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      numberItems.forEach(item => {
        const target = parseInt(item.dataset.target, 10);
        const valEl   = item.querySelector('.num-val');
        animateCounter(valEl, target);
      });
    }
  });
}, { threshold: 0.3 });

if (numberItems.length > 0) {
  counterObserver.observe(numberItems[0]);
}

/* ========================================
   SCROLL FADE-IN ANIMATION
======================================== */
const fadeEls = document.querySelectorAll(
  '.service-card, .strength-item, .work-card, .about-card, .number-item'
);

fadeEls.forEach(el => el.classList.add('fade-in'));

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => fadeObserver.observe(el));

/* ========================================
   BACK TO TOP BUTTON
======================================== */
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

/* ========================================
   CONTACT FORM VALIDATION
======================================== */
const form       = document.getElementById('contactForm');
const nameInput  = document.getElementById('name');
const emailInput = document.getElementById('email');
const msgInput   = document.getElementById('message');
const nameErr    = document.getElementById('nameErr');
const emailErr   = document.getElementById('emailErr');
const msgErr     = document.getElementById('msgErr');
const formSuccess = document.getElementById('formSuccess');

function validateEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

function showError(input, errEl, msg) {
  input.classList.add('invalid');
  errEl.textContent = msg;
}

function clearError(input, errEl) {
  input.classList.remove('invalid');
  errEl.textContent = '';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  // Name
  if (!nameInput.value.trim()) {
    showError(nameInput, nameErr, 'お名前を入力してください。');
    valid = false;
  } else {
    clearError(nameInput, nameErr);
  }

  // Email
  if (!emailInput.value.trim()) {
    showError(emailInput, emailErr, 'メールアドレスを入力してください。');
    valid = false;
  } else if (!validateEmail(emailInput.value.trim())) {
    showError(emailInput, emailErr, '正しいメールアドレスを入力してください。');
    valid = false;
  } else {
    clearError(emailInput, emailErr);
  }

  // Message
  if (!msgInput.value.trim()) {
    showError(msgInput, msgErr, 'お問い合わせ内容を入力してください。');
    valid = false;
  } else {
    clearError(msgInput, msgErr);
  }

  if (valid) {
    formSuccess.style.display = 'block';
    form.reset();
    // 成功メッセージにスクロール
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    // 5秒後に非表示
    setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
  }
});

// リアルタイムバリデーション
[nameInput, emailInput, msgInput].forEach(input => {
  input.addEventListener('input', () => {
    if (input.classList.contains('invalid')) {
      const errEl = document.getElementById(input.id + 'Err');
      if (input.value.trim()) clearError(input, errEl);
    }
  });
});

/* ========================================
   SMOOTH ACTIVE NAV HIGHLIGHT
======================================== */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));
