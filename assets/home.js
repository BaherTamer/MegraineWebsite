(() => {
  const levels = {
    mild: { name: 'Mild', number: 1, note: 'Your day goes on as usual.', ring: '#9AA3AE' },
    moderate: { name: 'Moderate', number: 2, note: 'Your day slows down. You skip some things.', ring: '#F2C46D' },
    severe: { name: 'Severe', number: 3, note: 'Your day stops. You need to lie down.', ring: '#8450D0' }
  };

  // Today demo
  const demo = document.querySelector('.demo');
  const tip = demo.querySelector('.tip');
  const logged = demo.querySelector('.logged');
  const remove = demo.querySelector('.remove');
  const orbs = demo.querySelectorAll('.orb');
  const infos = demo.querySelectorAll('.info');
  const picking = demo.querySelectorAll('.demo-pick');
  let openInfo = null;

  const showInfo = (level) => {
    openInfo = level;
    infos.forEach((b) => b.setAttribute('aria-expanded', String(b.dataset.level === level)));
    tip.hidden = !level;
    demo.querySelector('.hint').hidden = !!level;
    if (!level) return;
    // These are SVG elements, which have no hidden property, so set the attribute.
    tip.querySelectorAll('[data-shape]').forEach((s) => s.toggleAttribute('hidden', s.dataset.shape !== level));
    tip.querySelector('.tip-title').textContent = levels[level].name;
    tip.querySelector('.tip-level').textContent = `Level ${levels[level].number} of 3`;
    tip.querySelector('.tip-text').textContent = levels[level].note;
  };

  const log = (level) => {
    demo.dataset.logged = level;
    demo.style.setProperty('--ring', levels[level].ring);
    demo.querySelector('.orb-ring').style.setProperty('--ring', levels[level].ring);
    orbs.forEach((o) => {
      o.classList.toggle('chosen', o.dataset.level === level);
      o.disabled = true;
    });
    picking.forEach((el) => { el.hidden = true; });
    tip.hidden = true;
    logged.querySelector('.level').textContent = levels[level].name;
    logged.hidden = false;
    remove.hidden = false;
    remove.focus({ preventScroll: true });
  };

  const unlog = () => {
    delete demo.dataset.logged;
    orbs.forEach((o) => { o.classList.remove('chosen'); o.disabled = false; });
    logged.hidden = true;
    remove.hidden = true;
    picking.forEach((el) => { el.hidden = false; });
    showInfo(null);
    demo.querySelector('.orb').focus({ preventScroll: true });
  };

  orbs.forEach((o) => {
    o.setAttribute('aria-label', levels[o.dataset.level].name);
    o.addEventListener('click', () => log(o.dataset.level));
  });
  infos.forEach((b) => b.addEventListener('click', () => showInfo(openInfo === b.dataset.level ? null : b.dataset.level)));
  remove.addEventListener('click', unlog);

  // Sample year for History. A fixed seed draws the same year on every visit.
  const shapes = {
    mild: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="url(#gMild)"/></svg>',
    moderate: '<svg viewBox="0 0 24 24"><path d="M12 3.6L22 20.4H2Z" fill="url(#gModerate)" stroke="url(#gModerate)" stroke-width="2.6" stroke-linejoin="round"/></svg>',
    severe: '<svg viewBox="0 0 24 24"><rect x="1.5" y="1.5" width="21" height="21" rx="4" fill="url(#gSevere)"/></svg>'
  };
  let seed = 20261209;
  const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  document.querySelector('.year').innerHTML = names.map((name, m) => {
    const cells = [];
    for (let i = new Date(2026, m, 1).getDay(); i > 0; i--) cells.push('<span></span>');
    const length = new Date(2026, m + 1, 0).getDate();
    for (let d = 1; d <= length; d++) {
      let mark = '<span class="dot"></span>';
      // About one day in six is a migraine day; half of those are mild, a third moderate, the rest severe.
      if (random() < 0.17) {
        const r = random();
        mark = shapes[r < 0.5 ? 'mild' : r < 0.83 ? 'moderate' : 'severe'];
      }
      cells.push(`<span>${mark}</span>`);
    }
    return `<div class="month"><span>${name}</span><div class="days">${cells.join('')}</div></div>`;
  }).join('');
})();
