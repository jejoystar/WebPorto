  // ===== Data =====
  const menu = [['home','Beranda'],['about','Tentang'],['skills','Kemampuan'],['portfolio','Proyek'],['contact','Kontak']];
  const skills = [['HTML & CSS',85],['JavaScript',70],['Tailwind CSS',75],['Penulisan akademik',90],['Diagram proses bisnis',80],['Microsoft Office',90]];
  const projects = [
    { title: 'Pengenalan HTML', type: 'Pertemuan 1', desc: 'Dasar HTML', tags: ['HTML'] },
    { title: 'Teks HTML', type: 'Pertemuan 2', desc: 'Teks HTML 5', tags: ['HTML'] },
    { title: 'Profil', type: 'Pertemuan 3', desc: 'Membuat Profil Mahasiswa', tags: ['HTML','image'] },
    { title: 'List', type: 'Pertemuan 4', desc: 'Membuat List HTML', tags: ['HTML','List'] },
    { title: 'Link', type: 'Pertemuan 5', desc: 'Membuat Link HTML', tags: ['HTML','Link'] }
  ];

  // ===== Navigasi =====
  const linkHTML = ([id, label]) => `<li><a class="nav-link block" href="#${id}" data-id="${id}">${label}</a></li>`;
  const mDesk = document.getElementById('menuDesktop'), mMob = document.getElementById('menuMobile');
  mDesk.innerHTML = menu.map(linkHTML).join('');
  mMob.innerHTML = menu.map(linkHTML).join('');
  const menuBtn = document.getElementById('menuBtn');
  menuBtn.addEventListener('click', () => {
    const open = mMob.classList.toggle('hidden') === false;
    mMob.classList.toggle('flex', open);
    menuBtn.setAttribute('aria-expanded', open);
  });
  mMob.addEventListener('click', e => {
    if (e.target.tagName === 'A') { mMob.classList.add('hidden'); mMob.classList.remove('flex'); menuBtn.setAttribute('aria-expanded', false); }
  });
  const links = document.querySelectorAll('.nav-link');
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) links.forEach(l => l.classList.toggle('active', l.dataset.id === en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  menu.forEach(([id]) => io.observe(document.getElementById(id)));

  // ===== Tema =====
  document.getElementById('themeBtn').addEventListener('click', () => {
    const root = document.documentElement;
    const dark = getComputedStyle(root).getPropertyValue('--bg').trim() === '#231a14';
    root.setAttribute('data-theme', dark ? 'light' : 'dark');
  });

  // ===== Efek ketik (satu-satunya animasi hero) =====
  const words = ['suka membuat website.', 'rapi dalam dokumentasi.', 'senang menganalisis proses.'];
  const typed = document.getElementById('typed');
  let w = 0, c = 0, del = false;
  (function tick() {
    const word = words[w];
    typed.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 70);
  })();

  // ===== Skills =====
  const skillList = document.getElementById('skillList');
  skillList.innerHTML = skills.map(([n, v]) => `
    <div><div class="flex justify-between font-semibold mb-1"><span>${n}</span><span class="muted">${v}%</span></div>
    <div class="bar" role="progressbar" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100" aria-label="${n}"><span data-w="${v}"></span></div></div>`).join('');
  new IntersectionObserver((es, ob) => es.forEach(e => {
    if (e.isIntersecting) { e.target.querySelectorAll('.bar span').forEach(s => s.style.width = s.dataset.w + '%'); ob.disconnect(); }
  }), { threshold: .3 }).observe(skillList);

  // ===== Proyek =====
  const list = document.getElementById('projectList');
  list.innerHTML = projects.map(p => `
    <article class="card p-6 flex flex-col">
      <p class="muted text-sm mb-2">${p.type}</p>
      <h3 class="text-xl font-bold mb-2">${p.title}</h3>
      <p class="muted flex-1">${p.desc}</p>
      <div class="flex flex-wrap gap-2 mt-4">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    </article>`).join('');

  // ===== Formulir kontak (validasi di halaman, tanpa alert) =====
  const status = document.getElementById('formStatus');
  document.getElementById('sendBtn').addEventListener('click', () => {
    const name = fName.value.trim(), email = fEmail.value.trim(), msg = fMsg.value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !ok || msg.length < 10) {
      status.style.color = '#c0392b';
      status.textContent = !name ? 'Isi nama Anda.' : !ok ? 'Masukkan email yang valid.' : 'Pesan minimal 10 karakter.';
      return;
    }
    status.style.color = 'var(--accent)';
    status.textContent = `Terima kasih, ${name}. Pesan Anda sudah tercatat.`;
    fName.value = fEmail.value = fMsg.value = '';
  });

  document.getElementById('year').textContent = new Date().getFullYear();
