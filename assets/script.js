/* Huỳnh Thị Ngọc Hồng · Portfolio interactions */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const IMG = 'assets/img/';

  /* ---------------- Project data (case studies) ---------------- */
  const PROJECTS = {
    doubleh: {
      eyebrow: 'Content & Affiliate',
      title: 'Kênh review DoubleH Rì Viu',
      pills: ['Founder · Content Creator', '12/2022 – 01/2024', 'TikTok · TikTok Shop'],
      kpis: [['3.000', 'đơn hàng bán được'], ['85,99 tr', 'doanh thu affiliate / 3 tháng'], ['8,34 tr', 'hoa hồng nhận được'], ['612K', 'view video cao nhất']],
      context: 'Tự xây dựng một kênh review sản phẩm từ con số 0, bán hàng qua tiếp thị liên kết (affiliate) trên TikTok Shop. Nội dung tập trung review, unboxing mỹ phẩm & đồ dùng.',
      did: [
        'Lên ý tưởng, quay và dựng video review, unboxing bằng CapCut',
        'Thiết kế và vận hành phòng livestream bán hàng',
        'Tạo content đa nền tảng để tăng engagement và tỷ lệ chuyển đổi',
      ],
      result: '<b>3.000 đơn hàng</b> · hơn <b>85 triệu đồng</b> doanh thu affiliate sau 3 tháng · <b>486</b> mặt hàng bán qua liên kết · video cao nhất <b>612K</b> lượt xem · 789 follower, 28,4K lượt thích.',
      ratio: { p: 9.7, label: 'Tỷ lệ hoa hồng / doanh thu', note: '8,34 tr hoa hồng trên 85,99 tr doanh thu liên kết' },
      gallery: [
        ['affiliate-data.jpg', 'Dữ liệu liên kết TikTok Shop của kênh @doubleh.r.viu', 'wide'],
        ['tiktok-doubleh.jpg', 'Trang hồ sơ kênh @doubleh.r.viu'],
        ['tiktok-chipp.jpg', 'Kênh review @chipp.rviu5'],
        ['tiktokshop-dashboard.jpg', 'Bảng điều khiển TikTok Shop'],
      ],
    },
    hoangnam: {
      eyebrow: 'Website & Owned media',
      title: 'Công ty TNHH Hoàng Nam Home',
      pills: ['07/2024 – 02/2025', 'Website · Fanpage · Zalo OA'],
      context: 'Doanh nghiệp phân phối thiết bị nhà bếp cần cập nhật thông tin sản phẩm trên website hoangnamhome.com và có kênh chăm sóc khách hàng trên Zalo.',
      did: [
        'Khởi tạo và quản lý Zalo Official Account của doanh nghiệp',
        'Đăng và tối ưu sản phẩm cho website, gồm các thương hiệu Kaff, Kocher, GrandX, Eurosun',
        'Sản xuất content và phân phối trên website',
        'Quản trị website và fanpage',
      ],
      result: 'Mô tả sản phẩm của <b>4 thương hiệu</b> được cập nhật lên website, có <b>biên bản nghiệm thu công việc marketing</b> của dự án.',
      gallery: [
        ['hnh-nghiem-thu.png', 'Biên bản nghiệm thu công việc marketing', 'wide'],
        ['hnh-editor.jpg', 'Đăng sản phẩm bếp gas GrandX GX GS286 trên website'],
        ['hnh-web.jpg', 'Cập nhật mô tả ngắn sản phẩm'],
      ],
    },
    shopee: {
      eyebrow: 'Thương mại điện tử',
      title: 'E-commerce Specialist · Shopee',
      pills: ['01/2023 – 03/2024', 'Tiệm Tạp Hoá Cô Trinh', 'Shopee'],
      context: 'Shop bán hàng trên Shopee cần người livestream bán hàng và chăm sóc khách hàng online.',
      did: [
        'Livestream bán hàng online trên Shopee',
        'Tư vấn và chăm sóc khách hàng online đa nền tảng',
        'Theo dõi đơn hàng, giải đáp thắc mắc của khách',
      ],
      result: 'Tỷ lệ phản hồi chat của shop đạt <b>96,8%</b>, vượt chỉ tiêu 80% của Shopee.',
      gallery: [
        ['shopee-rate.jpg', 'Tỷ lệ phản hồi chat 96,8%', 'wide'],
        ['shopee-chat.jpg', 'Tư vấn khách hàng qua Shopee Chat', 'wide'],
      ],
    },
    klp: {
      eyebrow: 'Website thương mại điện tử',
      title: 'Khôi phục website Điện máy KLP',
      pills: ['Dự án website', 'WordPress'],
      context: 'Website thương mại điện tử Điện máy KLP cần được khôi phục nội dung.',
      did: [
        'Tham gia vào dự án khôi phục website',
        'Hỗ trợ khôi phục bài viết, hình ảnh và link sản phẩm',
      ],
      result: 'Bài viết, hình ảnh và link sản phẩm trên website <b>Điện máy KLP</b> được khôi phục.',
      gallery: [
        ['klp-site.jpg', 'Website Điện máy KLP', 'wide'],
        ['klp-notice.jpg', 'Khôi phục bài thông báo đổi tên sản phẩm'],
      ],
    },
    coupletx: {
      eyebrow: 'Bán hàng trực tiếp',
      title: 'Công ty TNHH COUPLE TX',
      pills: ['Sales Executive', '10/2024 – 04/2025', 'Trung tâm thương mại'],
      context: 'Cửa hàng thời trang, giày dép tại trung tâm thương mại.',
      did: [
        'Tư vấn và bán hàng trực tiếp tại trung tâm thương mại',
        'Học hỏi kỹ năng giao tiếp và chăm sóc khách hàng',
      ],
      result: 'Đạt danh hiệu <b>Nhân viên bán hàng xuất sắc của tháng</b>.',
      gallery: [
        ['ctx-store.jpg', 'Tư vấn khách hàng tại cửa hàng'],
        ['ctx-post.jpg', 'Bài đăng fanpage cửa hàng'],
        ['ctx-gift.jpg', 'Phiếu quà tặng khen thưởng'],
      ],
    },
  };
  const ORDER = Object.keys(PROJECTS);

  /* ---------------- Nav: scroll state, progress, spy ---------------- */
  const nav = $('#nav'), progress = $('#progress'), totop = $('#totop');
  const spyLinks = $$('[data-spy]');
  const sections = spyLinks.map(a => $(a.getAttribute('href')));
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('is-scrolled', y > 40);
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    totop.classList.toggle('is-show', y > 700);
    let cur = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.35) cur = i; });
    spyLinks.forEach((a, i) => a.classList.toggle('is-active', i === cur));
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  totop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* Mobile menu */
  const burger = $('#burger'), links = $('#navLinks');
  const setMenu = open => {
    burger.classList.toggle('is-open', open);
    links.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.classList.toggle('lock', open);
  };
  burger.addEventListener('click', () => setMenu(!links.classList.contains('is-open')));
  $$('a', links).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------------- Reveal + counters ---------------- */
  const fmt = (n, dot) => dot ? n.toLocaleString('vi-VN') : String(n);
  const countUp = el => {
    const end = +el.dataset.count, dot = el.dataset.format === 'dot', t0 = performance.now(), dur = 1600;
    const step = t => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(Math.round(end * e), dot);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add('is-in');
      $$('[data-count]', el).concat(el.matches('[data-count]') ? [el] : []).forEach(countUp);
      io.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 70 + 'ms';
    io.observe(el);
  });

  /* ---------------- Typed role ---------------- */
  const roles = ['Content Marketing', 'Livestream bán hàng', 'TikTok Shop Affiliate', 'E-commerce', 'Social Media'];
  const typed = $('#typed');
  let ri = 0, ci = roles[0].length, del = true;
  const tick = () => {
    const w = roles[ri];
    ci += del ? -1 : 1;
    typed.textContent = w.slice(0, ci);
    let wait = del ? 45 : 85;
    if (!del && ci === w.length) { del = true; wait = 1800; }
    else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; wait = 300; }
    setTimeout(tick, wait);
  };
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(tick, 2200);

  /* ---------------- Photo tilt ---------------- */
  const tilt = $('#tilt');
  if (tilt && matchMedia('(hover:hover)').matches) {
    const hero = $('.hero');
    hero.addEventListener('mousemove', e => {
      const r = tilt.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / innerWidth;
      const y = (e.clientY - (r.top + r.height / 2)) / innerHeight;
      tilt.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
    });
    hero.addEventListener('mouseleave', () => tilt.style.transform = '');
  }

  /* ---------------- Skill tabs ---------------- */
  $$('.skill-tab').forEach(tab => tab.addEventListener('click', () => {
    $$('.skill-tab').forEach(t => { t.classList.toggle('is-active', t === tab); t.setAttribute('aria-selected', t === tab); });
    $$('.skill-panel').forEach(p => p.classList.toggle('is-active', p.dataset.panel === tab.dataset.tab));
  }));

  /* ---------------- Project filter ---------------- */
  $$('.filter').forEach(btn => btn.addEventListener('click', () => {
    $$('.filter').forEach(b => b.classList.toggle('is-active', b === btn));
    const f = btn.dataset.filter;
    $$('#projects [data-cat]').forEach(card => {
      const show = f === 'all' || card.dataset.cat === f;
      card.classList.toggle('is-hidden', !show);
      if (show) { card.classList.add('is-in'); card.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 400, easing: 'ease-out' }); }
    });
  }));

  /* ---------------- Timeline accordion ---------------- */
  $$('.tl__head').forEach(h => h.addEventListener('click', () => {
    const li = h.parentElement, open = !li.classList.contains('is-open');
    li.classList.toggle('is-open', open);
    h.setAttribute('aria-expanded', open);
  }));

  /* ---------------- Lightbox ---------------- */
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  let lbList = [], lbIdx = 0;
  const lbShow = () => {
    const [src, cap] = lbList[lbIdx];
    lbImg.src = src; lbImg.alt = cap; lbCap.textContent = `${cap}  ·  ${lbIdx + 1}/${lbList.length}`;
    lbImg.style.animation = 'none'; lbImg.offsetHeight; lbImg.style.animation = '';
  };
  const openLightbox = (list, idx) => {
    lbList = list; lbIdx = idx;
    lb.classList.toggle('single', list.length < 2);
    lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
    lbShow();
  };
  const closeLightbox = () => {
    lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true');
    if (!modal.classList.contains('is-open')) document.body.classList.remove('lock');
  };
  const lbMove = d => { lbIdx = (lbIdx + d + lbList.length) % lbList.length; lbShow(); };
  $('#lbPrev').addEventListener('click', () => lbMove(-1));
  $('#lbNext').addEventListener('click', () => lbMove(1));
  $('[data-lbclose]').addEventListener('click', closeLightbox);
  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-lightbox]');
    if (!t) return;
    e.preventDefault(); e.stopPropagation();
    const group = $$(`[data-lightbox="${t.dataset.lightbox}"]`, t.closest('.modal__content') || document);
    openLightbox(group.map(g => [g.dataset.src, g.dataset.caption]), group.indexOf(t));
  });

  /* Swipe support */
  let sx = null;
  lb.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  lb.addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) lbMove(dx < 0 ? 1 : -1);
    sx = null;
  });

  /* ---------------- Case-study modal ---------------- */
  const modal = $('#modal'), mc = $('#modalContent');
  let curKey = null, lastFocus = null;
  const esc = s => s;
  const render = key => {
    const p = PROJECTS[key];
    const kpis = p.kpis ? `<div class="m-kpis">${p.kpis.map(([b, s]) => `<div><b>${b}</b><small>${s}</small></div>`).join('')}</div>` : '';
    const ratio = p.ratio ? `<div class="ratio"><div class="gpa__ring" style="--p:${p.ratio.p}"><span>${String(p.ratio.p).replace('.', ',')}%</span></div><div><b>${p.ratio.label}</b><br><small>${p.ratio.note}</small></div></div>` : '';
    mc.innerHTML = `
      <div class="m-hero">
        <p class="eyebrow eyebrow--sand">${esc(p.eyebrow)}</p>
        <h2 id="mTitle">${esc(p.title)}</h2>
        <div class="pills">${p.pills.map(x => `<span class="pill">${x}</span>`).join('')}</div>
        ${kpis}
      </div>
      <div class="m-body">
        <div>
          <div class="m-block"><h4>Bối cảnh</h4><p>${p.context}</p></div>
          <div class="m-block"><h4>Tôi đã làm</h4><ul class="bullets">${p.did.map(d => `<li>${d}</li>`).join('')}</ul></div>
          <div class="m-result"><h4>Kết quả</h4><p>${p.result}</p></div>
          ${ratio}
        </div>
        <div class="m-gallery">
          ${p.gallery.map(([src, cap, cls]) => `
            <button class="${cls || ''}" data-lightbox="m-${key}" data-src="${IMG + src}" data-caption="${cap}">
              <img src="${IMG + src}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption>
            </button>`).join('')}
        </div>
      </div>`;
    mc.scrollTop = 0;
    curKey = key;
  };
  const openModal = key => {
    if (!PROJECTS[key]) return;
    lastFocus = document.activeElement;
    render(key);
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
    setTimeout(() => $('.modal__close', modal).focus(), 50);
  };
  const closeModal = () => {
    modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock');
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  };
  const step = d => render(ORDER[(ORDER.indexOf(curKey) + d + ORDER.length) % ORDER.length]);
  $('#mPrev').addEventListener('click', () => step(-1));
  $('#mNext').addEventListener('click', () => step(1));
  $$('[data-close]', modal).forEach(b => b.addEventListener('click', closeModal));

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-open]');
    if (!t || e.target.closest('[data-lightbox]')) return;
    e.preventDefault();
    openModal(t.dataset.open);
  });
  $$('.pcard').forEach(c => c.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(c.dataset.open); }
  }));

  /* Keyboard */
  document.addEventListener('keydown', e => {
    if (lb.classList.contains('is-open')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lbMove(-1);
      if (e.key === 'ArrowRight') lbMove(1);
    } else if (modal.classList.contains('is-open')) {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    } else if (e.key === 'Escape' && links.classList.contains('is-open')) setMenu(false);
  });

  /* ---------------- Toast + copy ---------------- */
  const toast = $('#toast');
  let tt;
  const showToast = msg => {
    toast.textContent = msg; toast.classList.add('is-show');
    clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('is-show'), 2400);
  };
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const v = b.dataset.copy;
    try { await navigator.clipboard.writeText(v); }
    catch {
      const ta = Object.assign(document.createElement('textarea'), { value: v });
      document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    showToast(`Đã sao chép: ${v}`);
  }));

  /* ---------------- Contact form → mailto ---------------- */
  const form = $('#contactForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    $$('[required]', form).forEach(inp => {
      const bad = !inp.value.trim() || (inp.type === 'email' && !/^\S+@\S+\.\S+$/.test(inp.value));
      inp.closest('.field').classList.toggle('is-error', bad);
      if (bad && ok) { inp.focus(); ok = false; }
    });
    if (!ok) { showToast('Vui lòng điền đầy đủ các trường bắt buộc'); return; }
    const d = Object.fromEntries(new FormData(form));
    const subject = `[${d.topic}] Liên hệ từ ${d.name}`;
    const body = `${d.message}\n\n—\nNgười gửi: ${d.name}\nEmail: ${d.email}`;
    location.href = `mailto:honghuynh.work@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showToast('Đang mở ứng dụng email…');
  });
  $$('[required]', form).forEach(inp => inp.addEventListener('input', () => inp.closest('.field').classList.remove('is-error')));
})();

/* =========================================================
   HERO · animated background
   ========================================================= */
(() => {
const initScene = (hero, startOnView) => {
  if (!hero) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* ---- Split title into letters ---- */
  let i = 0;
  hero.querySelectorAll('[data-split]').forEach(line => {
    const text = line.textContent;
    line.textContent = '';
    line.setAttribute('aria-hidden', 'true');
    [...text].forEach(ch => {
      const s = document.createElement('span');
      s.className = 'char';
      s.textContent = ch === ' ' ? ' ' : ch;
      s.style.setProperty('--i', i++);
      line.appendChild(s);
    });
  });
  if (!startOnView) {
    requestAnimationFrame(() => setTimeout(() => hero.classList.add('is-ready'), 80));
  } else {
    const once = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      hero.classList.add('is-ready');
      setTimeout(() => hero.classList.add('is-touched'), 12000);
      once.disconnect();
    }, { threshold: 0.3 });
    once.observe(hero);
  }

  /* ---- Canvas particle network ---- */
  const cv = hero.querySelector('canvas.hero__canvas');
  const ctx = cv.getContext('2d');
  const TEAL = '46,139,135', SAND = '233,201,160', WHITE = '255,255,255';
  let W = 0, H = 0, DPR = 1, parts = [], waves = [];
  const mouse = { x: -9999, y: -9999, active: false };

  const resize = () => {
    const r = hero.getBoundingClientRect();
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = W * DPR; cv.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const n = Math.round(Math.min(110, Math.max(36, (W * H) / 14000)));
    parts = Array.from({ length: n }, () => {
      const r = Math.random();
      return {
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
        r: 1 + Math.random() * 1.8,
        c: r < .18 ? SAND : r < .55 ? TEAL : WHITE,
        tw: Math.random() * Math.PI * 2,
      };
    });
  };

  const LINK = 130, MOUSE_R = 170;
  const frame = () => {
    ctx.clearRect(0, 0, W, H);

    // shock-waves
    waves = waves.filter(w => w.r < w.max);
    waves.forEach(w => {
      w.r += 7;
      const a = 1 - w.r / w.max;
      ctx.beginPath(); ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${SAND},${a * .55})`; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.beginPath(); ctx.arc(w.x, w.y, w.r * .7, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${TEAL},${a * .45})`; ctx.lineWidth = 1; ctx.stroke();
    });

    for (const p of parts) {
      // mouse attraction (gentle) + wave push
      if (mouse.active) {
        const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy);
        if (d < MOUSE_R && d > 1) { p.vx += dx / d * .012; p.vy += dy / d * .012; }
      }
      for (const w of waves) {
        const dx = p.x - w.x, dy = p.y - w.y, d = Math.hypot(dx, dy);
        if (Math.abs(d - w.r) < 30 && d > 1) { p.vx += dx / d * .9; p.vy += dy / d * .9; }
      }
      p.vx *= .985; p.vy *= .985;
      const sp = Math.hypot(p.vx, p.vy);
      if (sp < .12) { p.vx += (Math.random() - .5) * .04; p.vy += (Math.random() - .5) * .04; }
      p.x += p.vx; p.y += p.vy;
      if (p.x < -20) p.x = W + 20; else if (p.x > W + 20) p.x = -20;
      if (p.y < -20) p.y = H + 20; else if (p.y > H + 20) p.y = -20;
      p.tw += .03;
    }

    // links
    for (let a = 0; a < parts.length; a++) {
      const p = parts[a];
      for (let b = a + 1; b < parts.length; b++) {
        const q = parts[b], dx = p.x - q.x, dy = p.y - q.y, d2 = dx * dx + dy * dy;
        if (d2 < LINK * LINK) {
          const al = (1 - Math.sqrt(d2) / LINK) * .22;
          ctx.strokeStyle = `rgba(${TEAL},${al})`; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      if (mouse.active) {
        const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (d < MOUSE_R) {
          ctx.strokeStyle = `rgba(${SAND},${(1 - d / MOUSE_R) * .5})`; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
    }

    // dots
    for (const p of parts) {
      const a = .45 + Math.sin(p.tw) * .3;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.c},${a})`; ctx.fill();
      if (p.c === SAND) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2); ctx.fillStyle = `rgba(${SAND},${a * .12})`; ctx.fill(); }
    }

    if (mouse.active) {
      ctx.beginPath(); ctx.arc(mouse.x, mouse.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${SAND},.9)`; ctx.fill();
    }
  };

  let running = false, raf = 0;
  const loop = () => { frame(); raf = requestAnimationFrame(loop); };
  const start = () => { if (!running && !reduce) { running = true; loop(); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  resize();
  if (reduce) frame(); else start();
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { resize(); if (reduce) frame(); }, 150); });
  new IntersectionObserver(([e]) => e.isIntersecting ? start() : stop()).observe(hero);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());

  /* ---- Pointer: spotlight, parallax, canvas mouse ---- */
  const layers = [...hero.querySelectorAll('[data-depth]')];
  let tx = 0, ty = 0, pending = false;
  const applyParallax = () => {
    layers.forEach(l => { const d = +l.dataset.depth; l.style.translate = `${tx * d}px ${ty * d}px`; });
    pending = false;
  };
  const onMove = (x, y) => {
    const r = hero.getBoundingClientRect();
    mouse.x = x - r.left; mouse.y = y - r.top; mouse.active = true;
    hero.style.setProperty('--sx', mouse.x + 'px');
    hero.style.setProperty('--sy', mouse.y + 'px');
    tx = (mouse.x / r.width - .5) * 2; ty = (mouse.y / r.height - .5) * 2;
    if (!pending) { pending = true; requestAnimationFrame(applyParallax); }
  };
  if (finePointer) {
    hero.addEventListener('mousemove', e => { onMove(e.clientX, e.clientY); hero.classList.add('is-hover'); });
    hero.addEventListener('mouseleave', () => {
      mouse.active = false; hero.classList.remove('is-hover');
      tx = ty = 0; applyParallax();
    });
  }

  /* ---- Click / tap on background → shock-wave ---- */
  hero.addEventListener('pointerdown', e => {
    if (e.target.closest('a,button,input,textarea,label,form,.ccard,.photo-frame,.float-card')) return;
    const r = hero.getBoundingClientRect();
    waves.push({ x: e.clientX - r.left, y: e.clientY - r.top, r: 0, max: Math.max(W, H) * .45 });
    if (waves.length > 5) waves.shift();
    hero.classList.add('is-touched');
    if (reduce) frame();
  });
  if (!startOnView) setTimeout(() => hero.classList.add('is-touched'), 12000);
};

initScene(document.getElementById('hero'), false);
initScene(document.getElementById('contact'), true);
})();
