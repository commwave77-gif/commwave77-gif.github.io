/* WAVE Communications Korea — site behaviour
   No dependencies. Progressive enhancement only. */
(function () {
  'use strict';

  /* --- Mobile navigation ------------------------------------------------- */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('primary-nav');

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('nav-open', open);
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 940) closeNav();
    });
  }

  /* --- Header shadow on scroll ------------------------------------------ */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* --- Reveal on scroll -------------------------------------------------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
    }
  }

  /* --- Inquiry form ------------------------------------------------------
     Static hosting has no backend, so the form composes an email in the
     visitor's mail app. Nothing is sent anywhere automatically. */
  var form = document.getElementById('inquiry-form');
  if (form) {
    var status = document.getElementById('form-status');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var data = new FormData(form);
      if (data.get('company_website')) { return; } // honeypot

      var name = (data.get('name') || '').toString().trim();
      var company = (data.get('company') || '').toString().trim();
      var email = (data.get('email') || '').toString().trim();
      var topic = (data.get('topic') || '').toString().trim();
      var message = (data.get('message') || '').toString().trim();

      var isKo = document.documentElement.lang === 'ko';
      var subject = (isKo ? '[문의] ' : '[Inquiry] ') + (company || name || 'Website');
      if (topic) subject += ' — ' + topic;

      var fields = isKo
        ? [['이름', name], ['회사', company], ['이메일', email], ['문의 분야', topic]]
        : [['Name', name], ['Company', company], ['Email', email], ['Topic', topic]];
      var bodyLines = fields
        .filter(function (f) { return f[1]; })
        .map(function (f) { return f[0] + ': ' + f[1]; });
      bodyLines.push('');
      bodyLines.push(message);

      var href = 'mailto:lifelife@commwave.co.kr'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(bodyLines.join('\n'));

      window.location.href = href;

      if (status) {
        var note = isKo
          ? '메일 앱이 열리지 않으면 lifelife@commwave.co.kr 로 아래 내용을 복사해 보내 주세요.'
          : 'If your mail app does not open, copy the message below and send it to lifelife@commwave.co.kr.';
        status.textContent = note + '\n\n' + bodyLines.join('\n');
        status.classList.add('is-visible');
      }
    });
  }
})();
