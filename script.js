// Efek untuk website CheeseBool

// 0. Pembuka logo: tirai terbuka lalu halaman tampil
// Selalu mulai dari paling atas, jangan ikut posisi gulir lama
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
function keAtas() {
  const akar = document.documentElement;
  akar.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  akar.style.scrollBehavior = '';
}
keAtas();
window.addEventListener('load', () => { if (document.documentElement.classList.contains('intro')) keAtas(); });
window.addEventListener('pageshow', (e) => { if (e.persisted) keAtas(); });

(function () {
  const pembuka = document.getElementById('pembuka');
  const akar = document.documentElement;
  const pelan = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function buka() {
    if (!pembuka || pembuka.classList.contains('selesai')) return;
    keAtas();
    pembuka.classList.add('selesai');
    akar.classList.remove('intro');
    keAtas();
    setTimeout(() => pembuka.remove(), 1800);
  }
  if (!pembuka) { akar.classList.remove('intro'); return; }
  setTimeout(buka, pelan ? 3000 : 100);
  pembuka.addEventListener('click', buka);
})();


// 1. Garis progres dan bayangan menu saat digulir
const progress = document.getElementById('progress');
const nav = document.querySelector('nav');
function saatScroll() {
  const maks = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (maks > 0 ? (window.scrollY / maks) * 100 : 0) + '%';
  nav.classList.toggle('scrolled', window.scrollY > 10);
}
window.addEventListener('scroll', saatScroll, { passive: true });
saatScroll();

