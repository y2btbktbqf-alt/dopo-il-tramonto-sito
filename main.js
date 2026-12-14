// Dopo il tramonto — menu mobile, finestre di approfondimento, comparsa allo scorrimento
(function () {
  document.documentElement.classList.add('js');

  // Menu su schermi piccoli
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav-principale');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
  }

  // Finestre di approfondimento: <button data-open="id"> apre <dialog id="id">
  var lastTrigger = null;

  function openModal(dialog, trigger) {
    if (!dialog || typeof dialog.showModal !== 'function') return;
    lastTrigger = trigger || null;
    dialog.showModal();
    document.body.classList.add('modal-open');
  }

  document.querySelectorAll('[data-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(document.getElementById(btn.getAttribute('data-open')), btn);
    });
  });

  document.querySelectorAll('dialog.modal').forEach(function (dialog) {
    dialog.querySelectorAll('[data-close]').forEach(function (btn) {
      btn.addEventListener('click', function () { dialog.close(); });
    });
    // Clic fuori dal riquadro chiude
    dialog.addEventListener('click', function (e) {
      if (e.target !== dialog) return;
      var r = dialog.getBoundingClientRect();
      var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) dialog.close();
    });
    dialog.addEventListener('close', function () {
      document.body.classList.remove('modal-open');
      if (lastTrigger) lastTrigger.focus();
    });
  });

  // Comparsa allo scorrimento
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (el.dataset.delay || 0) + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }
})();
