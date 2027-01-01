(function () {
  const phone = window.matchMedia('(max-width: 767px)');
  const cards = document.querySelectorAll('#services .card');

  function setup() {
    cards.forEach(card => {
      const title = card.querySelector('h2');
      card.classList.add('collapsible');
      card.classList.remove('open');
      if (phone.matches) {
        title.setAttribute('role', 'button');
        title.setAttribute('tabindex', '0');
        title.setAttribute('aria-expanded', 'false');
      } else {
        ['role', 'tabindex', 'aria-expanded'].forEach(a => title.removeAttribute(a));
      }
    });
  }

  cards.forEach(card => {
    const title = card.querySelector('h2');
    function toggle() {
      if (!phone.matches) return;
      title.setAttribute('aria-expanded', card.classList.toggle('open'));
    }
    title.addEventListener('click', toggle);
    title.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });

  phone.addEventListener('change', setup);
  setup();
})();