// 2. Elemen muncul perlahan saat terlihat di layar
if ('IntersectionObserver' in window) {
  const pengamat = new IntersectionObserver((daftar) => {
    daftar.forEach((item) => {
      if (item.isIntersecting) {
        item.target.classList.add('tampil');
        pengamat.unobserve(item.target);
        setTimeout(() => { item.target.style.transitionDelay = ''; }, 1700);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('h2.display, .about-split img, .phase, .vm-card, .value, .product, .b2b, .adv-item, .person, .stat, .client, .c-card, .tarik-stage, .tarik-txt')
    .forEach((el) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (Array.from(el.parentNode.children).indexOf(el) % 5) * 90 + 'ms';
      pengamat.observe(el);
    });
}

// 3. Potongan keju melayang di halaman depan
const gerak = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const depan = document.getElementById('top');
[[4, 16, 46], [46, 12, 28], [93, 22, 60], [52, 82, 40], [2, 84, 32]].forEach(([x, y, ukuran], i) => {
  const keping = document.createElement('div');
  keping.className = 'keping';
  keping.style.cssText = `left:${x}%;top:${y}%;width:${ukuran}px;height:${ukuran * 0.7}px;animation-delay:-${i * 1.7}s`;
  depan.appendChild(keping);
});

// 4. Angka menghitung naik saat terlihat
if (gerak && 'IntersectionObserver' in window) {
  const hitung = new IntersectionObserver((daftar) => {
    daftar.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      hitung.unobserve(target);
      const teks = target.textContent.trim();
      const tujuan = Number(teks.replace(/\D/g, ''));
      const mulai = performance.now();
      (function langkah(waktu) {
        const p = Math.min(Math.max((waktu - mulai) / 1600, 0), 1);
        target.textContent = p < 1
          ? Math.round(tujuan * p).toLocaleString('id-ID')
          : teks;
        if (p < 1) requestAnimationFrame(langkah);
      })(mulai);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat .num').forEach((el) => hitung.observe(el));
}

// 5. Kartu produk miring mengikuti kursor
if (gerak && window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.product').forEach((kartu) => {
    kartu.addEventListener('mousemove', (e) => {
      const k = kartu.getBoundingClientRect();
      const x = (e.clientX - k.left) / k.width - 0.5;
      const y = (e.clientY - k.top) / k.height - 0.5;
      kartu.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-8px)`;
    });
    kartu.addEventListener('mouseleave', () => { kartu.style.transform = ''; });
  });
}

// 6. Cahaya emas mengikuti kursor
const bisaHover = window.matchMedia('(hover: hover)').matches;
if (gerak && bisaHover) {
  const cahaya = document.createElement('div');
  cahaya.id = 'cahaya';
  document.body.appendChild(cahaya);
  window.addEventListener('pointermove', (e) => {
    cahaya.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  }, { passive: true });
}

// 7. Foto hero bergeser halus mengikuti kursor
const foto = document.querySelector('.hero-photo');
if (foto && gerak && bisaHover) {
  depan.addEventListener('mousemove', (e) => {
    const k = depan.getBoundingClientRect();
    foto.style.setProperty('--px', ((e.clientX - k.left) / k.width - 0.5).toFixed(3));
    foto.style.setProperty('--py', ((e.clientY - k.top) / k.height - 0.5).toFixed(3));
  });
  depan.addEventListener('mouseleave', () => {
    foto.style.setProperty('--px', 0);
    foto.style.setProperty('--py', 0);
  });
}

// 8. Tombol magnetik dan semburan keju saat diklik
if (gerak && bisaHover) {
  document.querySelectorAll('.btn').forEach((b) => {
    b.addEventListener('mousemove', (e) => {
      const k = b.getBoundingClientRect();
      b.style.setProperty('--mx', ((e.clientX - k.left) / k.width - 0.5) * 12 + 'px');
      b.style.setProperty('--my', ((e.clientY - k.top) / k.height - 0.5) * 10 + 'px');
    });
    b.addEventListener('mouseleave', () => {
      b.style.setProperty('--mx', '0px');
      b.style.setProperty('--my', '0px');
    });
  });
}
if (gerak) {
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.btn')) return;
    for (let i = 0; i < 14; i++) {
      const s = document.createElement('i');
      const sudut = Math.random() * Math.PI * 2;
      const jarak = 50 + Math.random() * 90;
      s.className = 'serpih';
      s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${Math.cos(sudut) * jarak}px;--dy:${Math.sin(sudut) * jarak + 20}px;--r:${Math.random() * 540 - 270}deg`;
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 900);
    }
  });
}

// 9. Menu aktif mengikuti bagian yang sedang dilihat
if ('IntersectionObserver' in window) {
  const tautan = [...document.querySelectorAll('.navlinks a:not(.btn)')];
  const intai = new IntersectionObserver((daftar) => {
    daftar.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      tautan.forEach((a) => a.classList.toggle('aktif', a.getAttribute('href') === '#' + target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  tautan.forEach((a) => {
    const bagian = document.querySelector(a.getAttribute('href'));
    if (bagian) intai.observe(bagian);
  });
}

// 10. Pilih ukuran produk, tautan WhatsApp ikut berubah
document.querySelectorAll('.product').forEach((kartu) => {
  const tombol = kartu.querySelector('a.btn');
  const pilihan = [...kartu.querySelectorAll('.sizes span')];
  if (!tombol) return;
  const dasar = tombol.href.split('?')[0];
  const teks = new URL(tombol.href).searchParams.get('text');
  pilihan.forEach((p) => {
    p.tabIndex = 0;
    p.setAttribute('role', 'button');
    const pilih = () => {
      pilihan.forEach((o) => o.classList.toggle('aktif', o === p));
      tombol.href = `${dasar}?text=${encodeURIComponent(`${teks} ukuran ${p.textContent}`)}`;
      tombol.textContent = `Pesan ${p.textContent} via WhatsApp`;
    };
    p.addEventListener('click', pilih);
    p.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pilih(); }
    });
  });
});

// 11. Tarik keju: seret gumpalan, untaian menipis lalu putus
(function () {
  const svg = document.getElementById('tarikSvg');
  if (!svg) return;
  const gumpal = svg.querySelector('#gumpal');
  const jalur = svg.querySelector('#jalur');
  const elNilai = document.getElementById('tarikNilai');
  const elRekor = document.getElementById('tarikRekor');
  const elPesan = document.getElementById('tarikPesan');
  const AX = 200, AY = 68, RY = 250, BATAS = 475;
  let x = AX, y = RY, vx = 0, vy = 0, tx = AX, ty = RY;
  let ditarik = false, puncak = 0, rekor = 0, raf = 0;

  const cm = () => Math.max(0, Math.round((y - RY) / 4));
  function gambar() {
    const len = y - AY, t = Math.max(0, y - RY);
    const wt = 46, wm = Math.max(4, 22 - t * 0.085), wb = Math.max(wm + 4, 34 - t * 0.07);
    jalur.setAttribute('d',
      `M${AX - wt / 2} ${AY}C${AX - wm / 2} ${AY + len * 0.45} ${x - wm / 2} ${y - len * 0.45} ${x - wb / 2} ${y}` +
      `L${x + wb / 2} ${y}C${x + wm / 2} ${y - len * 0.45} ${AX + wm / 2} ${AY + len * 0.45} ${AX + wt / 2} ${AY}Z`);
    gumpal.setAttribute('transform', `translate(${x} ${y + 6})`);
    elNilai.textContent = cm();
    gumpal.setAttribute('aria-valuenow', cm());
  }
  function komentar(n) {
    return n < 12 ? 'Baru pemanasan. Tarik lebih jauh!'
      : n < 35 ? 'Lumayan melar! Masih bisa lebih panjang.'
      : 'Mozzarella sejati: melar dan tidak gampang putus.';
  }
  function lepas(putus) {
    if (!ditarik && !putus) return;
    ditarik = false; tx = AX; ty = RY;
    rekor = Math.max(rekor, puncak);
    elRekor.textContent = rekor;
    elPesan.textContent = putus ? `Putus di ${puncak} cm! Coba lagi, tarik pelan-pelan.` : komentar(puncak);
    puncak = 0;
    mulai();
  }
  function langkah() {
    if (ditarik) {
      x += (tx - x) * 0.3; y += (ty - y) * 0.3;
      puncak = Math.max(puncak, cm());
      if (y > BATAS) { lepas(true); }
    } else {
      vx += (AX - x) * 0.09; vy += (RY - y) * 0.09;
      vx *= 0.82; vy *= 0.82;
      x += vx; y += vy;
    }
    gambar();
    const diam = !ditarik && Math.abs(x - AX) < 0.1 && Math.abs(y - RY) < 0.1 && Math.abs(vx) + Math.abs(vy) < 0.1;
    raf = diam ? 0 : requestAnimationFrame(langkah);
  }
  function mulai() { if (!raf) raf = requestAnimationFrame(langkah); }
  function titik(e) {
    const r = svg.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width * 400, (e.clientY - r.top) / r.height * 560];
  }
  gumpal.addEventListener('pointerdown', (e) => {
    ditarik = true; puncak = 0;
    gumpal.setPointerCapture(e.pointerId);
    elPesan.textContent = 'Terus tarik...';
    mulai();
  });
  gumpal.addEventListener('pointermove', (e) => {
    if (!ditarik) return;
    const [px, py] = titik(e);
    tx = Math.min(Math.max(px, 110), 290);
    ty = Math.min(Math.max(py, RY - 10), BATAS + 40);
  });
  gumpal.addEventListener('pointerup', () => lepas(false));
  gumpal.addEventListener('pointercancel', () => lepas(false));
  gumpal.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown') return;
    e.preventDefault();
    if (!ditarik) { ditarik = true; puncak = 0; }
    ty = Math.min(ty + 8, BATAS + 40); tx = AX;
    mulai();
  });
  gumpal.addEventListener('keyup', (e) => { if (e.key === 'ArrowDown') lepas(false); });
  gambar();
})();


// 12. Garis timeline terisi emas saat terlihat
const garisWaktu = document.querySelector('.timeline');
if (garisWaktu && 'IntersectionObserver' in window) {
  const isi = new IntersectionObserver(([m]) => {
    if (m.isIntersecting) { garisWaktu.classList.add('jalan'); isi.disconnect(); }
  }, { threshold: 0.3 });
  isi.observe(garisWaktu);
} else if (garisWaktu) {
  garisWaktu.classList.add('jalan');
}
