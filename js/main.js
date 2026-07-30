// Build spine tabs from sections
  const sections = Array.from(document.querySelectorAll('main > section'));
  const spineTabs = document.getElementById('spineTabs');
  const spineFill = document.getElementById('spineFill');
  const topbarFill = document.getElementById('topbarFill');
  const tabEls = [];

  sections.forEach((sec, i) => {
    const tab = document.createElement('a');
    tab.href = '#' + sec.id;
    tab.className = 'spine-tab';
    tab.textContent = sec.dataset.index;
    tab.title = sec.dataset.label;
    tab.style.top = ((i / (sections.length - 1)) * 92 + 4) + '%';
    spineTabs.appendChild(tab);
    tabEls.push({ tab, sec });
  });

  function updateProgress(){
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || document.body.scrollTop;
    const scrollH = doc.scrollHeight - doc.clientHeight;
    const pct = scrollH > 0 ? Math.min(100, (scrollTop / scrollH) * 100) : 0;
    spineFill.style.height = pct + '%';
    topbarFill.style.width = pct + '%';
  }

  function updateActive(){
    let current = sections[0];
    const trigger = window.innerHeight * 0.4;
    for (const sec of sections){
      const rect = sec.getBoundingClientRect();
      if (rect.top <= trigger) current = sec;
    }
    tabEls.forEach(({tab, sec}) => {
      tab.classList.toggle('active', sec === current);
    });
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking){
      requestAnimationFrame(() => {
        updateProgress();
        updateActive();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive:true });

  updateProgress();
  updateActive();

  // Reveal-on-scroll (staggered)
  const revealTargets = document.querySelectorAll(
    '#about .content > *, #experience .exp-item, #skills .skill-group, ' +
    '#projects .proj-item, #certs .cert-list li, #education .edu-item, ' +
    '#contact .content > *'
  );
  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = Math.min(i % 6, 5) * 60 + 'ms';
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  revealTargets.forEach(el => revealObserver.observe(el));

  // Typed rotating role text
  const roles = [
    'Front-end AI Engineer',
    'Data Analyst in training',
    'BS Computer Science Student',
    'Builder of small, real things'
  ];
  const typedEl = document.getElementById('typedRole');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (typedEl && !prefersReduced){
    let roleIndex = 0, charIndex = roles[0].length, deleting = true;
    const TYPE_SPEED = 42, DELETE_SPEED = 26, HOLD = 1800;

    function tick(){
      const current = roles[roleIndex];
      if (!deleting){
        charIndex++;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length){
          deleting = true;
          setTimeout(tick, HOLD);
          return;
        }
        setTimeout(tick, TYPE_SPEED);
      } else {
        charIndex--;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0){
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 260);
          return;
        }
        setTimeout(tick, DELETE_SPEED);
      }
    }
    setTimeout(tick, 900);
  }

  // Project accordion
  document.querySelectorAll('.proj-head').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.proj-item');
      const isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.proj-item').forEach(p => {
        p.classList.remove('is-open');
        p.querySelector('.proj-head').setAttribute('aria-expanded','false');
      });
      if (!isOpen){
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded','true');
      }
    });
  });
