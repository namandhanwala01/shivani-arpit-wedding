(() => {
  'use strict';

  const VENUE = 'Hotel VS Imperial, Akola, Maharashtra';

  // Exact wedding events (no invented timings or dress requirements)
  const EVENTS = [
    {
      id: 'carnival',
      title: 'Carnival',
      date: '15 February 2027',
      time: '10:00 AM',
      art: 'assets/images/carnival.png',
      themeCard: 'cream',
      desc: 'A sunlit morning of joyful laughter, vibrant drapes, and festive celebrations.',
      paletteLabel: 'Visual Palette: Marigold, Blush & Sage',
      paletteDots: ['#E69F24', '#D8A7B1', '#6E7F65'],
      calStart: '20270215T100000',
      calEnd: '20270215T130000',
      calTitle: "Shivani & Arpit's Wedding — Carnival",
      calDetails: 'Morning Carnival celebration at Hotel VS Imperial.'
    },
    {
      id: 'mayra',
      title: 'Mayra',
      date: '15 February 2027',
      time: '3:00 PM',
      art: 'assets/images/mayra.png',
      themeCard: 'cream',
      desc: 'Heartfelt family traditions, blessings, and warm afternoon festivities.',
      paletteLabel: 'Visual Palette: Kumkum, Gold & Ivory',
      paletteDots: ['#B23A3A', '#C5A059', '#FBF5E6'],
      calStart: '20270215T150000',
      calEnd: '20270215T173000',
      calTitle: "Shivani & Arpit's Wedding — Mayra",
      calDetails: 'Traditional Mayra ceremony at Hotel VS Imperial.'
    },
    {
      id: 'sangeet',
      title: 'Sangeet Night',
      date: '15 February 2027',
      time: '7:00 PM',
      art: 'assets/images/sangeet.jpg',
      themeCard: 'emerald',
      desc: 'An enchanting evening of music, dance, and sparkling celebration under chandeliers.',
      paletteLabel: 'Visual Palette: Emerald, Champagne & Ivory',
      paletteDots: ['#183024', '#D4AF37', '#FBF5E6'],
      calStart: '20270215T190000',
      calEnd: '20270215T230000',
      calTitle: "Shivani & Arpit's Wedding — Sangeet Night",
      calDetails: 'Evening Sangeet celebration at Hotel VS Imperial.'
    },
    {
      id: 'vivah',
      title: 'Shubh Vivah',
      date: '16 February 2027',
      time: 'Morning (Time to be announced)',
      art: 'assets/images/vivah.png',
      themeCard: 'cream',
      desc: 'The sacred wedding ceremony uniting Shivani & Arpit in timeless grace.',
      paletteLabel: 'Visual Palette: Ivory, Dusty Rose & Gold',
      paletteDots: ['#FBF5E6', '#D8A7B1', '#C5A059'],
      calStart: '20270216',
      calEnd: '20270217',
      calTitle: "Shivani & Arpit's Wedding — Shubh Vivah (Morning)",
      calDetails: 'Shubh Vivah wedding ceremony (Morning, exact time to be announced) at Hotel VS Imperial.'
    },
    {
      id: 'varmala',
      title: 'Varmala & Pheras',
      date: '16 February 2027',
      time: 'During wedding ceremony',
      art: 'assets/images/varmala.png',
      themeCard: 'cream',
      desc: 'The exchange of floral garlands and seven sacred steps around the holy fire.',
      paletteLabel: 'Visual Palette: Crimson Rose, Mogra & Gold',
      paletteDots: ['#A93E47', '#F7F1E3', '#C5A059'],
      calStart: '20270216',
      calEnd: '20270217',
      calTitle: "Shivani & Arpit's Wedding — Varmala & Sacred Pheras",
      calDetails: 'Varmala and Sacred Pheras during the wedding ceremony at Hotel VS Imperial.'
    },
    {
      id: 'reception',
      title: 'Grand Reception',
      date: '16 February 2027',
      time: '8:00 PM',
      art: 'assets/images/reception.jpg',
      themeCard: 'maroon',
      desc: 'A royal evening of celebration, warmth, and togetherness as newlyweds.',
      paletteLabel: 'Visual Palette: Deep Forest, Gold & Pearl',
      paletteDots: ['#183024', '#D4AF37', '#F3E9D2'],
      calStart: '20270216T200000',
      calEnd: '20270216T235900',
      calTitle: "Shivani & Arpit's Wedding — Grand Reception",
      calDetails: 'Grand Wedding Reception at Hotel VS Imperial.'
    }
  ];

  const CALENDAR_ITEMS = [
    EVENTS[0],
    EVENTS[1],
    EVENTS[2],
    EVENTS[3], // Shubh Vivah (all-day date, no invented hour)
    EVENTS[5]
  ];

  function buildGoogleCalendarUrl(ev) {
    const base = 'https://calendar.google.com/calendar/render?action=TEMPLATE';
    const params = new URLSearchParams({
      text: ev.calTitle,
      dates: `${ev.calStart}/${ev.calEnd}`,
      details: ev.calDetails,
      location: VENUE
    });
    return `${base}&${params.toString()}`;
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  // 1. Word-by-word Shloka reveal
  const shlokaContainer = document.getElementById('shloka-words');
  const shlokaText = 'With the blessings of Lord Ganesha, may this sacred union be showered with eternal grace, harmony, and joy.';
  shlokaText.split(' ').forEach((word, i) => {
    const span = document.createElement('span');
    span.className = 'shloka-word';
    span.textContent = word;
    span.style.transitionDelay = `${i * 110}ms`;
    shlokaContainer.appendChild(span);
  });

  // 2. Scroll Reveal Observer
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        if (entry.target.id === 'sec-ganesh') {
          shlokaContainer.querySelectorAll('.shloka-word').forEach((w) => w.classList.add('visible'));
        }
      }
    });
  }, { threshold: 0.16 });

  document.querySelectorAll('.reveal-on-scroll').forEach((el) => revealObserver.observe(el));

  // 3. Music Controller with Smooth Fade-in / Fade-out
  const audio = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-toggle');
  let fadeTimer = null;
  let isPlaying = false;

  function fadeAudio(targetVol, durationMs, onDone) {
    clearInterval(fadeTimer);
    const startVol = audio.volume;
    const steps = 20;
    const stepTime = durationMs / steps;
    let current = 0;
    fadeTimer = setInterval(() => {
      current += 1;
      const ratio = current / steps;
      audio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * ratio));
      if (current >= steps) {
        clearInterval(fadeTimer);
        if (onDone) onDone();
      }
    }, stepTime);
  }

  function startMusic() {
    if (isPlaying) return;
    audio.volume = 0;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(() => {
        isPlaying = true;
        musicBtn.classList.add('is-playing');
        musicBtn.setAttribute('aria-pressed', 'true');
        fadeAudio(0.45, 1400);
      }).catch(() => {
        // Browser blocked autoplay; user can click Music toggle directly
      });
    }
  }

  function stopMusic() {
    if (!isPlaying) return;
    isPlaying = false;
    musicBtn.classList.remove('is-playing');
    musicBtn.setAttribute('aria-pressed', 'false');
    fadeAudio(0, 700, () => audio.pause());
  }

  musicBtn.addEventListener('click', () => {
    if (isPlaying) stopMusic();
    else startMusic();
  });

  // 4. Falling Rose & Lotus Petals Canvas (~7s burst on scroll tap)
  const canvas = document.getElementById('petals-canvas');
  const ctx = canvas.getContext('2d');
  let petals = [];
  let petalsAnimId = null;
  let petalsStopAt = 0;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function createPetal(initialVisible = false) {
    const isLotus = Math.random() > 0.45;
    return {
      x: Math.random() * canvas.width,
      y: initialVisible ? Math.random() * (canvas.height * 0.55) : -20 - Math.random() * 60,
      size: 7 + Math.random() * 8,
      vy: 1.5 + Math.random() * 1.9,
      vx: -0.7 + Math.random() * 1.4,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.05,
      swayPhase: Math.random() * Math.PI * 2,
      color: isLotus ? 'rgba(232, 168, 184, 0.85)' : 'rgba(196, 108, 122, 0.82)',
      highlight: isLotus ? 'rgba(255, 232, 238, 0.65)' : 'rgba(244, 180, 190, 0.55)'
    };
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.4, p.size * 0.75, p.size * 0.7, 0, p.size);
    ctx.bezierCurveTo(-p.size * 0.75, p.size * 0.7, -p.size * 0.85, -p.size * 0.4, 0, -p.size);
    ctx.fillStyle = p.color;
    ctx.fill();
    ctx.fillStyle = p.highlight;
    ctx.beginPath();
    ctx.ellipse(-p.size * 0.15, -p.size * 0.1, p.size * 0.25, p.size * 0.55, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function animatePetals() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const now = performance.now();
    petals.forEach((p) => {
      p.swayPhase += 0.03;
      p.x += p.vx + Math.sin(p.swayPhase) * 0.6;
      p.y += p.vy;
      p.rot += p.vrot;
      drawPetal(p);
    });

    petals = petals.filter((p) => p.y < canvas.height + 30);
    if (now < petalsStopAt && petals.length < 48) {
      petals.push(createPetal(false));
    }

    if (petals.length > 0 || now < petalsStopAt) {
      petalsAnimId = requestAnimationFrame(animatePetals);
    } else {
      petalsAnimId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function triggerPetalsBurst() {
    // Immediate petals already visible on screen + 7 seconds of continuous drift
    for (let i = 0; i < 24; i++) {
      petals.push(createPetal(true));
    }
    petalsStopAt = performance.now() + 7000;
    if (!petalsAnimId) animatePetals();
  }

  // 5. Scroll Unroll Interaction
  const scrollWidget = document.getElementById('scroll-widget');
  const unrollBtn = document.getElementById('unroll-btn');
  const scrollBody = document.getElementById('scroll-body');

  unrollBtn.addEventListener('click', () => {
    const isOpen = scrollWidget.classList.toggle('is-open');
    unrollBtn.setAttribute('aria-expanded', String(isOpen));
    scrollBody.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen) {
      triggerPetalsBurst();
      startMusic();
    }
  });

  // 6. Live Wedding Countdown to 16 Feb 2027
  const targetDate = new Date('2027-02-16T00:00:00+05:30').getTime();
  function updateCountdown() {
    const diff = Math.max(0, targetDate - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);
    document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
    document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 7. Swipeable Events Carousel & Modal
  const track = document.getElementById('events-track');
  const dotsWrap = document.getElementById('ev-dots');
  const modal = document.getElementById('event-modal');
  const modalCard = document.getElementById('modal-card');

  EVENTS.forEach((ev, idx) => {
    const slide = document.createElement('div');
    slide.className = 'event-slide';

    const card = document.createElement('article');
    card.className = `event-card event-card--${ev.themeCard}`;
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${ev.title}, ${ev.date}, ${ev.time}. Tap to expand.`);

    card.innerHTML = `
      <div class="event-art-box">
        <img src="${ev.art}" alt="${ev.title} artwork" />
      </div>
      <p class="event-date">${ev.date}</p>
      <h3 class="event-name">${ev.title}</h3>
      <p class="event-time">${ev.time}</p>
      <p class="event-desc">${ev.desc}</p>
    `;

    card.addEventListener('click', () => openEventModal(ev));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEventModal(ev);
      }
    });

    const themePill = document.createElement('div');
    themePill.className = 'theme-pill';
    themePill.innerHTML = `
      <span>${ev.paletteLabel}</span>
      <span class="theme-dots">
        ${ev.paletteDots.map((c) => `<span class="theme-dot" style="background:${c}"></span>`).join('')}
      </span>
    `;

    slide.appendChild(card);
    slide.appendChild(themePill);
    track.appendChild(slide);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `c-dot ${idx === 0 ? 'active' : ''}`;
    dot.setAttribute('aria-label', `Go to ${ev.title}`);
    dot.addEventListener('click', () => scrollToSlide(idx));
    dotsWrap.appendChild(dot);
  });

  function scrollToSlide(idx) {
    const slideWidth = track.clientWidth;
    track.scrollTo({ left: idx * slideWidth, behavior: 'smooth' });
  }

  let currentSlide = 0;
  track.addEventListener('scroll', () => {
    const idx = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    if (idx !== currentSlide) {
      currentSlide = idx;
      dotsWrap.querySelectorAll('.c-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
    }
  });

  document.getElementById('ev-prev').addEventListener('click', () => {
    scrollToSlide(Math.max(0, currentSlide - 1));
  });
  document.getElementById('ev-next').addEventListener('click', () => {
    scrollToSlide(Math.min(EVENTS.length - 1, currentSlide + 1));
  });

  function openEventModal(ev) {
    const modalThemeClass = ev.themeCard === 'emerald' ? 'modal-card--emerald' : (ev.themeCard === 'maroon' ? 'modal-card--maroon' : '');
    modalCard.className = `modal-card ${modalThemeClass}`.trim();
    document.getElementById('modal-event-img').src = ev.art;
    document.getElementById('modal-event-img').alt = ev.title;
    document.getElementById('modal-event-date').textContent = ev.date;
    document.getElementById('modal-event-title').textContent = ev.title;
    document.getElementById('modal-event-time').textContent = ev.time;
    document.getElementById('modal-event-desc').textContent = ev.desc;
    document.getElementById('modal-event-theme').innerHTML = `
      <span class="theme-pill">
        <span>${ev.paletteLabel}</span>
        <span class="theme-dots">${ev.paletteDots.map((c) => `<span class="theme-dot" style="background:${c}"></span>`).join('')}</span>
      </span>
    `;
    document.getElementById('modal-cal-link').href = buildGoogleCalendarUrl(ev);
    modal.hidden = false;
  }

  document.getElementById('modal-close').addEventListener('click', () => { modal.hidden = true; });
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });

  // 8. Google Calendar Modal
  const calModal = document.getElementById('calendar-modal');
  const calList = document.getElementById('cal-list');
  CALENDAR_ITEMS.forEach((ev) => {
    const a = document.createElement('a');
    a.className = 'cal-item';
    a.href = buildGoogleCalendarUrl(ev);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.innerHTML = `
      <div>
        <div class="cal-item-title">${ev.title}</div>
        <div class="cal-item-meta">${ev.date} &bull; ${ev.time}</div>
      </div>
      <span class="cal-item-cta">+ Add</span>
    `;
    calList.appendChild(a);
  });

  function openCalendarModal() { calModal.hidden = false; }
  document.getElementById('open-calendar-modal-btn').addEventListener('click', openCalendarModal);
  document.getElementById('calendar-drawer-trigger').addEventListener('click', openCalendarModal);
  document.getElementById('cal-modal-close').addEventListener('click', () => { calModal.hidden = true; });
  calModal.addEventListener('click', (e) => { if (e.target === calModal) calModal.hidden = true; });

  // 9. Wishes Section (No RSVP, No invented WhatsApp number)
  const STORAGE_KEY = 'shivani_arpit_wishes_v1';
  const defaultWishes = [
    { name: 'Warm Blessings', msg: 'Wishing Shivani & Arpit a lifetime of love, laughter, and togetherness!' },
    { name: 'With Love', msg: 'May Lord Ganesha bless your new journey with endless harmony and joy.' }
  ];

  function loadWishes() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) && saved.length ? saved : defaultWishes;
    } catch {
      return defaultWishes;
    }
  }

  function renderWishes() {
    const list = document.getElementById('wishes-list');
    list.innerHTML = '';
    loadWishes().forEach((w) => {
      const div = document.createElement('div');
      div.className = 'wish-item';
      const p = document.createElement('p');
      p.className = 'wish-text';
      p.textContent = `"${w.msg}"`;
      const author = document.createElement('p');
      author.className = 'wish-author';
      author.textContent = w.name;
      div.appendChild(p);
      div.appendChild(author);
      list.appendChild(div);
    });
  }
  renderWishes();

  document.getElementById('wishes-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = document.getElementById('wish-name');
    const msgEl = document.getElementById('wish-msg');
    const name = nameEl.value.trim();
    const msg = msgEl.value.trim();
    if (!name || !msg) {
      showToast('Please enter your name and a blessing.');
      return;
    }
    const items = loadWishes();
    items.unshift({ name, msg });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, 20)));
    renderWishes();
    nameEl.value = '';
    msgEl.value = '';
    showToast('Your blessing has been added!');
  });

  document.getElementById('share-wish-btn').addEventListener('click', async () => {
    const name = document.getElementById('wish-name').value.trim();
    const msg = document.getElementById('wish-msg').value.trim();
    const shareText = msg
      ? `Heartfelt wedding wishes for Shivani & Arpit from ${name || 'a loved one'}: "${msg}" — Celebrating on 15–16 February 2027 at Hotel VS Imperial.`
      : `Warmest wedding wishes to Shivani & Arpit! Can't wait to celebrate on 15–16 February 2027 at Hotel VS Imperial.`;

    if (navigator.share) {
      try {
        await navigator.share({ title: 'Wedding Wishes for Shivani & Arpit', text: shareText });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      showToast('Wishes message copied to clipboard!');
    } catch {
      showToast('Ready to share: ' + shareText.slice(0, 50) + '...');
    }
  });

  // 10. Local Photo Preview (Honest client-side preview only)
  const photoInput = document.getElementById('photo-input');
  const photoGrid = document.getElementById('photo-preview-grid');
  photoInput.addEventListener('change', () => {
    const files = Array.from(photoInput.files || []).slice(0, 9);
    if (!files.length) return;
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const thumb = document.createElement('div');
        thumb.className = 'photo-thumb';
        thumb.innerHTML = `<img src="${ev.target.result}" alt="Selected wedding memory" /><span class="photo-tick" title="Preview ready">✓</span>`;
        photoGrid.appendChild(thumb);
      };
      reader.readAsDataURL(file);
    });
    showToast(`${files.length} photo(s) added to local preview.`);
  });
})();
