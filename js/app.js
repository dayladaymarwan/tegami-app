/* app.js - Aplikasi Web SPA & PWA TEGAMI (Semua 7 Modul Stitch + Keamanan + Multi-Database + PDF A4) */
(function (win) {
  var esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };

  /* === MANAJER TEMA LIGHT / DARK MODE === */
  var Tema = {
    get: function () {
      try {
        var saved = localStorage.getItem('tegami_theme');
        if (saved === 'dark' || saved === 'light') return saved;
      } catch (e) {}
      return (win.matchMedia && win.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
    },
    terapkan: function (t) {
      document.documentElement.setAttribute('data-theme', t);
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', t === 'dark' ? '#0B1120' : '#0F172A');
      try { localStorage.setItem('tegami_theme', t); } catch (e) {}
      var btnL = document.getElementById('btnTemaLogin');
      var btnA = document.getElementById('btnTemaApp');
      if (btnL) btnL.innerHTML = t === 'dark' ? (IKON.sun + ' Mode Terang') : (IKON.moon + ' Mode Gelap');
      if (btnA) btnA.innerHTML = t === 'dark' ? IKON.sun : IKON.moon;
    },
    toggle: function () {
      var next = this.get() === 'dark' ? 'light' : 'dark';
      this.terapkan(next);
      return next;
    }
  };

  /* === IKON SVG KONSISTEN (Fungsional, bebas ikon klise AI) === */
  var IKON = {
    origami: '<svg width="34" height="34" viewBox="0 0 84 84" fill="none" aria-hidden="true"><circle cx="42" cy="42" r="40" fill="#ECFDF5"/><path d="M16 44L70 20L48 68L39 50Z" fill="#0F172A"/><path d="M70 20L39 50L48 68Z" fill="#334155"/><path d="M22 62C30 68 42 70 56 64" stroke="#10B981" stroke-width="4" stroke-linecap="round"/><path d="M68 10L70 15L75 17L70 19L68 24L66 19L61 17L66 15Z" fill="#10B981"/></svg>',
    sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    download: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    home: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    doc: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    pen: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
    mic: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',
    inbox: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>',
    outbox: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    settings: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    logout: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    mail: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    lock: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    eye: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'
  };

  function toast(pesan, tipe) {
    var root = document.getElementById('toastRoot');
    if (!root) return;
    var el = document.createElement('div');
    el.className = 'toast ' + (tipe || 'info');
    el.textContent = pesan;
    root.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 4200);
  }

  /* === MANAJER SESI & INSTANSI AKTIF === */
  var Sesi = {
    uid: 'sekretaris',
    boot: null,
    aset: { kop: '', ttd: '', stempel: '' },
    simpan: function (token, me, ingat) {
      API.token = token;
      this.uid = (me && me.id) || 'sekretaris';
      try {
        sessionStorage.setItem('tegami_token', token);
        sessionStorage.setItem('tegami_uid', this.uid);
        if (ingat) localStorage.setItem('tegami_token_ingat', token);
        else localStorage.removeItem('tegami_token_ingat');
      } catch (e) {}
    },
    simpanToken: function (token) {
      API.token = token;
      try {
        sessionStorage.setItem('tegami_token', token);
        if (localStorage.getItem('tegami_token_ingat')) localStorage.setItem('tegami_token_ingat', token);
      } catch (e) {}
    },
    pulihkanToken: function () {
      try {
        var t = sessionStorage.getItem('tegami_token') || localStorage.getItem('tegami_token_ingat') || '';
        this.uid = sessionStorage.getItem('tegami_uid') || 'sekretaris';
        API.token = t;
        return t;
      } catch (e) { return ''; }
    },
    bootTersimpan: function () {
      try { return JSON.parse(sessionStorage.getItem('boot_' + this.uid) || 'null'); } catch (e) { return null; }
    },
    terapkanBoot: function (b) {
      this.boot = b;
      try { sessionStorage.setItem('boot_' + this.uid, JSON.stringify(b)); } catch (e) {}
    },
    instansiId: function () {
      try {
        return sessionStorage.getItem('tegami_instansi') || (this.boot && this.boot.instansiAktif && this.boot.instansiAktif.id) || '';
      } catch (e) { return ''; }
    },
    pilihInstansi: function (id) {
      try { sessionStorage.setItem('tegami_instansi', id); } catch (e) {}
      Data.hapusSemua();
      return T('auth.boot', { instansiId: id }).then(function (b) {
        Sesi.terapkanBoot(b);
        return API.panggil('instansi.aset', { instansiId: id }, { diam: true }).then(function (a) {
          Sesi.aset = a || { kop: '', ttd: '', stempel: '' };
          Router.render();
        });
      });
    },
    hapus: function () {
      Data.hapusSemua();
      API.token = '';
      this.boot = null;
      this.aset = { kop: '', ttd: '', stempel: '' };
      try {
        sessionStorage.removeItem('tegami_token');
        sessionStorage.removeItem('boot_' + this.uid);
        localStorage.removeItem('tegami_token_ingat');
      } catch (e) {}
    },
    berakhir: function (msg) {
      this.hapus();
      toast(msg || 'Sesi berakhir. Silakan masuk kembali.', 'warn');
      Router.ke('login');
    }
  };
  win.Sesi = Sesi;

  /* === PWA INSTALL HANDLER (Mobile & Desktop) === */
  var pwaPrompt = null;
  win.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    pwaPrompt = e;
  });
  function triggerPwaInstall() {
    if (pwaPrompt) {
      pwaPrompt.prompt();
      pwaPrompt.userChoice.then(function () { pwaPrompt = null; });
      return;
    }
    bukaModal('Pasang Aplikasi TEGAMI di HP & Desktop',
      '<div style="font-size:13.5px;line-height:1.65;">' +
        '<p style="margin-top:0;">TEGAMI sudah mendukung mode aplikasi mandiri (PWA) untuk layar penuh tanpa bilah browser:</p>' +
        '<ul style="padding-left:18px;margin:0 0 12px;">' +
          '<li><b>Android (Chrome / Edge):</b> Ketuk menu titik tiga (&#8942;) di kanan atas, lalu pilih <b>Tambahkan ke Layar Utama / Install App</b>.</li>' +
          '<li><b>iPhone / iPad (Safari):</b> Ketuk ikon <b>Bagikan (Share)</b> di bawah layar, gulir lalu pilih <b>Tambah ke Layar Utama (Add to Home Screen)</b>.</li>' +
          '<li><b>Laptop / PC (Chrome / Edge):</b> Klik ikon <b>Install App</b> di ujung kanan kolom alamat URL, atau buka menu browser &gt; <b>Save and Share &gt; Install TEGAMI</b>.</li>' +
        '</ul>' +
        '<p style="margin:0;color:var(--text-muted);font-size:12.5px;">Catatan: Browser mewajibkan koneksi HTTPS (GitHub Pages atau Vercel) agar tombol pasang otomatis aktif.</p>' +
      '</div>'
    );
  }
  if ('serviceWorker' in navigator) {
    win.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
  Tema.terapkan(Tema.get());

  /* === MODAL & DRAWER HELPER === */
  function bukaModal(judul, htmlBody, opts) {
    opts = opts || {};
    var root = document.getElementById('modalRoot');
    root.innerHTML =
      '<div class="modal-backdrop ' + (opts.drawer ? 'drawer-mode' : '') + '" id="modalOverlay" role="dialog" aria-modal="true">' +
      '<div class="modal-box">' +
      '<div class="modal-head"><h2 style="margin:0;font-size:18px;font-weight:700;">' + esc(judul) + '</h2>' +
      '<button type="button" class="btn btn-ghost btn-sm" id="modalCloseBtn" aria-label="Tutup jendela">Tutup</button></div>' +
      '<div id="modalBody">' + htmlBody + '</div></div></div>';
    var tutup = function () { root.innerHTML = ''; };
    document.getElementById('modalCloseBtn').onclick = tutup;
    document.getElementById('modalOverlay').onclick = function (e) { if (e.target.id === 'modalOverlay') tutup(); };
    var onEsc = function (e) { if (e.key === 'Escape') { tutup(); document.removeEventListener('keydown', onEsc); } };
    document.addEventListener('keydown', onEsc);
    return { tutup: tutup, body: document.getElementById('modalBody') };
  }

  /* === HELPER FORMAT TANGGAL & NOMOR PREVIEW === */
  function tglIndo(iso) {
    var bulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    var d = iso ? new Date(iso + 'T00:00:00') : new Date();
    if (isNaN(d.getTime())) d = new Date();
    return d.getDate() + ' ' + bulan[d.getMonth()] + ' ' + d.getFullYear();
  }
  function romawi(m) { return ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][m] || 'I'; }
  function pratinjauNomor(kodeSurat, tglIso, nomorManual, modeNomor) {
    if (modeNomor === 'tanpa') return '';
    if (modeNomor === 'manual') return (nomorManual && nomorManual.trim()) ? nomorManual.trim() : '[Isi Nomor Sendiri]';
    if (nomorManual && nomorManual.trim()) return nomorManual.trim();
    var pr = (Sesi.boot && Sesi.boot.profil) || {};
    var d = tglIso ? new Date(tglIso + 'T00:00:00') : new Date();
    var urut = ('000' + (Number(pr.urutTerakhir || 0) + 1)).slice(-3);
    var bln = ('0' + (d.getMonth() + 1)).slice(-2);
    return String(pr.polaNomor || '{no_urut}/{kode_surat}/{kode_instansi}/{bulan_romawi}/{tahun}')
      .replace(/\{no_urut\}/g, urut)
      .replace(/\{kode_surat\}/g, kodeSurat || '005')
      .replace(/\{kode_instansi\}/g, pr.kodeInstansi || 'INST')
      .replace(/\{bulan_romawi\}/g, romawi(d.getMonth()))
      .replace(/\{bulan_angka\}/g, bln)
      .replace(/\{tahun\}/g, String(d.getFullYear()));
  }

  /* Helper Daftar Penanda Tangan & Tata Letak Prosedur Surat Resmi */
  function ambilDaftarPejabat() {
    var pr = (Sesi.boot && Sesi.boot.profil) || {};
    var list = (Sesi.boot && Sesi.boot.pejabatList) || [];
    if (!list.length && pr.namaPejabat) {
      return [{ id: 'utama', nama: pr.namaPejabat, jabatan: pr.jabatanPejabat || 'Sekretaris', nip: pr.nipPejabat || '', awalan: '', ttdFileId: pr.ttdFileId || '' }];
    }
    return list;
  }

  function ambilTtdPejabat(pejabatId) {
    var aset = Sesi.aset || {};
    if (pejabatId && aset.pejabatTtd && aset.pejabatTtd[pejabatId]) return aset.pejabatTtd[pejabatId];
    if (pejabatId === 'utama' || !pejabatId) return aset.ttd || '';
    return aset.ttd || '';
  }

  function buatStateTtdDefault() {
    var pr = (Sesi.boot && Sesi.boot.profil) || {};
    var list = ambilDaftarPejabat();
    var p1 = list[0] || { id: 'utama', nama: pr.namaPejabat || 'Nama Pejabat', jabatan: pr.jabatanPejabat || 'Sekretaris', nip: pr.nipPejabat || '', awalan: '' };
    var p2 = list[1] || { id: '', nama: 'Pimpinan Instansi', jabatan: 'Kepala / Ketua', nip: '', awalan: 'Mengetahui,' };
    return {
      preset: '1_kanan',
      posisiTanggal: 'bawah_ttd',
      stempelSlot: 0,
      slots: [
        { aktif: true, pejabatId: p1.id || 'utama', nama: p1.nama, jabatan: p1.jabatan, nip: p1.nip || '', awalan: p1.awalan || '', baris: 'bawah', perataan: 'kanan', tampilTtd: true },
        { aktif: false, pejabatId: p2.id || '', nama: p2.nama, jabatan: p2.jabatan, nip: p2.nip || '', awalan: p2.awalan || 'Mengetahui,', baris: 'bawah', perataan: 'kiri', tampilTtd: true },
        { aktif: false, pejabatId: '', nama: 'Saksi / Pihak Terkait', jabatan: 'Koordinator', nip: '', awalan: '', baris: 'atas', perataan: 'tengah', tampilTtd: true }
      ]
    };
  }

  function terapkanPresetTtd(ttdCfg, preset) {
    ttdCfg.preset = preset;
    var s = ttdCfg.slots;
    if (preset === '1_kanan') {
      s[0].aktif = true; s[0].baris = 'bawah'; s[0].perataan = 'kanan';
      s[1].aktif = false; s[2].aktif = false;
    } else if (preset === '1_tengah') {
      s[0].aktif = true; s[0].baris = 'bawah'; s[0].perataan = 'tengah';
      s[1].aktif = false; s[2].aktif = false;
    } else if (preset === '1_kiri') {
      s[0].aktif = true; s[0].baris = 'bawah'; s[0].perataan = 'kiri';
      s[1].aktif = false; s[2].aktif = false;
    } else if (preset === '2_sejajar') {
      s[0].aktif = true; s[0].baris = 'bawah'; s[0].perataan = 'kanan';
      s[1].aktif = true; s[1].baris = 'bawah'; s[1].perataan = 'kiri';
      s[2].aktif = false;
    } else if (preset === '2_bertingkat') {
      s[0].aktif = true; s[0].baris = 'atas'; s[0].perataan = 'kanan';
      s[1].aktif = true; s[1].baris = 'bawah'; s[1].perataan = 'tengah';
      s[2].aktif = false;
    } else if (preset === '3_piramida_atas') {
      s[0].aktif = true; s[0].baris = 'atas'; s[0].perataan = 'kanan';
      s[1].aktif = true; s[1].baris = 'atas'; s[1].perataan = 'kiri';
      s[2].aktif = true; s[2].baris = 'bawah'; s[2].perataan = 'tengah';
    } else if (preset === '3_piramida_bawah') {
      s[0].aktif = true; s[0].baris = 'atas'; s[0].perataan = 'tengah';
      s[1].aktif = true; s[1].baris = 'bawah'; s[1].perataan = 'kiri';
      s[2].aktif = true; s[2].baris = 'bawah'; s[2].perataan = 'kanan';
    }
  }

  function renderBlokTtdA4(ttdCfg, kota, tanggal, globalTampilTtd, globalTampilStempel, stempelScale, ttdScale) {
    var aset = Sesi.aset || {};
    var posTgl = (ttdCfg && ttdCfg.posisiTanggal) || 'bawah_ttd';
    var slots = (ttdCfg && ttdCfg.slots) ? ttdCfg.slots : buatStateTtdDefault().slots;
    var stempelIdx = Number((ttdCfg && ttdCfg.stempelSlot) || 0);

    var renderSlot = function (sl, idx, beriTanggal) {
      var imgTtd = (globalTampilTtd && sl.tampilTtd !== false) ? ambilTtdPejabat(sl.pejabatId) : '';
      var beriStempel = globalTampilStempel && aset.stempel && (idx === stempelIdx);
      var isCenter = sl.perataan === 'tengah';
      return '<div class="a4-ttd-box ' + (isCenter ? 'center-txt' : '') + '">' +
        (beriTanggal ? '<div>' + esc(kota) + ', ' + esc(tglIndo(tanggal)) + '</div>' : '') +
        (sl.awalan ? '<div>' + esc(sl.awalan) + '</div>' : '') +
        '<div><b>' + esc(sl.jabatan || 'Sekretaris') + ',</b></div>' +
        '<div class="a4-ttd-visual" style="' + (isCenter ? 'display:flex;justify-content:center;' : '') + '">' +
        (beriStempel ? '<img src="' + aset.stempel + '" class="a4-stempel-img" style="transform:scale(' + stempelScale + ');transform-origin:left center;" alt="Stempel">' : '') +
        (imgTtd ? '<img src="' + imgTtd + '" class="a4-ttd-img" style="transform:scale(' + ttdScale + ');transform-origin:left center;" alt="Tanda Tangan">' : '') +
        '</div>' +
        '<div style="font-weight:700;text-decoration:underline;">' + esc(sl.nama || 'Nama Penanda Tangan') + '</div>' +
        (sl.nip ? '<div style="font-size:10pt;">NIP. ' + esc(sl.nip) + '</div>' : '') +
        '</div>';
    };

    var buildBaris = function (namaBaris, bolehTgl) {
      var aktifSlots = [];
      slots.forEach(function (sl, idx) {
        if (sl.aktif && sl.baris === namaBaris) aktifSlots.push({ sl: sl, idx: idx });
      });
      if (!aktifSlots.length) return '';

      var kiri = aktifSlots.filter(function (x) { return x.sl.perataan === 'kiri'; });
      var tengah = aktifSlots.filter(function (x) { return x.sl.perataan === 'tengah'; });
      var kanan = aktifSlots.filter(function (x) { return x.sl.perataan === 'kanan'; });
      var ordered = kiri.concat(tengah).concat(kanan);

      var cls = 'align-right';
      if (ordered.length >= 2) cls = 'align-between';
      else if (ordered[0].sl.perataan === 'kiri') cls = 'align-left';
      else if (ordered[0].sl.perataan === 'tengah') cls = 'align-center';

      var tglTargetIdx = (bolehTgl && posTgl === 'bawah_ttd')
        ? (kanan.length ? kanan[kanan.length - 1].idx : ordered[ordered.length - 1].idx)
        : -1;

      return '<div class="a4-ttd-row ' + cls + '">' +
        ordered.map(function (x) { return renderSlot(x.sl, x.idx, x.idx === tglTargetIdx); }).join('') +
        '</div>';
    };

    var atasHtml = buildBaris('atas', posTgl === 'bawah_ttd' && !slots.some(function (s) { return s.aktif && s.baris === 'bawah'; }));
    var bawahHtml = buildBaris('bawah', true);
    return '<div class="a4-ttd-section">' + atasHtml + bawahHtml + '</div>';
  }

  /* Pembangun HTML Kertas A4 Resmi (dipakai oleh Live Preview & Ekspor PDF) */
  function bangunHtmlA4(opts) {
    var pr = (Sesi.boot && Sesi.boot.profil) || {};
    var aset = Sesi.aset || {};
    var tampilKop = opts.tampilKop !== false;
    var tampilTtd = opts.tampilTtd !== false;
    var tampilStempel = opts.tampilStempel !== false;

    var kopHtml = '';
    if (tampilKop) {
      if (aset.kop) {
        kopHtml = '<div class="a4-kop" style="justify-content:center;"><img src="' + aset.kop + '" class="a4-kop-img-full" alt="Kop Surat"></div>';
      } else {
        kopHtml =
          '<div class="a4-kop">' +
          '<div class="a4-kop-text">' +
          '<h3>' + esc(pr.nama || 'SEKRETARIAT INSTANSI') + '</h3>' +
          '<p>' + esc(pr.alamat || 'Alamat Instansi belum diisi di Pengaturan') + '</p>' +
          '<p>' + [pr.telepon ? 'Telp. ' + esc(pr.telepon) : '', pr.email ? 'Email: ' + esc(pr.email) : '', pr.website ? esc(pr.website) : ''].filter(Boolean).join(' | ') + '</p>' +
          '</div></div>';
      }
    }

    var ttdSize = Math.max(50, Math.min(160, Number(pr.skalaTtd || 100))) / 100;
    var stempelSize = Math.max(50, Math.min(160, Number(pr.skalaStempel || 100))) / 100;
    var kota = (pr.alamat && pr.alamat.split(',')[1]) ? pr.alamat.split(',')[1].trim().split(' ')[0] : 'Tempat';
    var ttdCfg = opts.ttdCfg || buatStateTtdDefault();
    if (!opts.ttdCfg && opts.penandaTangan) ttdCfg.slots[0].nama = opts.penandaTangan;

    var tglAtasHtml = (ttdCfg.posisiTanggal === 'atas_surat')
      ? '<div class="a4-tgl-atas">' + esc(kota) + ', ' + esc(tglIndo(opts.tanggal)) + '</div>'
      : '';

    return '<div class="a4-sheet">' +
      kopHtml +
      tglAtasHtml +
      (opts.judulAtas ? '<div class="a4-judul-surat">' + esc(opts.judulAtas) + '</div>' : '') +
      (opts.nomor ? '<div class="a4-nomor-surat">Nomor: ' + esc(opts.nomor) + '</div>' : '<div style="height:10px;"></div>') +
      (opts.perihal ? '<table style="width:100%;margin-bottom:14px;border-collapse:collapse;">' +
        '<tr><td style="width:82px;">Lampiran</td><td style="width:14px;">:</td><td>1 (Satu) Berkas</td></tr>' +
        '<tr><td>Perihal</td><td>:</td><td><b>' + esc(opts.perihal) + '</b></td></tr>' +
        '</table>' : '') +
      (opts.tujuan && !opts.sembunyikanTujuanAtas ? '<div style="margin-bottom:14px;">Kepada Yth.<br><b>' + esc(opts.tujuan) + '</b><br>di Tempat</div>' : '') +
      (opts.peruntukan ? '<div style="margin-bottom:10px;padding:6px 10px;border-left:3px solid #047857;background:#F8FAFC;font-size:10pt;"><b>Peruntukan:</b> ' + esc(opts.peruntukan) + '</div>' : '') +
      '<div class="a4-body-content">' + (opts.isiHtml || '') + '</div>' +
      renderBlokTtdA4(ttdCfg, kota, opts.tanggal, tampilTtd, tampilStempel, stempelSize, ttdSize) +
      (opts.kodeVerifikasi ? '<div class="a4-qr-foot"><span>Dokumen sah diterbitkan melalui TEGAMI | Kode Verifikasi: <b>' + esc(opts.kodeVerifikasi) + '</b></span><span>Ukuran Baku: A4 (210 x 297 mm)</span></div>' : '') +
      '</div>';
  }

  function bukaModalTambahPejabat(onSelesai) {
    var ttdUpload = { base64: '', mime: '' };
    var m = bukaModal('Tambah Penanda Tangan & Upload TTD',
      '<div class="field"><label for="pjNama">Nama Lengkap &amp; Gelar *</label><input id="pjNama" class="input" placeholder="Contoh: Dr. Hj. Siti Rahmawati, M.Pd."></div>' +
      '<div class="grid-2">' +
        '<div class="field"><label for="pjJabatan">Jabatan *</label><input id="pjJabatan" class="input" placeholder="Contoh: Kepala Sekolah / Ketua"></div>' +
        '<div class="field"><label for="pjNip">NIP / NIY / Nomor Induk</label><input id="pjNip" class="input" placeholder="Opsional"></div>' +
      '</div>' +
      '<div class="field"><label for="pjAwalan">Awalan Jabatan Default (Opsional)</label><select id="pjAwalan" class="select">' +
        '<option value="">Tanpa Awalan</option>' +
        '<option value="Mengetahui,">Mengetahui,</option>' +
        '<option value="Disetujui oleh,">Disetujui oleh,</option>' +
        '<option value="a.n. Pimpinan">a.n. Pimpinan</option>' +
        '<option value="u.b.">u.b.</option>' +
        '<option value="Pihak Pertama,">Pihak Pertama,</option>' +
        '<option value="Pihak Kedua,">Pihak Kedua,</option>' +
      '</select></div>' +
      '<div class="field"><label for="pjFileTtd">Upload Gambar TTD Pejabat (PNG transparan disarankan, maks. 2 MB)</label>' +
        '<div class="dropzone"><input id="pjFileTtd" type="file" accept="image/png,image/jpeg" style="max-width:100%;"></div>' +
      '</div>' +
      '<button type="button" class="btn btn-primary btn-block" id="btnSimpanPjModal">Simpan Penanda Tangan</button>'
    );

    document.getElementById('pjFileTtd').onchange = function () {
      var f = this.files[0];
      if (!f) return;
      if (f.size > 2 * 1024 * 1024) { toast('Ukuran gambar TTD maksimal 2 MB.', 'err'); this.value = ''; return; }
      var r = new FileReader();
      r.onload = function (ev) { ttdUpload = { base64: ev.target.result, mime: f.type }; };
      r.readAsDataURL(f);
    };

    document.getElementById('btnSimpanPjModal').onclick = function () {
      var b = this; b.disabled = true; b.textContent = 'Menyimpan...';
      T('pejabat.simpan', {
        instansiId: Sesi.instansiId(),
        nama: document.getElementById('pjNama').value.trim(),
        jabatan: document.getElementById('pjJabatan').value.trim(),
        nip: document.getElementById('pjNip').value.trim(),
        awalan: document.getElementById('pjAwalan').value,
        ttdBase64: ttdUpload.base64,
        ttdMime: ttdUpload.mime
      }).then(function (res) {
        if (!Sesi.boot.pejabatList) Sesi.boot.pejabatList = [];
        Sesi.boot.pejabatList.push(res.pejabat);
        if (!Sesi.aset.pejabatTtd) Sesi.aset.pejabatTtd = {};
        if (res.ttdDataUrl) Sesi.aset.pejabatTtd[res.pejabat.id] = res.ttdDataUrl;
        Sesi.terapkanBoot(Sesi.boot);
        toast(res.pesan, 'ok');
        m.tutup();
        if (onSelesai) onSelesai(res.pejabat);
      }).catch(function (err) { toast(err.message, 'err'); })
        .finally(function () { b.disabled = false; b.textContent = 'Simpan Penanda Tangan'; });
    };
  }

  function renderPanelTtdHtml(ttdCfg) {
    var pjList = ambilDaftarPejabat();
    var presetOpts = [
      ['1_kanan', '1 TTD - Kanan Bawah (Standar Surat Dinas)'],
      ['1_tengah', '1 TTD - Tengah Bawah (Standar SK / Keterangan)'],
      ['1_kiri', '1 TTD - Kiri Bawah'],
      ['2_sejajar', '2 TTD Sejajar - Kiri & Kanan (BAST / Ketua-Sekretaris)'],
      ['2_bertingkat', '2 TTD Bertingkat - Atas & Bawah (Mengetahui)'],
      ['3_piramida_atas', '3 TTD - 2 di Atas (Kiri-Kanan) + 1 di Bawah Tengah'],
      ['3_piramida_bawah', '3 TTD - 1 di Atas Tengah + 2 di Bawah (Kiri-Kanan)'],
      ['kustom', 'Atur Posisi Atas/Bawah & Kiri/Tengah/Kanan Sendiri']
    ];

    var slotsHtml = ttdCfg.slots.map(function (sl, idx) {
      if (!sl.aktif && ttdCfg.preset !== 'kustom') return '';
      var pjOpts = '<option value="">-- Ketik Manual / Pilih Pejabat --</option>' +
        pjList.map(function (pj) {
          return '<option value="' + esc(pj.id) + '" ' + (sl.pejabatId === pj.id ? 'selected' : '') + '>' + esc(pj.nama) + ' (' + esc(pj.jabatan) + ')</option>';
        }).join('');

      return '<div style="border:1px solid var(--border-color);border-radius:8px;padding:10px;background:var(--bg-card);margin-bottom:8px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
          '<label class="check-inline" style="font-weight:700;"><input type="checkbox" class="ttd-slot-aktif" data-sidx="' + idx + '" ' + (sl.aktif ? 'checked' : '') + '> Penanda Tangan ' + (idx + 1) + '</label>' +
          '<label class="check-inline" style="font-size:12px;"><input type="radio" name="stempelSlot" class="ttd-stempel-slot" value="' + idx + '" ' + (Number(ttdCfg.stempelSlot) === idx ? 'checked' : '') + '> Tempel Stempel di sini</label>' +
        '</div>' +
        (sl.aktif ? '<div class="grid-2">' +
          '<div class="field" style="margin-bottom:8px;"><label>Pilih dari Daftar Pejabat</label><select class="select ttd-slot-pj" data-sidx="' + idx + '">' + pjOpts + '</select></div>' +
          '<div class="field" style="margin-bottom:8px;"><label>Awalan (Prosedur Surat)</label><input class="input ttd-slot-awalan" data-sidx="' + idx + '" placeholder="Mengetahui, / a.n. / Pihak 1" value="' + esc(sl.awalan || '') + '"></div>' +
        '</div>' +
        '<div class="grid-3">' +
          '<div class="field" style="margin-bottom:8px;"><label>Nama Penanda Tangan</label><input class="input ttd-slot-nama" data-sidx="' + idx + '" value="' + esc(sl.nama || '') + '"></div>' +
          '<div class="field" style="margin-bottom:8px;"><label>Jabatan</label><input class="input ttd-slot-jab" data-sidx="' + idx + '" value="' + esc(sl.jabatan || '') + '"></div>' +
          '<div class="field" style="margin-bottom:8px;"><label>NIP / NIY</label><input class="input ttd-slot-nip" data-sidx="' + idx + '" value="' + esc(sl.nip || '') + '"></div>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
          '<select class="select ttd-slot-baris" data-sidx="' + idx + '" style="max-width:150px;" aria-label="Baris atas atau bawah"><option value="atas" ' + (sl.baris === 'atas' ? 'selected' : '') + '>Baris: Atas</option><option value="bawah" ' + (sl.baris === 'bawah' ? 'selected' : '') + '>Baris: Bawah</option></select>' +
          '<select class="select ttd-slot-rata" data-sidx="' + idx + '" style="max-width:155px;" aria-label="Posisi kiri tengah atau kanan"><option value="kiri" ' + (sl.perataan === 'kiri' ? 'selected' : '') + '>Posisi: Kiri</option><option value="tengah" ' + (sl.perataan === 'tengah' ? 'selected' : '') + '>Posisi: Tengah</option><option value="kanan" ' + (sl.perataan === 'kanan' ? 'selected' : '') + '>Posisi: Kanan</option></select>' +
          '<label class="check-inline"><input type="checkbox" class="ttd-slot-img" data-sidx="' + idx + '" ' + (sl.tampilTtd !== false ? 'checked' : '') + '> Tampilkan Gambar TTD</label>' +
        '</div>' : '') +
      '</div>';
    }).join('');

    return '<div style="background:var(--bg-subtle);border:1px solid var(--border-strong);border-radius:10px;padding:12px;margin-bottom:14px;">' +
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">' +
        '<b style="font-size:13.5px;color:var(--text-main);">Pengaturan Penanda Tangan &amp; Tata Letak Prosedur Surat</b>' +
        '<button type="button" class="btn btn-secondary btn-sm" id="btnAddPejabatInline">+ Tambah Pejabat &amp; Upload TTD</button>' +
      '</div>' +
      '<div class="grid-2">' +
        '<div class="field" style="margin-bottom:10px;"><label for="selPresetTtd">Pola Susunan Penanda Tangan</label><select id="selPresetTtd" class="select">' +
          presetOpts.map(function (o) { return '<option value="' + o[0] + '" ' + (ttdCfg.preset === o[0] ? 'selected' : '') + '>' + o[1] + '</option>'; }).join('') +
        '</select></div>' +
        '<div class="field" style="margin-bottom:10px;"><label for="selPosTanggal">Posisi Tanggal Surat</label><select id="selPosTanggal" class="select">' +
          '<option value="bawah_ttd" ' + (ttdCfg.posisiTanggal === 'bawah_ttd' ? 'selected' : '') + '>Di Atas Blok TTD Kanan (Umum / Keterangan)</option>' +
          '<option value="atas_surat" ' + (ttdCfg.posisiTanggal === 'atas_surat' ? 'selected' : '') + '>Pojok Kanan Atas Surat (Tata Naskah Dinas)</option>' +
        '</select></div>' +
      '</div>' +
      '<div id="ttdSlotsWrap">' + slotsHtml + '</div>' +
    '</div>';
  }

  function bindPanelTtdEvents(container, ttdCfg, onUpdate, onRepaintPanel) {
    var pjList = ambilDaftarPejabat();
    var btnAdd = container.querySelector('#btnAddPejabatInline');
    if (btnAdd) btnAdd.onclick = function () { bukaModalTambahPejabat(function () { if (onRepaintPanel) onRepaintPanel(); }); };

    var selPreset = container.querySelector('#selPresetTtd');
    if (selPreset) {
      selPreset.onchange = function () {
        if (this.value !== 'kustom') terapkanPresetTtd(ttdCfg, this.value);
        else ttdCfg.preset = 'kustom';
        if (onRepaintPanel) onRepaintPanel();
        onUpdate();
      };
    }
    var selTgl = container.querySelector('#selPosTanggal');
    if (selTgl) selTgl.onchange = function () { ttdCfg.posisiTanggal = this.value; onUpdate(); };

    Array.prototype.forEach.call(container.querySelectorAll('.ttd-slot-aktif'), function (el) {
      el.onchange = function () {
        ttdCfg.slots[Number(el.dataset.sidx)].aktif = el.checked;
        ttdCfg.preset = 'kustom';
        if (onRepaintPanel) onRepaintPanel();
        onUpdate();
      };
    });
    Array.prototype.forEach.call(container.querySelectorAll('.ttd-stempel-slot'), function (el) {
      el.onchange = function () { ttdCfg.stempelSlot = Number(el.value); onUpdate(); };
    });
    Array.prototype.forEach.call(container.querySelectorAll('.ttd-slot-pj'), function (el) {
      el.onchange = function () {
        var idx = Number(el.dataset.sidx);
        var pj = pjList.find(function (x) { return x.id === el.value; });
        if (pj) {
          ttdCfg.slots[idx].pejabatId = pj.id;
          ttdCfg.slots[idx].nama = pj.nama;
          ttdCfg.slots[idx].jabatan = pj.jabatan;
          ttdCfg.slots[idx].nip = pj.nip || '';
          if (pj.awalan) ttdCfg.slots[idx].awalan = pj.awalan;
          if (onRepaintPanel) onRepaintPanel();
        } else {
          ttdCfg.slots[idx].pejabatId = '';
        }
        onUpdate();
      };
    });
    Array.prototype.forEach.call(container.querySelectorAll('.ttd-slot-nama'), function (el) {
      el.oninput = function () { ttdCfg.slots[Number(el.dataset.sidx)].nama = el.value; onUpdate(); };
    });
    Array.prototype.forEach.call(container.querySelectorAll('.ttd-slot-jab'), function (el) {
      el.oninput = function () { ttdCfg.slots[Number(el.dataset.sidx)].jabatan = el.value; onUpdate(); };
    });
    Array.prototype.forEach.call(container.querySelectorAll('.ttd-slot-nip'), function (el) {
      el.oninput = function () { ttdCfg.slots[Number(el.dataset.sidx)].nip = el.value; onUpdate(); };
    });
    Array.prototype.forEach.call(container.querySelectorAll('.ttd-slot-awalan'), function (el) {
      el.oninput = function () { ttdCfg.slots[Number(el.dataset.sidx)].awalan = el.value; onUpdate(); };
    });
    Array.prototype.forEach.call(container.querySelectorAll('.ttd-slot-baris'), function (el) {
      el.onchange = function () { ttdCfg.slots[Number(el.dataset.sidx)].baris = el.value; ttdCfg.preset = 'kustom'; onUpdate(); };
    });
    Array.prototype.forEach.call(container.querySelectorAll('.ttd-slot-rata'), function (el) {
      el.onchange = function () { ttdCfg.slots[Number(el.dataset.sidx)].perataan = el.value; ttdCfg.preset = 'kustom'; onUpdate(); };
    });
    Array.prototype.forEach.call(container.querySelectorAll('.ttd-slot-img'), function (el) {
      el.onchange = function () { ttdCfg.slots[Number(el.dataset.sidx)].tampilTtd = el.checked; onUpdate(); };
    });
  }

  /* === HALAMAN 1: LANDING & LOGIN SEKRETARIS (Split-Screen Stitch + Wind Mascot + Lupa Sandi) === */
  var animPaused = false;
  function renderLoginPage(root) {
    API.hangatkan('sekretaris');
    var land = {
      subBrand: 'Transformasi Elektronik Gerbang Administrasi Mandiri Instansi',
      judul: 'Satu Gerbang Cerdas untuk Semua Urusan Persuratan Instansi.',
      deskripsi: 'Susun surat resmi ber-kop instansi, kunci nomor otomatis tanpa duplikasi, arsipkan surat masuk dan keluar, hingga rekam notulensi rapat dengan transkrip suara.',
      judulKartu: 'Portal Khusus Sekretaris',
      subKartu: 'Masuk menggunakan email atau kode unik Sekretaris untuk mengelola dokumen instansi.',
      labelTombol: 'Masuk ke TEGAMI',
      catatanKeamanan: 'Akses terkunci hanya untuk Sekretaris terdaftar dengan token sesi terenkripsi.',
      tampilAnimasi: '1',
      pengumuman: ''
    };
    try {
      var savedLand = JSON.parse(localStorage.getItem('tegami_landing_cache') || 'null');
      if (savedLand) Object.assign(land, savedLand);
    } catch (e) {}

    function drawLogin(l) {
      var demoBanner = API.isDemo()
        ? '<div style="margin-bottom:14px;padding:10px 12px;border-radius:8px;background:var(--emerald-50);border:1px solid rgba(16,185,129,0.4);font-size:12.5px;color:var(--emerald-900);">' +
          '<b>Mode Simulasi Lokal:</b> URL GAS belum dipasang di <code>js/config.js</code>.<br>Uji coba: <code>sekretaris@instansi.go.id</code> atau <code>SEK-TEGAMI-01</code> | sandi: <code>tegami1234</code></div>'
        : '';

      var pengumumanHtml = l.pengumuman
        ? '<div style="margin-top:14px;padding:10px 14px;border-radius:8px;background:rgba(16,185,129,0.14);border:1px solid rgba(16,185,129,0.35);color:#ECFDF5;font-size:13px;">' + esc(l.pengumuman) + '</div>'
        : '';

      var animOn = String(l.tampilAnimasi) !== '0';

      root.innerHTML =
        '<div class="login-shell">' +
          '<section class="login-stage ' + (animPaused || !animOn ? 'anim-paused' : '') + '" id="loginStage">' +
            '<div class="login-stage-bg">' +
              '<svg class="stage-curves-svg" fill="none" viewBox="0 0 800 800" aria-hidden="true">' +
                '<path d="M-100 650 C 150 520, 320 280, 850 120" opacity="0.35" stroke="#005D42" stroke-linecap="round" stroke-width="120"></path>' +
                '<path d="M-80 720 C 200 560, 420 340, 880 180" opacity="0.45" stroke="#4EDEA3" stroke-linecap="round" stroke-width="2"></path>' +
                '<path d="M-40 520 C 220 420, 400 220, 820 40" opacity="0.3" stroke="#7BD8B1" stroke-dasharray="6 6" stroke-width="1.5"></path>' +
              '</svg>' +
              '<div class="stage-orb-emerald"></div>' +
            '</div>' +
            '<div class="brand-lockup">' +
              '<div class="brand-glass-icon">' +
                '<svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">' +
                  '<path d="M5 17L26 6L18 26L14 19L5 17Z" fill="#131B2E" stroke="#7BD8B1" stroke-linejoin="round" stroke-width="1.75"/>' +
                  '<path d="M26 6L14 19" stroke="#4EDEA3" stroke-linecap="round" stroke-width="1.75"/>' +
                '</svg>' +
              '</div>' +
              '<div><div class="brand-name">TEGAMI</div><div class="brand-sub">' + esc(l.subBrand) + '</div></div>' +
            '</div>' +
            '<div class="hero-copy">' +
              '<h1>' + esc(l.judul) + '</h1>' +
              '<p>' + esc(l.deskripsi) + '</p>' +
              pengumumanHtml +
            '</div>' +
            (animOn ? '<div class="flight-scene" aria-hidden="true">' +
              '<div class="mascot-wrap mascot-fly">' +
                '<img src="./assets/courier-mascot.png" class="mascot-img" alt="Maskot Kurir Surat TEGAMI" width="256" height="178">' +
              '</div>' +
              '<div class="trail-wrap">' +
                '<svg class="flight-svg" viewBox="0 0 280 160" fill="none">' +
                  '<path class="wind-dash" d="M 10 130 C 70 130, 90 70, 150 75 C 200 80, 210 35, 250 22" stroke="#10B981" stroke-width="2.5" stroke-linecap="round"/>' +
                  '<g class="plane-fly">' +
                    '<path d="M2 18L34 2L22 32L15 21L2 18Z" fill="#047857" stroke="#9FFDD3" stroke-linejoin="round" stroke-width="1.5"/>' +
                    '<path d="M34 2L15 21" stroke="#9FFDD3" stroke-linecap="round" stroke-width="1.5"/>' +
                  '</g>' +
                '</svg>' +
              '</div>' +
            '</div>' : '<div style="height:24px;"></div>') +
            '<div class="stage-footer">' +
              (animOn ? '<button type="button" class="btn-pause-motion" id="btnToggleAnim">' + (animPaused ? 'Lanjutkan Animasi' : 'Jeda Animasi') + '</button>' : '<span></span>') +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
                '<button type="button" class="btn-pause-motion" id="btnTemaLogin">' + (Tema.get() === 'dark' ? (IKON.sun + ' Mode Terang') : (IKON.moon + ' Mode Gelap')) + '</button>' +
                '<button type="button" class="btn-pause-motion" id="btnPwaInstall">' + IKON.download + ' Pasang Aplikasi</button>' +
              '</div>' +
            '</div>' +
          '</section>' +
          '<section class="login-panel">' +
            '<div class="login-card">' +
              '<div class="login-card-head">' +
                '<div class="login-icon-badge">' + IKON.origami + '</div>' +
                '<h2>' + esc(l.judulKartu) + '</h2>' +
                '<p>' + esc(l.subKartu) + '</p>' +
              '</div>' +
              demoBanner +
              '<form id="formLogin" novalidate>' +
                '<div class="field">' +
                  '<label for="inIdentitas">Email atau Kode Unik Sekretaris</label>' +
                  '<div class="input-wrap"><span class="input-icon">' + IKON.mail + '</span>' +
                    '<input id="inIdentitas" class="input has-icon" type="text" autocomplete="username" placeholder="sekretaris@instansi.go.id atau SEK-..." required>' +
                  '</div>' +
                '</div>' +
                '<div class="field">' +
                  '<label for="inSandi">Kata Sandi</label>' +
                  '<div class="input-wrap"><span class="input-icon">' + IKON.lock + '</span>' +
                    '<input id="inSandi" class="input has-icon has-right" type="password" autocomplete="current-password" placeholder="Masukkan kata sandi" required>' +
                    '<button type="button" class="btn-eye" id="btnEyeLogin" aria-label="Tampilkan atau sembunyikan kata sandi">' + IKON.eye + '</button>' +
                  '</div>' +
                '</div>' +
                '<div id="loginErrorBox" class="field-error" style="margin-bottom:12px;" role="alert"></div>' +
                '<div class="login-meta-row">' +
                  '<label class="check-inline"><input type="checkbox" id="chkIngat"> Ingat sesi di perangkat ini</label>' +
                  '<button type="button" class="link-btn" id="btnLupaSandi">Lupa kata sandi?</button>' +
                '</div>' +
                '<button type="submit" class="btn btn-primary btn-block" id="btnSubmitLogin">' + esc(l.labelTombol) + '</button>' +
              '</form>' +
              '<p style="margin:16px 0 0;text-align:center;font-size:12px;color:var(--text-muted);">' + esc(l.catatanKeamanan) + '</p>' +
            '</div>' +
          '</section>' +
        '</div>';

      var btnAnim = document.getElementById('btnToggleAnim');
      if (btnAnim) {
        btnAnim.onclick = function () {
          animPaused = !animPaused;
          var stg = document.getElementById('loginStage');
          if (stg) stg.classList.toggle('anim-paused', animPaused);
          btnAnim.textContent = animPaused ? 'Lanjutkan Animasi' : 'Jeda Animasi';
        };
      }
      var btnTemaL = document.getElementById('btnTemaLogin');
      if (btnTemaL) btnTemaL.onclick = function () { Tema.toggle(); };
      var btnPwa = document.getElementById('btnPwaInstall');
      if (btnPwa) btnPwa.onclick = triggerPwaInstall;
      document.getElementById('btnEyeLogin').onclick = function () {
        var inp = document.getElementById('inSandi');
        inp.type = inp.type === 'password' ? 'text' : 'password';
      };
      document.getElementById('btnLupaSandi').onclick = bukaModalLupaSandi;

      document.getElementById('formLogin').onsubmit = function (e) {
        e.preventDefault();
        var identitas = document.getElementById('inIdentitas').value.trim();
        var sandi = document.getElementById('inSandi').value;
        var ingat = document.getElementById('chkIngat').checked;
        var errBox = document.getElementById('loginErrorBox');
        var btn = document.getElementById('btnSubmitLogin');

        if (!identitas || !sandi) {
          errBox.textContent = 'Email atau Kode Unik dan Kata Sandi wajib diisi.';
          return;
        }
        errBox.textContent = '';
        btn.disabled = true;
        btn.textContent = 'Memverifikasi...';

        /* Login 1-Panggilan dengan _sesudah (Turbo2 §3.10) */
        T('auth.login', { identitas: identitas, sandi: sandi }, {
          lengkap: true,
          sesudah: [['auth.boot', {}], ['dash.data', {}], ['instansi.aset', {}]]
        }).then(function (res) {
          Sesi.simpan(res.data.token, res.data.me, ingat);
          var boot = res.sesudah && res.sesudah[0] && res.sesudah[0].ok ? res.sesudah[0].data : null;
          var aset = res.sesudah && res.sesudah[2] && res.sesudah[2].ok ? res.sesudah[2].data : { kop: '', ttd: '', stempel: '' };
          Sesi.aset = aset;
          if (boot) {
            Sesi.terapkanBoot(boot);
            if (res.sesudah[1] && res.sesudah[1].ok) {
              Data.c[Data.kunci('dash.data', {})] = { d: res.sesudah[1].data, t: Date.now(), h: hashData(res.sesudah[1].data) };
            }
            Router.ke('beranda');
          } else {
            return T('auth.boot', {}).then(function (b) {
              Sesi.terapkanBoot(b);
              Router.ke('beranda');
            });
          }
        }).catch(function (err) {
          errBox.textContent = err.message || 'Gagal masuk.';
        }).finally(function () {
          btn.disabled = false;
          btn.textContent = l.labelTombol || 'Masuk ke TEGAMI';
        });
      };
    }

    drawLogin(land);
    /* Segarkan teks landing page dari server di latar (jika diedit Sekretaris) */
    API.panggil('landing.get', {}, { diam: true }).then(function (srvLand) {
      if (srvLand && hashData(srvLand) !== hashData(land)) {
        try { localStorage.setItem('tegami_landing_cache', JSON.stringify(srvLand)); } catch (e) {}
        if (Router.aktif === 'login') drawLogin(srvLand);
      }
    }).catch(function () {});
  }

  function bukaModalLupaSandi() {
    var m = bukaModal('Pemulihan Kata Sandi Sekretaris',
      '<div class="seg-tabs" style="margin-bottom:16px;" id="tabResetMode">' +
        '<button type="button" class="seg-tab active" data-mode="otp">Via OTP Email</button>' +
        '<button type="button" class="seg-tab" data-mode="recovery">Via Recovery Key</button>' +
      '</div>' +
      '<div id="panelOtp">' +
        '<div class="field"><label for="rstEmail">Email Sekretaris Terdaftar</label><input id="rstEmail" class="input" type="email" placeholder="sekretaris@instansi.go.id"></div>' +
        '<button type="button" class="btn btn-secondary btn-block" id="btnKirimOtp" style="margin-bottom:14px;">Kirim Kode OTP 6 Digit</button>' +
        '<div class="field"><label for="rstOtp">Kode OTP</label><input id="rstOtp" class="input mono" placeholder="6 digit OTP"></div>' +
      '</div>' +
      '<div id="panelRcv" style="display:none;">' +
        '<div class="field"><label for="rstRcvKey">Kunci Pemulihan (Recovery Key)</label><input id="rstRcvKey" class="input mono" placeholder="RCV-XXXX-XXXX-XXXX"></div>' +
      '</div>' +
      '<div class="field"><label for="rstPassBaru">Kata Sandi Baru (Min. 8 Karakter)</label><input id="rstPassBaru" class="input" type="password" placeholder="Masukkan kata sandi baru"></div>' +
      '<div id="rstMsg" class="field-error" style="margin-bottom:10px;"></div>' +
      '<button type="button" class="btn btn-primary btn-block" id="btnProsesReset">Simpan Kata Sandi Baru</button>'
    );

    var mode = 'otp';
    document.getElementById('tabResetMode').onclick = function (e) {
      var btn = e.target.closest('button[data-mode]');
      if (!btn) return;
      mode = btn.dataset.mode;
      Array.prototype.forEach.call(document.querySelectorAll('#tabResetMode .seg-tab'), function (b) {
        b.classList.toggle('active', b.dataset.mode === mode);
      });
      document.getElementById('panelOtp').style.display = mode === 'otp' ? 'block' : 'none';
      document.getElementById('panelRcv').style.display = mode === 'recovery' ? 'block' : 'none';
    };

    document.getElementById('btnKirimOtp').onclick = function () {
      var email = document.getElementById('rstEmail').value.trim();
      var b = this;
      b.disabled = true;
      T('auth.lupaSandi', { email: email }).then(function (res) {
        toast(res.pesan || 'OTP terkirim.', 'ok');
      }).catch(function (err) {
        document.getElementById('rstMsg').textContent = err.message;
      }).finally(function () { b.disabled = false; });
    };

    document.getElementById('btnProsesReset').onclick = function () {
      var sandiBaru = document.getElementById('rstPassBaru').value;
      var payload = mode === 'otp'
        ? { metode: 'otp', otp: document.getElementById('rstOtp').value.trim(), sandiBaru: sandiBaru }
        : { metode: 'recovery', recoveryKey: document.getElementById('rstRcvKey').value.trim(), sandiBaru: sandiBaru };
      var b = this;
      b.disabled = true;
      T('auth.resetSandi', payload).then(function (res) {
        toast(res.pesan || 'Kata sandi diperbarui.', 'ok');
        m.tutup();
      }).catch(function (err) {
        document.getElementById('rstMsg').textContent = err.message;
      }).finally(function () { b.disabled = false; });
    };
  }

  /* === SHELL UTAMA WORKSPACE (Sidebar + Topbar + Multi-Instansi Switcher) === */
  var sbCollapsed = false;
  var sbMobileOpen = false;

  function renderShell(activeRoute, innerHtml) {
    var b = Sesi.boot || {};
    var instList = b.instansiList || [];
    var instAktifId = Sesi.instansiId();

    var menuGroups = [
      { label: 'UTAMA', items: [
        { id: 'beranda', label: 'Beranda', icon: IKON.home },
        { id: 'buat-surat', label: 'Buat Surat', icon: IKON.doc },
        { id: 'surat-kustom', label: 'Surat Kustom', icon: IKON.pen },
        { id: 'notulensi', label: 'Notulensi Suara', icon: IKON.mic }
      ]},
      { label: 'ARSIP DIGITAL', items: [
        { id: 'agenda-masuk', label: 'Surat Masuk', icon: IKON.inbox },
        { id: 'agenda-keluar', label: 'Surat Keluar', icon: IKON.outbox }
      ]},
      { label: 'INSTANSI & KEAMANAN', items: [
        { id: 'pengaturan', label: 'Kop, TTD & Sistem', icon: IKON.settings },
        { id: 'keamanan', label: 'Keamanan & Simulasi', icon: IKON.shield }
      ]}
    ];

    var navHtml = menuGroups.map(function (g) {
      return '<div class="sb-group-lbl sb-hide">' + g.label + '</div>' +
        g.items.map(function (it) {
          return '<button type="button" class="sb-item ' + (activeRoute === it.id ? 'active' : '') + '" data-route="' + it.id + '" aria-label="' + esc(it.label) + '">' +
            it.icon + '<span class="sb-hide">' + esc(it.label) + '</span></button>';
        }).join('');
    }).join('');

    var instOpts = instList.map(function (it) {
      return '<option value="' + esc(it.id) + '" ' + (it.id === instAktifId ? 'selected' : '') + '>' + esc(it.nama) + ' (' + esc(it.kode) + ')</option>';
    }).join('');

    document.getElementById('appRoot').innerHTML =
      '<div class="app-shell">' +
        '<div class="mobile-backdrop ' + (sbMobileOpen ? 'show' : '') + '" id="mobileBackdrop"></div>' +
        '<aside class="sidebar ' + (sbCollapsed ? 'collapsed' : '') + (sbMobileOpen ? ' open-mobile' : '') + '" id="appSidebar" aria-label="Navigasi Utama">' +
          '<div class="sb-head">' +
            '<div class="sb-brand">' + IKON.origami + '<div class="sb-hide"><div class="sb-title">TEGAMI</div><div class="sb-role">Sekretaris Aktif</div></div></div>' +
            '<button type="button" class="sb-toggle" id="btnCollapseSb" aria-label="Perkecil atau perlebar sidebar">&#9776;</button>' +
          '</div>' +
          '<nav class="sb-nav" id="sbNav">' + navHtml + '</nav>' +
          '<div class="sb-foot">' +
            '<button type="button" class="sb-item" id="btnPwaSidebar" style="margin-bottom:6px;color:#A7F3D0;">' + IKON.download + '<span class="sb-hide">Pasang Aplikasi</span></button>' +
            '<button type="button" class="sb-logout" id="btnLogoutApp">' + IKON.logout + '<span class="sb-hide">Keluar</span></button>' +
          '</div>' +
        '</aside>' +
        '<div class="main-col">' +
          '<header class="topbar">' +
            '<div class="topbar-left">' +
              '<button type="button" class="mobile-menu-btn" id="btnMobileMenu" aria-label="Buka menu navigasi">' + IKON.menu + '</button>' +
              '<div class="topbar-inst">' +
                '<select class="inst-select" id="selInstansiAktif" aria-label="Pilih Database Instansi">' + instOpts + '</select>' +
                '<button type="button" class="btn btn-secondary btn-sm" id="btnTambahInstansi" title="Buat Database Spreadsheet Terpisah untuk Instansi Baru">+ Instansi</button>' +
              '</div>' +
            '</div>' +
            '<div class="topbar-actions">' +
              '<button type="button" class="btn-theme-toggle" id="btnTemaApp" aria-label="Ganti Mode Terang atau Gelap" title="Ganti Mode Terang / Gelap">' + (Tema.get() === 'dark' ? IKON.sun : IKON.moon) + '</button>' +
              '<button type="button" class="btn btn-secondary btn-sm" id="btnQuickMasuk">+ Masuk</button>' +
              '<button type="button" class="btn btn-primary btn-sm" id="btnQuickKeluar">+ Buat Surat</button>' +
            '</div>' +
          '</header>' +
          '<main class="page-body" id="pageBody">' + innerHtml + '</main>' +
        '</div>' +
      '</div>';

    var toggleDrawer = function (open) {
      sbMobileOpen = open;
      document.getElementById('appSidebar').classList.toggle('open-mobile', sbMobileOpen);
      var bd = document.getElementById('mobileBackdrop');
      if (bd) bd.classList.toggle('show', sbMobileOpen);
    };
    document.getElementById('btnCollapseSb').onclick = function () {
      if (win.innerWidth <= 860) { toggleDrawer(false); } else { sbCollapsed = !sbCollapsed; document.getElementById('appSidebar').classList.toggle('collapsed', sbCollapsed); }
    };
    document.getElementById('btnMobileMenu').onclick = function () { toggleDrawer(!sbMobileOpen); };
    document.getElementById('mobileBackdrop').onclick = function () { toggleDrawer(false); };
    document.getElementById('btnTemaApp').onclick = function () { Tema.toggle(); };
    document.getElementById('btnPwaSidebar').onclick = function () { toggleDrawer(false); triggerPwaInstall(); };
    document.getElementById('sbNav').onclick = function (e) {
      var btn = e.target.closest('button[data-route]');
      if (!btn) return;
      sbMobileOpen = false;
      Router.ke(btn.dataset.route);
    };
    /* Prefetch niat saat kursor/jari menyentuh menu (Turbo2 §4.4) */
    ['mouseover', 'touchstart', 'focusin'].forEach(function (ev) {
      document.getElementById('sbNav').addEventListener(ev, function (e) {
        var btn = e.target.closest && e.target.closest('button[data-route]');
        if (!btn) return;
        var r = btn.dataset.route;
        var id = Sesi.instansiId();
        if (r === 'agenda-masuk' || r === 'agenda-keluar') Data.prefetch([['agenda.list', { instansiId: id }]], true);
        if (r === 'notulensi') Data.prefetch([['notulensi.list', { instansiId: id }]], true);
        if (r === 'keamanan') Data.prefetch([['security.status', {}]], true);
      }, { passive: true });
    });

    document.getElementById('selInstansiAktif').onchange = function () {
      Sesi.pilihInstansi(this.value).then(function () { toast('Database instansi berhasil diganti.', 'ok'); });
    };
    document.getElementById('btnTambahInstansi').onclick = bukaModalInstansiBaru;
    document.getElementById('btnQuickMasuk').onclick = function () { Router.ke('agenda-masuk'); setTimeout(bukaDrawerCatatMasuk, 80); };
    document.getElementById('btnQuickKeluar').onclick = function () { Router.ke('buat-surat'); };
    document.getElementById('btnLogoutApp').onclick = function () {
      Sesi.hapus();
      Router.ke('login');
      toast('Anda telah keluar dari TEGAMI.', 'info');
    };
  }

  function bukaModalInstansiBaru() {
    var m = bukaModal('Tambah Instansi Baru (Database Spreadsheet Terpisah)',
      '<p style="font-size:13.5px;color:var(--text-muted);margin-top:0;">Setiap instansi baru otomatis mendapatkan file Google Spreadsheet &amp; folder Google Drive terpisah agar kueri tetap cepat meski data bertumbuh.</p>' +
      '<div class="field"><label for="newInstNama">Nama Instansi / Sekolah / Desa / Koperasi</label><input id="newInstNama" class="input" placeholder="Contoh: SMAN 1 Nusantara"></div>' +
      '<div class="field"><label for="newInstKode">Kode Singkat Instansi (untuk Nomor Surat)</label><input id="newInstKode" class="input mono" placeholder="Contoh: SMAN1"></div>' +
      '<button type="button" class="btn btn-primary btn-block" id="btnSimpanInstBaru">Buat Database Instansi</button>'
    );
    document.getElementById('btnSimpanInstBaru').onclick = function () {
      var nama = document.getElementById('newInstNama').value.trim();
      var kode = document.getElementById('newInstKode').value.trim();
      var b = this;
      if (!nama || !kode) { toast('Nama dan kode instansi wajib diisi.', 'err'); return; }
      b.disabled = true; b.textContent = 'Membuat database terpisah...';
      T('instansi.buat', { nama: nama, kode: kode }).then(function (res) {
        toast(res.pesan, 'ok');
        m.tutup();
        return Sesi.pilihInstansi(res.instansi.id);
      }).catch(function (err) { toast(err.message, 'err'); })
        .finally(function () { b.disabled = false; b.textContent = 'Buat Database Instansi'; });
    };
  }

  /* === HALAMAN 2: BERANDA KERJA SEKRETARIS === */
  function renderBeranda(seq) {
    renderShell('beranda',
      '<div class="grid-3"><div class="card"><div class="skel" style="width:60%;"></div></div><div class="card"><div class="skel" style="width:60%;"></div></div><div class="card"><div class="skel" style="width:60%;"></div></div></div>'
    );
    var instId = Sesi.instansiId();
    Q('dash.data', { instansiId: instId }).then(function (d) {
      if (seq !== Router.seq || !d) return;
      var body = document.getElementById('pageBody');
      if (!body) return;

      var setupBanner = !d.profilLengkap
        ? '<div class="setup-banner"><div><b>Lengkapi Kop Surat, TTD, dan Stempel Instansi</b><div style="font-size:13px;color:var(--emerald-900);">Atur aset resmi instansi satu kali agar seluruh surat langsung siap ekspor PDF A4.</div></div>' +
          '<button type="button" class="btn btn-primary btn-sm" id="btnBannerSetup">Buka Pengaturan</button></div>'
        : '';

      var quickTemplates = [
        { id: 'um_undangan', judul: 'Undangan Rapat', sub: 'Agenda internal & eksternal' },
        { id: 'um_tugas', judul: 'SPT / Surat Tugas', sub: 'Penugasan resmi pegawai' },
        { id: 'desa_sktm', judul: 'SKTM / Domisili Desa', sub: 'Layanan administrasi warga' },
        { id: 'keu_invoice', judul: 'Invoice / PO', sub: 'Tagihan & pengadaan barang' },
        { id: 'sek_siswa_aktif', judul: 'Keterangan Siswa Aktif', sub: 'Administrasi sekolah' },
        { id: '__kustom__', judul: 'Surat Kustom', sub: 'Susun format bebas ber-kop' }
      ];

      var aktHtml = d.aktivitas && d.aktivitas.length
        ? d.aktivitas.map(function (a) {
            var cls = a.status === 'Perlu Disposisi' ? 'pill-warn' : (a.status === 'Draft' ? 'pill-draft' : 'pill-ok');
            return '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:10px 0;border-bottom:1px solid var(--border-color);">' +
              '<div style="min-width:0;"><div style="font-weight:600;font-size:13.5px;">' + esc(a.judul) + '</div>' +
              '<div class="mono" style="font-size:12px;color:var(--text-muted);">' + esc(a.nomor) + ' | ' + esc(a.tanggal) + '</div></div>' +
              '<span class="pill ' + cls + '">' + esc(a.status) + '</span></div>';
          }).join('')
        : '<div class="empty-box"><p style="margin:0 0 12px;color:var(--text-muted);">Belum ada aktivitas surat pada instansi ini. Mulai buat surat pertama atau catat surat masuk.</p>' +
          '<button type="button" class="btn btn-primary btn-sm" id="btnEmptyBuat">+ Buat Surat Baru</button></div>';

      body.innerHTML =
        setupBanner +
        '<div class="grid-3">' +
          '<div class="card"><div class="card-sub">Nomor Surat Terakhir</div><div class="stat-val mono">' + esc(d.nomorTerakhir) + '</div><div class="card-sub mono" style="font-size:11.5px;">Pola: ' + esc(d.polaNomor) + '</div></div>' +
          '<div class="card"><div class="card-sub">Surat Tercatat Bulan Ini</div><div class="stat-val">' + (d.masukBulanIni + d.keluarBulanIni) + ' Dokumen</div><div class="card-sub">Masuk: ' + d.masukBulanIni + ' | Keluar: ' + d.keluarBulanIni + '</div></div>' +
          '<div class="card"><div class="card-sub">Total Arsip &amp; Notulensi</div><div class="stat-val">' + (d.totalMasuk + d.totalKeluar) + ' Surat</div><div class="card-sub">Notulensi Rapat Tersimpan: ' + d.totalNotulensi + '</div></div>' +
        '</div>' +
        '<div class="dash-split">' +
          '<div class="card"><h2 class="card-title">Template Cepat &amp; Tugas Harian</h2><p class="card-sub" style="margin-bottom:14px;">Pilih jenis surat lintas sektor untuk langsung menyusun dokumen A4.</p>' +
            '<div class="grid-2">' +
              quickTemplates.map(function (qt) {
                return '<button type="button" class="quick-tile" data-qtid="' + qt.id + '"><span class="tile-icon">' + IKON.doc + '</span><div><div style="font-weight:700;font-size:14px;color:var(--text-main);">' + esc(qt.judul) + '</div><div style="font-size:12.5px;color:var(--text-muted);">' + esc(qt.sub) + '</div></div></button>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><h2 class="card-title" style="margin:0;">Aktivitas Surat Terbaru</h2><button type="button" class="link-btn" id="btnLihatAgenda">Lihat Semua</button></div>' +
            aktHtml +
          '</div>' +
        '</div>';

      if (document.getElementById('btnBannerSetup')) document.getElementById('btnBannerSetup').onclick = function () { Router.ke('pengaturan'); };
      if (document.getElementById('btnEmptyBuat')) document.getElementById('btnEmptyBuat').onclick = function () { Router.ke('buat-surat'); };
      document.getElementById('btnLihatAgenda').onclick = function () { Router.ke('agenda-keluar'); };
      Array.prototype.forEach.call(body.querySelectorAll('button[data-qtid]'), function (btn) {
        btn.onclick = function () {
          var qid = btn.dataset.qtid;
          if (qid === '__kustom__') { Router.ke('surat-kustom'); return; }
          selectedTplId = qid;
          Router.ke('buat-surat');
        };
      });
    });

    /* Prefetch menu teratas saat idle */
    Data.prefetch([['agenda.list', { instansiId: instId }], ['template.list', { instansiId: instId }]]);
  }

  /* === HALAMAN 3: KATALOG TEMPLATE & STUDIO SPLIT-VIEW A4 === */
  var selectedTplId = 'um_undangan';
  var selectedKat = 'Semua';
  var mobileTabStudio = 'form';

  function renderBuatSurat(seq) {
    var instId = Sesi.instansiId();
    var allTpl = win.TegamiTemplates.LIST.slice();
    var kodeList = (Sesi.boot && Sesi.boot.kodeKlasifikasi) || [];

    Q('template.list', { instansiId: instId }).then(function (customList) {
      if (seq !== Router.seq) return;
      var kustomMapped = (customList || []).map(function (c) {
        return {
          id: c.id, kategori: 'Template Saya', nama: c.nama, kodeDefault: c.kodeDefault || '005',
          peruntukan: c.peruntukan || '', isiHtmlBawaan: c.isiHtml || '',
          fields: [
            { key: 'tujuan', label: 'Kepada / Tujuan', tipe: 'text', def: 'Bapak/Ibu Pimpinan', ph: '' },
            { key: 'perihal', label: 'Perihal', tipe: 'text', def: c.nama, ph: '' }
          ],
          renderBody: function () { return c.isiHtml || ''; }
        };
      });
      var daftarGabung = allTpl.concat(kustomMapped);
      var tplAktif = daftarGabung.find(function (t) { return t.id === selectedTplId; }) || daftarGabung[0];

      var formVals = {
        kodeKlasifikasi: tplAktif.kodeDefault || '005',
        tanggalSurat: new Date().toISOString().slice(0, 10),
        modeNomor: 'otomatis',
        nomorManual: '',
        ttdCfg: buatStateTtdDefault(),
        tampilKop: true, tampilTtd: true, tampilStempel: true
      };
      (tplAktif.fields || []).forEach(function (fl) { formVals[fl.key] = fl.def || ''; });

      function buildCurrentA4() {
        var no = pratinjauNomor(formVals.kodeKlasifikasi, formVals.tanggalSurat, formVals.nomorManual, formVals.modeNomor);
        var bodyHtml = tplAktif.renderBody(formVals);
        return bangunHtmlA4({
          judulAtas: tplAktif.nama,
          nomor: no,
          perihal: formVals.perihal || tplAktif.nama,
          tujuan: formVals.tujuan || '',
          peruntukan: tplAktif.peruntukan || '',
          tanggal: formVals.tanggalSurat,
          ttdCfg: formVals.ttdCfg,
          isiHtml: bodyHtml,
          tampilKop: formVals.tampilKop,
          tampilTtd: formVals.tampilTtd,
          tampilStempel: formVals.tampilStempel
        });
      }

      function paintStudio() {
        var filtered = daftarGabung.filter(function (t) {
          var q = (document.getElementById('inpCariTpl') ? document.getElementById('inpCariTpl').value : '').toLowerCase();
          var cocokKat = selectedKat === 'Semua' || t.kategori === selectedKat;
          var cocokCari = !q || t.nama.toLowerCase().indexOf(q) > -1 || t.kategori.toLowerCase().indexOf(q) > -1;
          return cocokKat && cocokCari;
        });

        var tplOptions = filtered.map(function (t) {
          return '<option value="' + esc(t.id) + '" ' + (t.id === tplAktif.id ? 'selected' : '') + '>[' + esc(t.kategori) + '] ' + esc(t.nama) + '</option>';
        }).join('');

        var kodeOpts = kodeList.map(function (k) {
          return '<option value="' + esc(k.kode) + '" ' + (k.kode === formVals.kodeKlasifikasi ? 'selected' : '') + '>' + esc(k.label) + '</option>';
        }).join('');

        var dynamicInputs = (tplAktif.fields || []).map(function (fl) {
          if (fl.tipe === 'textarea') {
            return '<div class="field"><label for="fld_' + fl.key + '">' + esc(fl.label) + '</label>' +
              '<textarea id="fld_' + fl.key + '" class="textarea" data-key="' + fl.key + '">' + esc(formVals[fl.key]) + '</textarea></div>';
          }
          return '<div class="field"><label for="fld_' + fl.key + '">' + esc(fl.label) + '</label>' +
            '<input id="fld_' + fl.key + '" class="input" type="' + (fl.tipe === 'date' ? 'date' : 'text') + '" data-key="' + fl.key + '" value="' + esc(formVals[fl.key]) + '"></div>';
        }).join('');

        var html =
          '<div class="card" style="margin-bottom:16px;padding:14px 16px;">' +
            '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:10px;">' +
              '<input id="inpCariTpl" class="input" style="max-width:340px;" placeholder="Cari 36+ template (Undangan, SKTM, Invoice, Siswa...)" aria-label="Cari template surat">' +
              '<span style="font-size:12.5px;color:var(--text-muted);">Tersedia ' + daftarGabung.length + ' template siap pakai</span>' +
            '</div>' +
            '<div class="cat-strip" id="catStrip">' +
              win.TegamiTemplates.KATEGORI.map(function (k) {
                return '<button type="button" class="cat-pill ' + (selectedKat === k ? 'active' : '') + '" data-kat="' + esc(k) + '">' + esc(k) + '</button>';
              }).join('') +
            '</div>' +
            '<div class="field" style="margin-bottom:0;"><label for="selTplPilih">Pilih Template Surat (' + filtered.length + ' cocok)</label>' +
              '<select id="selTplPilih" class="select">' + (tplOptions || '<option value="">Tidak ada template cocok</option>') + '</select></div>' +
          '</div>' +
          '<div class="seg-tabs mobile-studio-tabs" id="mobStudioTabs">' +
            '<button type="button" class="seg-tab ' + (mobileTabStudio === 'form' ? 'active' : '') + '" data-mt="form">Isi Form</button>' +
            '<button type="button" class="seg-tab ' + (mobileTabStudio === 'preview' ? 'active' : '') + '" data-mt="preview">Pratinjau A4</button>' +
          '</div>' +
          '<div class="studio-grid">' +
            '<div class="studio-form ' + (mobileTabStudio === 'preview' ? 'mobile-hidden' : '') + '">' +
              '<div style="margin-bottom:14px;"><span class="pill pill-ok">' + esc(tplAktif.kategori) + '</span>' +
              '<h2 style="margin:6px 0 2px;font-size:19px;">' + esc(tplAktif.nama) + '</h2>' +
              '<p style="margin:0;font-size:12.5px;color:var(--text-muted);">' + esc(tplAktif.peruntukan || '') + '</p></div>' +
              '<div class="subtle-box" style="margin-bottom:16px;">' +
                '<div class="field" style="margin-bottom:10px;"><label for="selModeNomor">Mode Penomoran Surat</label><select id="selModeNomor" class="select">' +
                  '<option value="otomatis" ' + (formVals.modeNomor === 'otomatis' ? 'selected' : '') + '>Otomatis (Ikut Urutan Counter Instansi)</option>' +
                  '<option value="manual" ' + (formVals.modeNomor === 'manual' ? 'selected' : '') + '>Tulis Nomor Sendiri (Independen, Tidak Mengubah Urutan)</option>' +
                  '<option value="tanpa" ' + (formVals.modeNomor === 'tanpa' ? 'selected' : '') + '>Tanpa Nomor Surat</option>' +
                '</select></div>' +
                '<div class="grid-2">' +
                  '<div class="field" style="margin-bottom:8px;"><label for="selKodeSurat">Kode Klasifikasi</label><select id="selKodeSurat" class="select">' + kodeOpts + '<option value="CUSTOM">Ketik Kode Bebas...</option></select></div>' +
                  '<div class="field" style="margin-bottom:8px;"><label for="inTglSurat">Tanggal Surat</label><input id="inTglSurat" class="input" type="date" value="' + esc(formVals.tanggalSurat) + '"></div>' +
                '</div>' +
                '<div class="field" style="margin-bottom:8px;"><label for="inKodeBebas">Kode Surat Aktif</label><input id="inKodeBebas" class="input mono" value="' + esc(formVals.kodeKlasifikasi) + '"></div>' +
                '<div id="wrapNoManual" style="display:' + (formVals.modeNomor === 'manual' ? 'block' : 'none') + ';margin-bottom:8px;">' +
                  '<div class="field" style="margin-bottom:0;"><label for="inNoManual">Nomor Surat Sendiri</label><input id="inNoManual" class="input mono" placeholder="Contoh: 099/KHUSUS/2026" value="' + esc(formVals.nomorManual) + '"></div>' +
                '</div>' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:4px;">' +
                  '<span class="mono" id="prevNomorLabel" style="font-weight:700;color:var(--emerald-500);font-size:13.5px;">' + esc(pratinjauNomor(formVals.kodeKlasifikasi, formVals.tanggalSurat, formVals.nomorManual, formVals.modeNomor) || 'Tanpa Nomor') + '</span>' +
                  '<span style="font-size:11.5px;color:var(--text-muted);">' + (formVals.modeNomor === 'otomatis' ? 'Urutan naik otomatis saat terbit' : 'Counter otomatis tidak berubah') + '</span>' +
                '</div>' +
              '</div>' +
              '<div id="dynFieldsWrap">' + dynamicInputs + '</div>' +
              '<div id="panelTtdHost">' + renderPanelTtdHtml(formVals.ttdCfg) + '</div>' +
              '<div style="display:flex;flex-wrap:wrap;gap:14px;padding:4px 0 16px;">' +
                '<label class="check-inline"><input type="checkbox" id="chkKop" ' + (formVals.tampilKop ? 'checked' : '') + '> Kop Surat</label>' +
                '<label class="check-inline"><input type="checkbox" id="chkTtd" ' + (formVals.tampilTtd ? 'checked' : '') + '> TTD Digital</label>' +
                '<label class="check-inline"><input type="checkbox" id="chkStempel" ' + (formVals.tampilStempel ? 'checked' : '') + '> Stempel</label>' +
              '</div>' +
              '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
                '<button type="button" class="btn btn-primary" id="btnTerbitUnduh" style="flex:1;">Terbitkan &amp; Unduh PDF</button>' +
                '<button type="button" class="btn btn-secondary" id="btnCetakVektor">Cetak PDF Vektor</button>' +
              '</div>' +
            '</div>' +
            '<div class="studio-preview-pane ' + (mobileTabStudio === 'form' ? 'mobile-hidden' : '') + '">' +
              '<div class="a4-scale-wrap" id="a4PreviewHost">' + buildCurrentA4() + '</div>' +
            '</div>' +
          '</div>';

        renderShell('buat-surat', html);

        var refreshPreview = function () {
          var host = document.getElementById('a4PreviewHost');
          var lbl = document.getElementById('prevNomorLabel');
          if (host) host.innerHTML = buildCurrentA4();
          if (lbl) lbl.textContent = pratinjauNomor(formVals.kodeKlasifikasi, formVals.tanggalSurat, formVals.nomorManual, formVals.modeNomor) || 'Tanpa Nomor';
        };
        var repaintTtdPanel = function () {
          var ttdHost = document.getElementById('panelTtdHost');
          if (!ttdHost) return;
          ttdHost.innerHTML = renderPanelTtdHtml(formVals.ttdCfg);
          bindPanelTtdEvents(ttdHost, formVals.ttdCfg, refreshPreview, repaintTtdPanel);
          refreshPreview();
        };
        bindPanelTtdEvents(document.getElementById('panelTtdHost'), formVals.ttdCfg, refreshPreview, repaintTtdPanel);

        document.getElementById('catStrip').onclick = function (e) {
          var b = e.target.closest('button[data-kat]');
          if (!b) return;
          selectedKat = b.dataset.kat;
          paintStudio();
        };
        document.getElementById('inpCariTpl').oninput = function () {
          var q = this.value.toLowerCase();
          var f2 = daftarGabung.filter(function (t) {
            return (selectedKat === 'Semua' || t.kategori === selectedKat) && (!q || t.nama.toLowerCase().indexOf(q) > -1);
          });
          document.getElementById('selTplPilih').innerHTML = f2.map(function (t) {
            return '<option value="' + esc(t.id) + '" ' + (t.id === tplAktif.id ? 'selected' : '') + '>[' + esc(t.kategori) + '] ' + esc(t.nama) + '</option>';
          }).join('') || '<option value="">Tidak ada yang cocok</option>';
        };
        document.getElementById('selTplPilih').onchange = function () {
          if (!this.value) return;
          selectedTplId = this.value;
          renderBuatSurat(seq);
        };
        if (document.getElementById('mobStudioTabs')) {
          document.getElementById('mobStudioTabs').onclick = function (e) {
            var b = e.target.closest('button[data-mt]');
            if (!b) return;
            mobileTabStudio = b.dataset.mt;
            paintStudio();
          };
        }
        document.getElementById('selKodeSurat').onchange = function () {
          if (this.value !== 'CUSTOM') {
            formVals.kodeKlasifikasi = this.value;
            document.getElementById('inKodeBebas').value = this.value;
            refreshPreview();
          } else {
            document.getElementById('inKodeBebas').focus();
          }
        };
        document.getElementById('selModeNomor').onchange = function () {
          formVals.modeNomor = this.value;
          document.getElementById('wrapNoManual').style.display = this.value === 'manual' ? 'block' : 'none';
          refreshPreview();
        };
        document.getElementById('inKodeBebas').oninput = function () { formVals.kodeKlasifikasi = this.value; refreshPreview(); };
        document.getElementById('inTglSurat').onchange = function () { formVals.tanggalSurat = this.value; refreshPreview(); };
        document.getElementById('inNoManual').oninput = function () { formVals.nomorManual = this.value; refreshPreview(); };
        document.getElementById('chkKop').onchange = function () { formVals.tampilKop = this.checked; refreshPreview(); };
        document.getElementById('chkTtd').onchange = function () { formVals.tampilTtd = this.checked; refreshPreview(); };
        document.getElementById('chkStempel').onchange = function () { formVals.tampilStempel = this.checked; refreshPreview(); };

        Array.prototype.forEach.call(document.querySelectorAll('#dynFieldsWrap [data-key]'), function (el) {
          el.oninput = function () { formVals[el.dataset.key] = el.value; refreshPreview(); };
        });

        document.getElementById('btnCetakVektor').onclick = function () {
          win.TegamiPdf.cetakPdfVektor(buildCurrentA4(), tplAktif.nama);
        };

        document.getElementById('btnTerbitUnduh').onclick = function () {
          var b = this;
          b.disabled = true;
          b.textContent = 'Menerbitkan & Membuat PDF...';
          var isiHtml = tplAktif.renderBody(formVals);
          var daftarNamaTtd = formVals.ttdCfg.slots.filter(function (s) { return s.aktif; }).map(function (s) { return s.nama; }).join(' / ');
          T('surat.terbitkan', {
            instansiId: Sesi.instansiId(),
            tanggalSurat: formVals.tanggalSurat,
            kodeKlasifikasi: formVals.kodeKlasifikasi,
            modeNomor: formVals.modeNomor,
            nomorManual: formVals.nomorManual,
            kategori: tplAktif.kategori,
            namaTemplate: tplAktif.nama,
            peruntukan: tplAktif.peruntukan,
            tujuan: formVals.tujuan || '',
            perihal: formVals.perihal || tplAktif.nama,
            isiHtml: isiHtml,
            penandaTangan: daftarNamaTtd,
            tataLetakTtd: formVals.ttdCfg
          }).then(function (res) {
            if (Sesi.boot && Sesi.boot.profil) Sesi.boot.profil.urutTerakhir = res.urutTerakhir;
            var htmlFinal = bangunHtmlA4({
              judulAtas: tplAktif.nama,
              nomor: res.surat.nomorSurat === 'TANPA-NOMOR' ? '' : res.surat.nomorSurat,
              perihal: res.surat.perihal,
              tujuan: res.surat.tujuan,
              peruntukan: res.surat.peruntukan,
              tanggal: res.surat.tanggalSurat,
              ttdCfg: formVals.ttdCfg,
              isiHtml: isiHtml,
              kodeVerifikasi: res.surat.kodeVerifikasi,
              tampilKop: formVals.tampilKop,
              tampilTtd: formVals.tampilTtd,
              tampilStempel: formVals.tampilStempel
            });
            document.getElementById('a4PreviewHost').innerHTML = htmlFinal;
            toast(res.pesan, 'ok');
            return win.TegamiPdf.unduhPdfLangsung(htmlFinal, res.surat.nomorSurat + '_' + tplAktif.nama);
          }).catch(function (err) {
            toast(err.message, 'err');
          }).finally(function () {
            b.disabled = false;
            b.textContent = 'Terbitkan & Unduh PDF';
          });
        };
      }

      paintStudio();
    });
  }

  /* === HALAMAN 4: PEMBUAT SURAT KUSTOM (Rich Editor + Peruntukan) === */
  function renderSuratKustom() {
    var pr = (Sesi.boot && Sesi.boot.profil) || {};
    var kodeList = (Sesi.boot && Sesi.boot.kodeKlasifikasi) || [];
    var st = {
      judul: 'Surat Keterangan Resmi',
      kategori: 'Umum',
      kodeKlasifikasi: 'KET',
      peruntukan: 'Keperluan administrasi resmi instansi',
      tujuan: 'Pihak Terkait',
      tanggalSurat: new Date().toISOString().slice(0, 10),
      modeNomor: 'otomatis',
      nomorManual: '',
      ttdCfg: buatStateTtdDefault(),
      isiHtml: '<p>Yang bertanda tangan di bawah ini menerangkan dengan sebenarnya bahwa dokumen ini diterbitkan secara resmi oleh instansi untuk keperluan yang tercantum di atas.</p><p>Demikian surat ini dibuat agar dapat dipergunakan sebagaimana mestinya.</p>',
      simpanTemplate: false,
      tampilKop: true, tampilTtd: true, tampilStempel: true
    };

    function buildKustomA4(kodeVerif, noFix) {
      return bangunHtmlA4({
        judulAtas: st.judul,
        nomor: noFix !== undefined ? noFix : pratinjauNomor(st.kodeKlasifikasi, st.tanggalSurat, st.nomorManual, st.modeNomor),
        perihal: st.judul,
        tujuan: st.tujuan,
        peruntukan: st.peruntukan,
        tanggal: st.tanggalSurat,
        ttdCfg: st.ttdCfg,
        isiHtml: st.isiHtml,
        kodeVerifikasi: kodeVerif || '',
        tampilKop: st.tampilKop, tampilTtd: st.tampilTtd, tampilStempel: st.tampilStempel
      });
    }

    var ksMobTab = 'form';
    renderShell('surat-kustom',
      '<div class="seg-tabs mobile-studio-tabs" id="ksMobTabs">' +
        '<button type="button" class="seg-tab active" data-mt="form">Isi Form</button>' +
        '<button type="button" class="seg-tab" data-mt="preview">Pratinjau A4</button>' +
      '</div>' +
      '<div class="studio-grid">' +
        '<div class="studio-form" id="ksFormPane">' +
          '<h2 style="margin:0 0 4px;font-size:19px;">Buat Surat Sendiri (Kustom)</h2>' +
          '<p class="card-sub" style="margin-bottom:14px;">Susun format surat bebas lengkap dengan peruntukannya, dan simpan sebagai template untuk pemakaian ulang.</p>' +
          '<div class="field"><label for="ksJudul">Judul Surat</label><input id="ksJudul" class="input" value="' + esc(st.judul) + '"></div>' +
          '<div class="grid-2">' +
            '<div class="field"><label for="ksKat">Kategori Instansi</label><select id="ksKat" class="select">' +
              win.TegamiTemplates.KATEGORI.filter(function (k) { return k !== 'Semua' && k !== 'Template Saya'; }).map(function (k) {
                return '<option value="' + esc(k) + '">' + esc(k) + '</option>';
              }).join('') + '</select></div>' +
            '<div class="field"><label for="ksKode">Kode Klasifikasi</label><input id="ksKode" class="input mono" list="dlKodeStd" value="' + esc(st.kodeKlasifikasi) + '">' +
              '<datalist id="dlKodeStd">' + kodeList.map(function (k) { return '<option value="' + esc(k.kode) + '">' + esc(k.label) + '</option>'; }).join('') + '</datalist></div>' +
          '</div>' +
          '<div class="field"><label for="ksPeruntukan">Peruntukan Surat (Untuk keperluan apa)</label><input id="ksPeruntukan" class="input" value="' + esc(st.peruntukan) + '"></div>' +
          '<div class="grid-2">' +
            '<div class="field"><label for="ksTujuan">Tujuan / Penerima</label><input id="ksTujuan" class="input" value="' + esc(st.tujuan) + '"></div>' +
            '<div class="field"><label for="ksTgl">Tanggal Surat</label><input id="ksTgl" class="input" type="date" value="' + esc(st.tanggalSurat) + '"></div>' +
          '</div>' +
          '<div class="grid-2">' +
            '<div class="field"><label for="ksModeNomor">Mode Nomor Surat</label><select id="ksModeNomor" class="select">' +
              '<option value="otomatis">Otomatis (Ikut Urutan)</option>' +
              '<option value="manual">Tulis Nomor Sendiri (Tidak Ikut Urutan)</option>' +
              '<option value="tanpa">Tanpa Nomor Surat</option>' +
            '</select></div>' +
            '<div class="field" id="ksManualWrap" style="display:none;"><label for="ksNoManual">Nomor Surat Sendiri</label><input id="ksNoManual" class="input mono" placeholder="Misal: 012/KHUSUS/2026"></div>' +
          '</div>' +
          '<div class="field"><label>Isi Surat (Rich Text Editor)</label>' +
            '<div class="rte-toolbar" id="rteBar">' +
              '<button type="button" class="rte-btn" data-cmd="bold" title="Tebal">B</button>' +
              '<button type="button" class="rte-btn" data-cmd="italic" title="Miring"><i>I</i></button>' +
              '<button type="button" class="rte-btn" data-cmd="underline" title="Garis Bawah"><u>U</u></button>' +
              '<button type="button" class="rte-btn" data-cmd="justifyLeft" title="Rata Kiri">Kiri</button>' +
              '<button type="button" class="rte-btn" data-cmd="justifyCenter" title="Rata Tengah">Tengah</button>' +
              '<button type="button" class="rte-btn" data-cmd="justifyFull" title="Rata Kiri-Kanan">Justify</button>' +
              '<button type="button" class="rte-btn" data-cmd="insertUnorderedList" title="Poin">Poin</button>' +
              '<button type="button" class="rte-btn" data-cmd="insertOrderedList" title="Nomor">1.2.</button>' +
            '</div>' +
            '<div id="ksEditor" class="rte-area" contenteditable="true">' + st.isiHtml + '</div>' +
          '</div>' +
          '<div id="ksTtdHost">' + renderPanelTtdHtml(st.ttdCfg) + '</div>' +
          '<label class="check-inline" style="margin-bottom:14px;"><input type="checkbox" id="ksSimpanTpl"> Simpan format ini ke Template Saya</label>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
            '<button type="button" class="btn btn-primary" id="btnKsTerbit" style="flex:1;">Terbitkan &amp; Unduh PDF</button>' +
            '<button type="button" class="btn btn-secondary" id="btnKsCetak">Cetak PDF Vektor</button>' +
          '</div>' +
        '</div>' +
        '<div class="studio-preview-pane mobile-hidden" id="ksPrevPane"><div class="a4-scale-wrap" id="ksPreviewHost">' + buildKustomA4() + '</div></div>' +
      '</div>'
    );
    if (document.getElementById('ksMobTabs')) {
      document.getElementById('ksMobTabs').onclick = function (e) {
        var b = e.target.closest('button[data-mt]');
        if (!b) return;
        ksMobTab = b.dataset.mt;
        Array.prototype.forEach.call(this.querySelectorAll('.seg-tab'), function (x) { x.classList.toggle('active', x.dataset.mt === ksMobTab); });
        document.getElementById('ksFormPane').classList.toggle('mobile-hidden', ksMobTab === 'preview');
        document.getElementById('ksPrevPane').classList.toggle('mobile-hidden', ksMobTab === 'form');
      };
    }

    var updatePrev = function () {
      var h = document.getElementById('ksPreviewHost');
      if (h) h.innerHTML = buildKustomA4();
    };
    var repaintKsTtd = function () {
      var host = document.getElementById('ksTtdHost');
      if (!host) return;
      host.innerHTML = renderPanelTtdHtml(st.ttdCfg);
      bindPanelTtdEvents(host, st.ttdCfg, updatePrev, repaintKsTtd);
      updatePrev();
    };
    bindPanelTtdEvents(document.getElementById('ksTtdHost'), st.ttdCfg, updatePrev, repaintKsTtd);
    document.getElementById('ksModeNomor').onchange = function () {
      st.modeNomor = this.value;
      document.getElementById('ksManualWrap').style.display = this.value === 'manual' ? 'block' : 'none';
      updatePrev();
    };
    document.getElementById('ksNoManual').oninput = function () { st.nomorManual = this.value; updatePrev(); };
    document.getElementById('rteBar').onclick = function (e) {
      var b = e.target.closest('button[data-cmd]');
      if (!b) return;
      document.execCommand(b.dataset.cmd, false, null);
      st.isiHtml = document.getElementById('ksEditor').innerHTML;
      updatePrev();
    };
    document.getElementById('ksEditor').oninput = function () { st.isiHtml = this.innerHTML; updatePrev(); };
    document.getElementById('ksJudul').oninput = function () { st.judul = this.value; updatePrev(); };
    document.getElementById('ksKat').onchange = function () { st.kategori = this.value; };
    document.getElementById('ksKode').oninput = function () { st.kodeKlasifikasi = this.value; updatePrev(); };
    document.getElementById('ksPeruntukan').oninput = function () { st.peruntukan = this.value; updatePrev(); };
    document.getElementById('ksTujuan').oninput = function () { st.tujuan = this.value; updatePrev(); };
    document.getElementById('ksTgl').onchange = function () { st.tanggalSurat = this.value; updatePrev(); };
    document.getElementById('ksSimpanTpl').onchange = function () { st.simpanTemplate = this.checked; };
    document.getElementById('btnKsCetak').onclick = function () { win.TegamiPdf.cetakPdfVektor(buildKustomA4(), st.judul); };

    document.getElementById('btnKsTerbit').onclick = function () {
      var b = this;
      b.disabled = true; b.textContent = 'Menyimpan & Mengunduh PDF...';
      var janjiTpl = st.simpanTemplate
        ? T('template.simpan', { instansiId: Sesi.instansiId(), nama: st.judul, kategori: st.kategori, kodeDefault: st.kodeKlasifikasi, peruntukan: st.peruntukan, isiHtml: st.isiHtml })
        : Promise.resolve();

      janjiTpl.then(function () {
        var daftarNamaTtd = st.ttdCfg.slots.filter(function (s) { return s.aktif; }).map(function (s) { return s.nama; }).join(' / ');
        return T('surat.terbitkan', {
          instansiId: Sesi.instansiId(),
          tanggalSurat: st.tanggalSurat,
          kodeKlasifikasi: st.kodeKlasifikasi,
          modeNomor: st.modeNomor,
          nomorManual: st.nomorManual,
          kategori: st.kategori,
          namaTemplate: st.judul,
          peruntukan: st.peruntukan,
          tujuan: st.tujuan,
          perihal: st.judul,
          isiHtml: st.isiHtml,
          penandaTangan: daftarNamaTtd,
          tataLetakTtd: st.ttdCfg
        });
      }).then(function (res) {
        if (Sesi.boot && Sesi.boot.profil) Sesi.boot.profil.urutTerakhir = res.urutTerakhir;
        var finalHtml = buildKustomA4(res.surat.kodeVerifikasi, res.surat.nomorSurat === 'TANPA-NOMOR' ? '' : res.surat.nomorSurat);
        document.getElementById('ksPreviewHost').innerHTML = finalHtml;
        toast(res.pesan, 'ok');
        return win.TegamiPdf.unduhPdfLangsung(finalHtml, res.surat.nomorSurat + '_' + st.judul);
      }).catch(function (err) {
        toast(err.message, 'err');
      }).finally(function () { b.disabled = false; b.textContent = 'Terbitkan & Unduh PDF'; });
    };
  }

  /* === HALAMAN 5: BUKU AGENDA (SURAT MASUK, SURAT KELUAR, & GAS DOC ENGINE) === */
  function renderAgenda(tabMode, seq) {
    var activeTab = tabMode === 'agenda-masuk' ? 'masuk' : 'keluar';
    renderShell(tabMode, '<div class="card"><div class="skel" style="width:45%;margin-bottom:12px;"></div><div class="skel" style="width:100%;height:140px;"></div></div>');

    var instId = Sesi.instansiId();
    Promise.all([Q('agenda.list', { instansiId: instId }), Q('de.list', { instansiId: instId })]).then(function (hasil) {
      if (seq !== Router.seq) return;
      var ag = hasil[0] || { masuk: [], keluar: [] };
      var de = hasil[1] || { templates: [], dokumen: [] };

      function drawTable() {
        var q = (document.getElementById('agSearch') ? document.getElementById('agSearch').value : '').toLowerCase();
        var tglDari = document.getElementById('agDari') ? document.getElementById('agDari').value : '';
        var tglSampai = document.getElementById('agSampai') ? document.getElementById('agSampai').value : '';

        var list = activeTab === 'masuk' ? (ag.masuk || []) : (activeTab === 'keluar' ? (ag.keluar || []) : []);
        var filtered = list.filter(function (r) {
          var str = JSON.stringify(r).toLowerCase();
          var t = activeTab === 'masuk' ? (r.tanggalTerima || '') : (r.tanggalSurat || '');
          var okQ = !q || str.indexOf(q) > -1;
          var okD = (!tglDari || t >= tglDari) && (!tglSampai || t <= tglSampai);
          return okQ && okD;
        });

        var contentHtml = '';
        if (activeTab === 'docengine') {
          contentHtml =
            '<div class="grid-2" style="margin-bottom:16px;">' +
              '<div class="card"><h3 class="card-title">Pindai Template Google Docs/Sheets/Slides</h3><p class="card-sub" style="margin-bottom:12px;">Tempel URL template Drive yang berisi placeholder <code>{{PERIHAL}}</code>, <code>{{TUJUAN}}</code>, dll.</p>' +
                '<div class="field"><label for="deNama">Nama Template</label><input id="deNama" class="input" placeholder="Misal: SK Panitia (Docs)"></div>' +
                '<div class="field"><label for="deUrl">URL atau ID File Google Docs / Sheets / Slides</label><input id="deUrl" class="input" placeholder="https://docs.google.com/document/d/.../edit"></div>' +
                '<button type="button" class="btn btn-primary btn-sm" id="btnDePindai">Pindai Placeholder {{...}}</button>' +
              '</div>' +
              '<div class="card"><h3 class="card-title">Verifikasi Keaslian Dokumen (Kode QR)</h3><p class="card-sub" style="margin-bottom:12px;">Periksa keabsahan kode verifikasi 20 karakter yang tertera pada dokumen TEGAMI.</p>' +
                '<div class="field"><label for="deCekKode">Kode Verifikasi</label><input id="deCekKode" class="input mono" placeholder="Masukkan kode verifikasi..."></div>' +
                '<button type="button" class="btn btn-secondary btn-sm" id="btnDeCek">Periksa Keaslian</button>' +
                '<div id="deCekHasil" style="margin-top:10px;font-size:13px;"></div>' +
              '</div>' +
            '</div>' +
            '<div class="card"><h3 class="card-title" style="margin-bottom:10px;">Template Terpindai (' + de.templates.length + ') &amp; Dokumen Terbit (' + de.dokumen.length + ')</h3>' +
              (de.templates.length ? de.templates.map(function (t) {
                return '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #E2E8F0;">' +
                  '<div><b>' + esc(t.nama) + '</b> <span class="pill pill-info">' + esc(t.engine) + '</span></div>' +
                  '<button type="button" class="btn btn-primary btn-sm" data-detpl="' + esc(t.id) + '">Isi &amp; Terbitkan PDF</button></div>';
              }).join('') : '<div class="empty-box">Belum ada template Google Docs/Sheets/Slides yang dipindai.</div>') +
            '</div>';
        } else if (!filtered.length) {
            contentHtml = '<div class="empty-box"><p style="margin:0 0 12px;color:var(--text-muted);">Belum ada data surat ' + activeTab + ' yang sesuai filter.</p>' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnEmptyAdd">' + (activeTab === 'masuk' ? '+ Catat Surat Masuk' : '+ Buat Surat Baru') + '</button></div>';
        } else {
          contentHtml = '<div class="table-wrap"><table class="table"><thead><tr>' +
            (activeTab === 'masuk'
              ? '<th>No. Agenda</th><th>Nomor Surat</th><th>Tanggal Terima</th><th>Pengirim</th><th>Perihal</th><th>Status</th><th>Aksi</th>'
              : '<th>Nomor Surat</th><th>Tanggal</th><th>Tujuan</th><th>Perihal / Jenis</th><th>Kode Verif</th><th>Aksi</th>') +
            '</tr></thead><tbody>' +
            filtered.map(function (r) {
              if (activeTab === 'masuk') {
                var stCls = r.status === 'Perlu Disposisi' ? 'pill-warn' : 'pill-ok';
                return '<tr><td class="mono"><b>' + esc(r.noAgenda) + '</b></td><td class="mono">' + esc(r.nomorAsal) + '</td><td>' + esc(r.tanggalTerima) + '</td><td>' + esc(r.pengirim) + '</td><td>' + esc(r.perihal) + (r.disposisi ? '<div style="font-size:12px;color:var(--text-muted);">Disposisi: ' + esc(r.disposisi) + '</div>' : '') + '</td><td><span class="pill ' + stCls + '">' + esc(r.status) + '</span></td>' +
                  '<td style="white-space:nowrap;"><button type="button" class="btn btn-secondary btn-sm" data-disp="' + esc(r.id) + '">Disposisi</button>' +
                  (r.lampiranUrl && r.lampiranUrl !== '#' ? ' <a class="btn btn-ghost btn-sm" href="' + esc(r.lampiranUrl) + '" target="_blank" rel="noopener">Drive</a>' : '') + '</td></tr>';
              }
              return '<tr><td class="mono"><b>' + esc(r.nomorSurat) + '</b></td><td>' + esc(r.tanggalSurat) + '</td><td>' + esc(r.tujuan) + '</td><td><b>' + esc(r.perihal) + '</b><div style="font-size:12px;color:var(--text-muted);">' + esc(r.namaTemplate) + '</div></td><td class="mono">' + esc(r.kodeVerifikasi || '-') + '</td>' +
                '<td style="white-space:nowrap;"><button type="button" class="btn btn-secondary btn-sm" data-pdfsk="' + esc(r.id) + '">PDF A4</button></td></tr>';
            }).join('') + '</tbody></table></div>';
        }

        var body = document.getElementById('pageBody');
        body.innerHTML =
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">' +
            '<div class="seg-tabs" id="agTabs">' +
              '<button type="button" class="seg-tab ' + (activeTab === 'masuk' ? 'active' : '') + '" data-at="masuk">Surat Masuk (' + ag.masuk.length + ')</button>' +
              '<button type="button" class="seg-tab ' + (activeTab === 'keluar' ? 'active' : '') + '" data-at="keluar">Surat Keluar (' + ag.keluar.length + ')</button>' +
              '<button type="button" class="seg-tab ' + (activeTab === 'docengine' ? 'active' : '') + '" data-at="docengine">Doc Engine &amp; QR</button>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
              (activeTab !== 'docengine' ? '<button type="button" class="btn btn-secondary btn-sm" id="btnExportCsv">Ekspor CSV</button>' : '') +
              '<button type="button" class="btn btn-primary btn-sm" id="btnAgAction">' + (activeTab === 'masuk' ? '+ Catat Surat Masuk' : '+ Buat Surat Baru') + '</button>' +
            '</div>' +
          '</div>' +
          (activeTab !== 'docengine' ? '<div class="card" style="padding:12px;margin-bottom:16px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;">' +
            '<input id="agSearch" class="input" style="max-width:280px;" placeholder="Cari nomor, pengirim, perihal..." value="' + esc(document.getElementById('agSearch') ? document.getElementById('agSearch').value : '') + '">' +
            '<input id="agDari" class="input" type="date" style="max-width:160px;" aria-label="Dari tanggal">' +
            '<input id="agSampai" class="input" type="date" style="max-width:160px;" aria-label="Sampai tanggal">' +
            '<button type="button" class="btn btn-secondary btn-sm" id="btnFilterAg">Terapkan Filter</button>' +
          '</div>' : '') +
          contentHtml;

        document.getElementById('agTabs').onclick = function (e) {
          var b = e.target.closest('button[data-at]');
          if (!b) return;
          activeTab = b.dataset.at;
          drawTable();
        };
        if (document.getElementById('btnFilterAg')) document.getElementById('btnFilterAg').onclick = drawTable;
        if (document.getElementById('agSearch')) document.getElementById('agSearch').onkeydown = function (e) { if (e.key === 'Enter') drawTable(); };
        if (document.getElementById('btnEmptyAdd')) document.getElementById('btnEmptyAdd').onclick = function () {
          if (activeTab === 'masuk') bukaDrawerCatatMasuk(); else Router.ke('buat-surat');
        };
        document.getElementById('btnAgAction').onclick = function () {
          if (activeTab === 'masuk') bukaDrawerCatatMasuk(); else Router.ke('buat-surat');
        };
        if (document.getElementById('btnExportCsv')) {
          document.getElementById('btnExportCsv').onclick = function () {
            if (!filtered.length) { toast('Tidak ada baris untuk diekspor.', 'warn'); return; }
            var cols = activeTab === 'masuk' ? ['noAgenda', 'nomorAsal', 'tanggalSurat', 'tanggalTerima', 'pengirim', 'perihal', 'status', 'disposisi'] : ['nomorSurat', 'tanggalSurat', 'kodeKlasifikasi', 'tujuan', 'perihal', 'penandaTangan', 'kodeVerifikasi'];
            win.TegamiPdf.eksporCsv(filtered, cols, 'Agenda_' + activeTab + '_' + new Date().toISOString().slice(0, 10));
          };
        }

        Array.prototype.forEach.call(body.querySelectorAll('button[data-disp]'), function (btn) {
          btn.onclick = function () {
            var item = ag.masuk.find(function (x) { return x.id === btn.dataset.disp; });
            if (!item) return;
            var m = bukaModal('Catat Disposisi Pimpinan',
              '<p style="font-size:13px;color:var(--text-muted);margin-top:0;"><b>' + esc(item.noAgenda) + '</b> - ' + esc(item.perihal) + '</p>' +
              '<div class="field"><label for="dispTeks">Instruksi Disposisi</label><textarea id="dispTeks" class="textarea">' + esc(item.disposisi) + '</textarea></div>' +
              '<div class="field"><label for="dispStatus">Status</label><select id="dispStatus" class="select"><option value="Tercatat">Tercatat</option><option value="Selesai">Selesai Ditindaklanjuti</option></select></div>' +
              '<button type="button" class="btn btn-primary btn-block" id="btnSaveDisp">Simpan Disposisi</button>'
            );
            document.getElementById('btnSaveDisp').onclick = function () {
              T('agenda.disposisi', { instansiId: Sesi.instansiId(), id: item.id, disposisi: document.getElementById('dispTeks').value, status: document.getElementById('dispStatus').value })
                .then(function (r) { toast(r.pesan, 'ok'); m.tutup(); Router.render(); })
                .catch(function (err) { toast(err.message, 'err'); });
            };
          };
        });

        Array.prototype.forEach.call(body.querySelectorAll('button[data-pdfsk]'), function (btn) {
          btn.onclick = function () {
            var sk = ag.keluar.find(function (x) { return x.id === btn.dataset.pdfsk; });
            if (!sk) return;
            var ttdParsed = null;
            try { if (sk.tataLetakTtd) ttdParsed = typeof sk.tataLetakTtd === 'string' ? JSON.parse(sk.tataLetakTtd) : sk.tataLetakTtd; } catch (e) {}
            var htmlA4 = bangunHtmlA4({
              judulAtas: sk.namaTemplate,
              nomor: sk.nomorSurat === 'TANPA-NOMOR' ? '' : sk.nomorSurat,
              perihal: sk.perihal,
              tujuan: sk.tujuan,
              peruntukan: sk.peruntukan,
              tanggal: sk.tanggalSurat,
              penandaTangan: sk.penandaTangan,
              ttdCfg: ttdParsed,
              isiHtml: sk.isiHtml || ('<p>' + esc(sk.perihal) + '</p>'),
              kodeVerifikasi: sk.kodeVerifikasi
            });
            win.TegamiPdf.unduhPdfLangsung(htmlA4, sk.nomorSurat + '_' + sk.perihal);
          };
        });

        if (document.getElementById('btnDePindai')) {
          document.getElementById('btnDePindai').onclick = function () {
            T('de.pindai', { instansiId: Sesi.instansiId(), nama: document.getElementById('deNama').value, fileIdOrUrl: document.getElementById('deUrl').value })
              .then(function (r) { toast(r.pesan, 'ok'); Router.render(); })
              .catch(function (err) { toast(err.message, 'err'); });
          };
        }
        if (document.getElementById('btnDeCek')) {
          document.getElementById('btnDeCek').onclick = function () {
            T('doc.verifikasi', { kode: document.getElementById('deCekKode').value }).then(function (res) {
              var box = document.getElementById('deCekHasil');
              box.innerHTML = res.valid
                ? '<div class="pill pill-ok">SAH &amp; TERVERIFIKASI</div><div style="margin-top:6px;">Instansi: <b>' + esc(res.instansi) + '</b><br>Nomor: <b class="mono">' + esc(res.nomor) + '</b><br>Perihal: ' + esc(res.perihal) + '</div>'
                : '<div class="pill pill-err">TIDAK DITEMUKAN</div><div style="margin-top:6px;">' + esc(res.message) + '</div>';
            });
          };
        }
        Array.prototype.forEach.call(body.querySelectorAll('button[data-detpl]'), function (btn) {
          btn.onclick = function () {
            var t = de.templates.find(function (x) { return x.id === btn.dataset.detpl; });
            if (!t) return;
            var fields = [];
            try { fields = JSON.parse(t.bidang || '[]'); } catch (e) {}
            var m = bukaModal('Terbitkan Dokumen: ' + t.nama,
              (fields.length ? fields.map(function (fl) {
                return '<div class="field"><label for="def_' + fl.key + '">' + esc(fl.label) + '</label><input id="def_' + fl.key + '" class="input" data-defk="' + esc(fl.key) + '"></div>';
              }).join('') : '<p>Template siap diterbitkan dengan variabel sistem otomatis.</p>') +
              '<button type="button" class="btn btn-primary btn-block" id="btnDeTerbitNow">Terbitkan PDF Ber-QR</button>'
            );
            document.getElementById('btnDeTerbitNow').onclick = function () {
              var dataIsian = {};
              Array.prototype.forEach.call(m.body.querySelectorAll('input[data-defk]'), function (i) { dataIsian[i.dataset.defk] = i.value; });
              this.disabled = true; this.textContent = 'Menerbitkan ke PDF...';
              T('de.terbitkan', { instansiId: Sesi.instansiId(), templateId: t.id, dataIsian: dataIsian })
                .then(function (r) { toast(r.pesan, 'ok'); m.tutup(); Router.render(); })
                .catch(function (err) { toast(err.message, 'err'); });
            };
          };
        });
      }

      drawTable();
    });
  }

  function bukaDrawerCatatMasuk() {
    var lampiranData = { base64: '', nama: '', mime: '' };
    var today = new Date().toISOString().slice(0, 10);
    var m = bukaModal('Catat Surat Masuk',
      '<div class="field"><label for="smNoAsal">Nomor Surat Asal *</label><input id="smNoAsal" class="input" placeholder="Contoh: 045/UND/KEMDIKBUD/2026"></div>' +
      '<div class="grid-2">' +
        '<div class="field"><label for="smTglSurat">Tanggal Surat</label><input id="smTglSurat" class="input" type="date" value="' + today + '"></div>' +
        '<div class="field"><label for="smTglTerima">Tanggal Terima</label><input id="smTglTerima" class="input" type="date" value="' + today + '"></div>' +
      '</div>' +
      '<div class="field"><label for="smPengirim">Pengirim / Instansi Asal *</label><input id="smPengirim" class="input" placeholder="Nama instansi pengirim"></div>' +
      '<div class="field"><label for="smPerihal">Perihal *</label><input id="smPerihal" class="input" placeholder="Ringkasan isi surat"></div>' +
      '<div class="grid-2">' +
        '<div class="field"><label for="smUrgensi">Urgensi</label><select id="smUrgensi" class="select"><option value="Biasa">Biasa</option><option value="Segera">Segera</option><option value="Sangat Segera">Sangat Segera</option></select></div>' +
        '<div class="field"><label for="smDisposisi">Catatan Disposisi (Opsional)</label><input id="smDisposisi" class="input" placeholder="Instruksi tindak lanjut"></div>' +
      '</div>' +
      '<div class="field"><label for="smFile">Lampiran Scan (PDF/JPG/PNG ke Drive, maks. 5 MB)</label>' +
        '<div class="dropzone"><input id="smFile" type="file" accept=".pdf,image/png,image/jpeg" style="max-width:100%;"></div>' +
      '</div>' +
      '<button type="button" class="btn btn-primary btn-block" id="btnSimpanMasuk">Simpan ke Buku Agenda</button>',
      { drawer: true }
    );

    document.getElementById('smFile').onchange = function () {
      var file = this.files[0];
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) { toast('Ukuran file melebihi 5 MB.', 'err'); this.value = ''; return; }
      var reader = new FileReader();
      reader.onload = function (ev) {
        lampiranData = { base64: ev.target.result, nama: file.name, mime: file.type };
      };
      reader.readAsDataURL(file);
    };

    document.getElementById('btnSimpanMasuk').onclick = function () {
      var b = this;
      b.disabled = true; b.textContent = 'Menyimpan...';
      T('agenda.catatMasuk', {
        instansiId: Sesi.instansiId(),
        nomorAsal: document.getElementById('smNoAsal').value.trim(),
        tanggalSurat: document.getElementById('smTglSurat').value,
        tanggalTerima: document.getElementById('smTglTerima').value,
        pengirim: document.getElementById('smPengirim').value.trim(),
        perihal: document.getElementById('smPerihal').value.trim(),
        urgensi: document.getElementById('smUrgensi').value,
        disposisi: document.getElementById('smDisposisi').value.trim(),
        lampiranBase64: lampiranData.base64,
        lampiranNama: lampiranData.nama,
        lampiranMime: lampiranData.mime
      }).then(function (res) {
        toast(res.pesan, 'ok');
        m.tutup();
        Router.ke('agenda-masuk');
      }).catch(function (err) {
        toast(err.message, 'err');
      }).finally(function () { b.disabled = false; b.textContent = 'Simpan ke Buku Agenda'; });
    };
  }

  /* === HALAMAN 6: STUDIO NOTULENSI RAPAT (TRANSKRIP SUARA KE TEKS) === */
  var activeRec = null;
  var isRecording = false;
  function renderNotulensi(seq) {
    renderShell('notulensi', '<div class="card"><div class="skel" style="height:180px;"></div></div>');
    Q('notulensi.list', { instansiId: Sesi.instansiId() }).then(function (arsip) {
      if (seq !== Router.seq) return;
      var speechOk = !!(win.SpeechRecognition || win.webkitSpeechRecognition);
      var todayStr = new Date().toISOString().slice(0, 16).replace('T', ' ');

      var body = document.getElementById('pageBody');
      body.innerHTML =
        '<div class="card" style="margin-bottom:16px;">' +
          '<h2 class="card-title">Studio Notulensi Suara (id-ID)</h2>' +
          '<p class="card-sub" style="margin-bottom:14px;">Rekam dikte rapat secara langsung menjadi teks dan terbitkan berita acara notulensi ber-Kop A4.</p>' +
          '<div class="grid-3">' +
            '<div class="field"><label for="ntJudul">Judul / Agenda Rapat *</label><input id="ntJudul" class="input" placeholder="Rapat Evaluasi Program Kerja"></div>' +
            '<div class="field"><label for="ntWaktu">Tanggal &amp; Waktu</label><input id="ntWaktu" class="input" value="' + esc(todayStr) + '"></div>' +
            '<div class="field"><label for="ntTempat">Tempat / Tautan</label><input id="ntTempat" class="input" placeholder="Ruang Rapat Utama"></div>' +
          '</div>' +
          '<div class="grid-2">' +
            '<div class="field"><label for="ntPimpinan">Pimpinan Rapat</label><input id="ntPimpinan" class="input" placeholder="Nama Pimpinan Rapat"></div>' +
            '<div class="field"><label for="ntPeserta">Daftar Peserta</label><input id="ntPeserta" class="input" placeholder="Sekretaris, Kepala Unit, Staf..."></div>' +
          '</div>' +
          '<div class="subtle-box" style="padding:14px;margin:6px 0 16px;">' +
            '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
              '<button type="button" class="btn btn-primary" id="btnRecMic">' + IKON.mic + ' Mulai Rekam Suara (id-ID)</button>' +
              '<span style="font-size:12.5px;color:var(--text-muted);" id="recStatusText">' + (speechOk ? 'Siap merekam dikte bahasa Indonesia.' : 'Browser tidak mendukung Web Speech API. Gunakan Chrome/Edge atau ketik manual.') + '</span>' +
            '</div>' +
            '<div id="interimBox" style="margin-top:10px;padding:10px 12px;border-radius:8px;background:var(--bg-card);border:1px dashed var(--border-strong);font-size:13.5px;color:var(--text-muted);min-height:42px;">Teks sementara hasil suara akan tampil di sini saat mikrofon aktif...</div>' +
          '</div>' +
          '<div class="field"><label for="ntPembahasan">1. Pembahasan &amp; Hasil Transkrip</label><textarea id="ntPembahasan" class="textarea" style="min-height:140px;" placeholder="Hasil transkrip suara akan otomatis ditambahkan ke kolom ini..."></textarea></div>' +
          '<div class="grid-2">' +
            '<div class="field"><label for="ntKeputusan">2. Keputusan Rapat</label><textarea id="ntKeputusan" class="textarea" placeholder="1. Keputusan pertama..."></textarea></div>' +
            '<div class="field"><label for="ntTindak">3. Tindak Lanjut &amp; Penanggung Jawab</label><textarea id="ntTindak" class="textarea" placeholder="PIC &amp; tenggat waktu..."></textarea></div>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
            '<button type="button" class="btn btn-primary" id="btnSimpanNt">Simpan Notulensi &amp; Unduh PDF A4</button>' +
            '<button type="button" class="btn btn-secondary" id="btnCetakNt">Cetak PDF Vektor</button>' +
          '</div>' +
        '</div>' +
        '<div class="card"><h3 class="card-title" style="margin-bottom:10px;">Arsip Notulensi Rapat (' + arsip.length + ')</h3>' +
          (arsip.length ? arsip.map(function (n) {
            return '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--border-color);">' +
              '<div><b>' + esc(n.judul) + '</b><div style="font-size:12.5px;color:var(--text-muted);">' + esc(n.tanggalWaktu) + ' | ' + esc(n.tempat) + '</div></div>' +
              '<button type="button" class="btn btn-secondary btn-sm" data-ntpdf="' + esc(n.id) + '">Unduh PDF A4</button></div>';
          }).join('') : '<div class="empty-box">Belum ada arsip notulensi rapat tersimpan.</div>') +
        '</div>';

      function buildNtHtml(obj) {
        var isi = '<p><b>Hari / Waktu:</b> ' + esc(obj.tanggalWaktu) + '<br><b>Tempat:</b> ' + esc(obj.tempat) + '<br><b>Pimpinan Rapat:</b> ' + esc(obj.pimpinan) + '<br><b>Peserta:</b> ' + esc(obj.peserta) + '</p>' +
          '<p><b>1. Pembahasan:</b><br>' + esc(obj.pembahasan).replace(/\n/g, '<br>') + '</p>' +
          '<p><b>2. Keputusan Rapat:</b><br>' + esc(obj.keputusan).replace(/\n/g, '<br>') + '</p>' +
          '<p><b>3. Tindak Lanjut:</b><br>' + esc(obj.tindakLanjut).replace(/\n/g, '<br>') + '</p>';
        return bangunHtmlA4({
          judulAtas: 'NOTULENSI RAPAT',
          nomor: 'NOT/' + new Date().getFullYear(),
          tujuan: '',
          sembunyikanTujuanAtas: true,
          tanggal: new Date().toISOString().slice(0, 10),
          isiHtml: isi
        });
      }

      function readFormNt() {
        return {
          judul: document.getElementById('ntJudul').value.trim(),
          tanggalWaktu: document.getElementById('ntWaktu').value.trim(),
          tempat: document.getElementById('ntTempat').value.trim(),
          pimpinan: document.getElementById('ntPimpinan').value.trim(),
          peserta: document.getElementById('ntPeserta').value.trim(),
          pembahasan: document.getElementById('ntPembahasan').value,
          keputusan: document.getElementById('ntKeputusan').value,
          tindakLanjut: document.getElementById('ntTindak').value
        };
      }

      document.getElementById('btnRecMic').onclick = function () {
        if (!speechOk) { toast('Gunakan Chrome atau Edge untuk fitur transkrip suara langsung.', 'warn'); return; }
        var btn = this;
        var stLbl = document.getElementById('recStatusText');
        var interimEl = document.getElementById('interimBox');
        var pembEl = document.getElementById('ntPembahasan');

        if (isRecording && activeRec) {
          isRecording = false;
          activeRec.stop();
          btn.className = 'btn btn-primary';
          btn.innerHTML = IKON.mic + ' Mulai Rekam Suara (id-ID)';
          stLbl.textContent = 'Rekaman dihentikan.';
          return;
        }

        var SR = win.SpeechRecognition || win.webkitSpeechRecognition;
        activeRec = new SR();
        activeRec.lang = 'id-ID';
        activeRec.continuous = true;
        activeRec.interimResults = true;

        activeRec.onresult = function (ev) {
          var interim = '';
          for (var i = ev.resultIndex; i < ev.results.length; i++) {
            var tr = ev.results[i][0].transcript;
            if (ev.results[i].isFinal) {
              pembEl.value = (pembEl.value ? pembEl.value + ' ' : '') + tr.trim();
            } else {
              interim += tr;
            }
          }
          interimEl.textContent = interim || 'Mendengarkan suara Anda...';
        };
        activeRec.onerror = function (ev) {
          toast('Mikrofon: ' + ev.error, 'warn');
        };
        activeRec.onend = function () {
          if (isRecording) { try { activeRec.start(); } catch (e) {} }
        };

        isRecording = true;
        activeRec.start();
        btn.className = 'btn btn-danger';
        btn.innerHTML = '<span class="rec-dot"></span> Hentikan Rekaman';
        stLbl.textContent = 'Sedang merekam suara (Bahasa Indonesia)...';
      };

      document.getElementById('btnCetakNt').onclick = function () {
        var o = readFormNt();
        win.TegamiPdf.cetakPdfVektor(buildNtHtml(o), 'Notulensi_' + (o.judul || 'Rapat'));
      };

      document.getElementById('btnSimpanNt').onclick = function () {
        var o = readFormNt();
        if (!o.judul) { toast('Judul rapat wajib diisi.', 'err'); return; }
        var b = this; b.disabled = true; b.textContent = 'Menyimpan...';
        T('notulensi.simpan', Object.assign({ instansiId: Sesi.instansiId() }, o)).then(function (res) {
          toast(res.pesan, 'ok');
          return win.TegamiPdf.unduhPdfLangsung(buildNtHtml(o), 'Notulensi_' + o.judul);
        }).then(function () { Router.render(); })
          .catch(function (err) { toast(err.message, 'err'); })
          .finally(function () { b.disabled = false; b.textContent = 'Simpan Notulensi & Unduh PDF A4'; });
      };

      Array.prototype.forEach.call(body.querySelectorAll('button[data-ntpdf]'), function (btn) {
        btn.onclick = function () {
          var item = arsip.find(function (x) { return x.id === btn.dataset.ntpdf; });
          if (item) win.TegamiPdf.unduhPdfLangsung(buildNtHtml(item), 'Notulensi_' + item.judul);
        };
      });
    });
  }

  /* === HALAMAN 7A: PENGATURAN INSTANSI, KOP, TTD, STEMPEL, POLA NOMOR, LANDING PAGE & MIGRASI === */
  var setTab = 'profil';
  function renderPengaturan() {
    var b = Sesi.boot || {};
    var pr = b.profil || {};
    var aset = Sesi.aset || {};
    var land = b.landing || {};

    var html =
      '<div class="seg-tabs" id="setTabs" style="margin-bottom:16px;">' +
        '<button type="button" class="seg-tab ' + (setTab === 'profil' ? 'active' : '') + '" data-st="profil">Profil, Kop, TTD &amp; Stempel</button>' +
        '<button type="button" class="seg-tab ' + (setTab === 'nomor' ? 'active' : '') + '" data-st="nomor">Pola Nomor &amp; Migrasi DB</button>' +
        '<button type="button" class="seg-tab ' + (setTab === 'landing' ? 'active' : '') + '" data-st="landing">Edit Landing Page Login</button>' +
      '</div><div id="setBody"></div>';

    renderShell('pengaturan', html);
    var sb = document.getElementById('setBody');

    document.getElementById('setTabs').onclick = function (e) {
      var btn = e.target.closest('button[data-st]');
      if (!btn) return;
      setTab = btn.dataset.st;
      renderPengaturan();
    };

    if (setTab === 'profil') {
      sb.innerHTML =
        '<div class="card" style="margin-bottom:16px;">' +
          '<h2 class="card-title">1. Profil Instansi &amp; Upload Kop Surat</h2>' +
          '<p class="card-sub" style="margin-bottom:14px;">Data ini otomatis mengisi seluruh surat keluar A4.</p>' +
          '<div class="grid-2">' +
            '<div class="field"><label for="upKop">Unggah Gambar Kop Surat (PNG/JPG, maks. 2 MB)</label>' +
              '<div class="dropzone"><input id="upKop" type="file" accept="image/png,image/jpeg" style="max-width:100%;"></div>' +
              (aset.kop ? '<img src="' + aset.kop + '" style="max-height:72px;object-fit:contain;margin-top:8px;border:1px solid var(--border-color);background:#FFFFFF;" alt="Pratinjau Kop">' : '<span style="font-size:12px;color:var(--text-muted);">Belum ada gambar kop (akan memakai kop teks otomatis).</span>') +
            '</div>' +
            '<div>' +
              '<div class="field"><label for="prNama">Nama Instansi</label><input id="prNama" class="input" value="' + esc(pr.nama || '') + '"></div>' +
              '<div class="field"><label for="prKode">Kode Instansi</label><input id="prKode" class="input mono" value="' + esc(pr.kodeInstansi || 'INST') + '"></div>' +
            '</div>' +
          '</div>' +
          '<div class="field"><label for="prAlamat">Alamat Lengkap</label><input id="prAlamat" class="input" value="' + esc(pr.alamat || '') + '"></div>' +
          '<div class="grid-3">' +
            '<div class="field"><label for="prTelp">Telepon</label><input id="prTelp" class="input" value="' + esc(pr.telepon || '') + '"></div>' +
            '<div class="field"><label for="prEmail">Email Instansi</label><input id="prEmail" class="input" value="' + esc(pr.email || '') + '"></div>' +
            '<div class="field"><label for="prWeb">Website</label><input id="prWeb" class="input" value="' + esc(pr.website || '') + '"></div>' +
          '</div>' +
        '</div>' +
        '<div class="card">' +
          '<h2 class="card-title">2. Tanda Tangan (TTD) &amp; Stempel Digital</h2>' +
          '<p class="card-sub" style="margin-bottom:14px;">Gunakan PNG latar transparan agar tampak menyatu di atas kertas A4.</p>' +
          '<div class="grid-2">' +
            '<div class="field"><label for="upTtd">Unggah TTD Pejabat (PNG)</label><div class="dropzone"><input id="upTtd" type="file" accept="image/png,image/jpeg" style="max-width:100%;"></div>' +
              (aset.ttd ? '<img src="' + aset.ttd + '" style="max-height:60px;margin-top:8px;" alt="Pratinjau TTD">' : '') +
            '</div>' +
            '<div class="field"><label for="upStempel">Unggah Stempel Instansi (PNG)</label><div class="dropzone"><input id="upStempel" type="file" accept="image/png,image/jpeg" style="max-width:100%;"></div>' +
              (aset.stempel ? '<img src="' + aset.stempel + '" style="max-height:60px;margin-top:8px;" alt="Pratinjau Stempel">' : '') +
            '</div>' +
          '</div>' +
          '<div class="grid-3">' +
            '<div class="field"><label for="prPejabat">Nama Penanda Tangan</label><input id="prPejabat" class="input" value="' + esc(pr.namaPejabat || '') + '"></div>' +
            '<div class="field"><label for="prJabatan">Jabatan</label><input id="prJabatan" class="input" value="' + esc(pr.jabatanPejabat || 'Sekretaris') + '"></div>' +
            '<div class="field"><label for="prNip">NIP / NIY (Opsional)</label><input id="prNip" class="input" value="' + esc(pr.nipPejabat || '') + '"></div>' +
          '</div>' +
          '<div class="grid-2">' +
            '<div class="field"><label for="prSkalaTtd">Skala Ukuran TTD (%): <span id="lblSkalaTtd">' + esc(pr.skalaTtd || '100') + '</span>%</label><input id="prSkalaTtd" type="range" min="60" max="150" value="' + esc(pr.skalaTtd || '100') + '"></div>' +
            '<div class="field"><label for="prSkalaStempel">Skala Ukuran Stempel (%): <span id="lblSkalaStempel">' + esc(pr.skalaStempel || '100') + '</span>%</label><input id="prSkalaStempel" type="range" min="60" max="150" value="' + esc(pr.skalaStempel || '100') + '"></div>' +
          '</div>' +
          '<button type="button" class="btn btn-primary" id="btnSimpanProfil">Simpan Profil &amp; Aset</button>' +
        '</div>' +
        '<div class="card" style="margin-top:16px;">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">' +
            '<div><h2 class="card-title">3. Daftar Pejabat Penanda Tangan &amp; Upload TTD Tambahan</h2><p class="card-sub">Tambahkan beberapa penanda tangan beserta gambar TTD masing-masing untuk dipakai di tata letak surat (atas/bawah, kiri/kanan).</p></div>' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnSetAddPejabat">+ Tambah Pejabat &amp; TTD</button>' +
          '</div>' +
          (function () {
            var pjList = ambilDaftarPejabat();
            if (!pjList.length) return '<div class="empty-box">Belum ada penanda tangan tambahan terdaftar.</div>';
            return '<div class="table-wrap"><table class="table"><thead><tr><th>Nama</th><th>Jabatan</th><th>Awalan</th><th>TTD</th><th>Aksi</th></tr></thead><tbody>' +
              pjList.map(function (pj) {
                var img = ambilTtdPejabat(pj.id);
                return '<tr><td><b>' + esc(pj.nama) + '</b>' + (pj.nip ? '<div style="font-size:12px;color:var(--text-muted);">NIP. ' + esc(pj.nip) + '</div>' : '') + '</td>' +
                  '<td>' + esc(pj.jabatan) + '</td><td>' + esc(pj.awalan || '-') + '</td>' +
                  '<td>' + (img ? '<img src="' + img + '" style="max-height:36px;background:#FFFFFF;padding:2px;border-radius:4px;" alt="TTD">' : '<span style="font-size:12px;color:var(--text-muted);">Pakai TTD utama</span>') + '</td>' +
                  '<td><button type="button" class="btn btn-secondary btn-sm" data-delpj="' + esc(pj.id) + '">Hapus</button></td></tr>';
              }).join('') + '</tbody></table></div>';
          })() +
        '</div>';

      function bindUpload(idInput, jenis) {
        document.getElementById(idInput).onchange = function () {
          var file = this.files[0];
          if (!file) return;
          if (file.size > 2 * 1024 * 1024) { toast('Ukuran gambar maksimal 2 MB.', 'err'); return; }
          var reader = new FileReader();
          reader.onload = function (ev) {
            T('instansi.upload', { instansiId: Sesi.instansiId(), jenis: jenis, base64: ev.target.result, mimeType: file.type, fileName: file.name })
              .then(function (res) {
                Sesi.aset[jenis] = res.dataUrl;
                toast(res.pesan, 'ok');
                renderPengaturan();
              }).catch(function (err) { toast(err.message, 'err'); });
          };
          reader.readAsDataURL(file);
        };
      }
      bindUpload('upKop', 'kop');
      bindUpload('upTtd', 'ttd');
      bindUpload('upStempel', 'stempel');

      document.getElementById('prSkalaTtd').oninput = function () { document.getElementById('lblSkalaTtd').textContent = this.value; };
      document.getElementById('prSkalaStempel').oninput = function () { document.getElementById('lblSkalaStempel').textContent = this.value; };
      document.getElementById('btnSetAddPejabat').onclick = function () {
        bukaModalTambahPejabat(function () { renderPengaturan(); });
      };
      Array.prototype.forEach.call(sb.querySelectorAll('button[data-delpj]'), function (btn) {
        btn.onclick = function () {
          T('pejabat.hapus', { instansiId: Sesi.instansiId(), id: btn.dataset.delpj }).then(function (r) {
            if (Sesi.boot && Sesi.boot.pejabatList) {
              Sesi.boot.pejabatList = Sesi.boot.pejabatList.filter(function (x) { return x.id !== btn.dataset.delpj; });
            }
            toast(r.pesan, 'ok');
            renderPengaturan();
          }).catch(function (err) { toast(err.message, 'err'); });
        };
      });

      document.getElementById('btnSimpanProfil').onclick = function () {
        var btn = this; btn.disabled = true;
        T('instansi.simpan', Object.assign({}, pr, {
          instansiId: Sesi.instansiId(),
          nama: document.getElementById('prNama').value.trim(),
          kodeInstansi: document.getElementById('prKode').value.trim().toUpperCase(),
          alamat: document.getElementById('prAlamat').value.trim(),
          telepon: document.getElementById('prTelp').value.trim(),
          email: document.getElementById('prEmail').value.trim(),
          website: document.getElementById('prWeb').value.trim(),
          namaPejabat: document.getElementById('prPejabat').value.trim(),
          jabatanPejabat: document.getElementById('prJabatan').value.trim(),
          nipPejabat: document.getElementById('prNip').value.trim(),
          skalaTtd: document.getElementById('prSkalaTtd').value,
          skalaStempel: document.getElementById('prSkalaStempel').value
        })).then(function (res) {
          Sesi.boot.profil = res.profil;
          Sesi.terapkanBoot(Sesi.boot);
          toast(res.pesan, 'ok');
        }).catch(function (err) { toast(err.message, 'err'); })
          .finally(function () { btn.disabled = false; });
      };
    }

    if (setTab === 'nomor') {
      sb.innerHTML =
        '<div class="card" style="margin-bottom:16px;">' +
          '<h2 class="card-title">Pola Format Nomor Surat Otomatis</h2>' +
          '<div class="field" style="margin-top:12px;"><label for="prPola">Format Pola Nomor</label><input id="prPola" class="input mono" value="' + esc(pr.polaNomor || '{no_urut}/{kode_surat}/{kode_instansi}/{bulan_romawi}/{tahun}') + '"></div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;" id="chipPola">' +
            ['{no_urut}', '{kode_surat}', '{kode_instansi}', '{bulan_romawi}', '{bulan_angka}', '{tahun}'].map(function (c) {
              return '<button type="button" class="btn btn-secondary btn-sm mono" data-chip="' + c + '">' + c + '</button>';
            }).join('') +
          '</div>' +
          '<div class="grid-2">' +
            '<div class="field"><label for="prReset">Periode Reset Nomor Urut</label><select id="prReset" class="select"><option value="tahunan" ' + (pr.resetPeriode === 'tahunan' ? 'selected' : '') + '>Reset Setiap Tahun</option><option value="bulanan" ' + (pr.resetPeriode === 'bulanan' ? 'selected' : '') + '>Reset Setiap Bulan</option></select></div>' +
            '<div class="field"><label for="prAwal">Nomor Urut Awal</label><input id="prAwal" class="input" type="number" min="1" value="' + esc(pr.nomorAwal || '1') + '"></div>' +
          '</div>' +
          '<button type="button" class="btn btn-primary" id="btnSimpanPola">Simpan Pola Nomor</button>' +
        '</div>' +
        '<div class="card">' +
          '<h2 class="card-title">Migrasi Database Spreadsheet Lama (Tanpa Menyentuh Data Lama)</h2>' +
          '<p class="card-sub" style="margin-bottom:14px;">Impor arsip Surat Masuk, Surat Keluar, atau Notulensi dari Google Sheets versi lama secara idempoten (anti duplikat).</p>' +
          '<div class="field"><label for="migUrl">ID atau URL Spreadsheet Sumber (Lama)</label><input id="migUrl" class="input" placeholder="https://docs.google.com/spreadsheets/d/.../edit"></div>' +
          '<div class="grid-2">' +
            '<div class="field"><label for="migSrc">Nama Tab di Spreadsheet Lama</label><input id="migSrc" class="input" value="SuratKeluar"></div>' +
            '<div class="field"><label for="migDst">Tab Tujuan di TEGAMI</label><select id="migDst" class="select"><option value="SuratKeluar">SuratKeluar</option><option value="SuratMasuk">SuratMasuk</option><option value="Notulensi">Notulensi</option></select></div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-secondary" id="btnMigDry">1. Pindai Dulu (Dry-Run)</button>' +
            '<button type="button" class="btn btn-primary" id="btnMigRun">2. Jalankan Migrasi</button>' +
          '</div>' +
          '<div id="migHasil" style="margin-top:12px;font-size:13.5px;color:var(--emerald-500);"></div>' +
        '</div>';

      document.getElementById('chipPola').onclick = function (e) {
        var c = e.target.closest('button[data-chip]');
        if (!c) return;
        var inp = document.getElementById('prPola');
        inp.value = inp.value + '/' + c.dataset.chip;
      };
      document.getElementById('btnSimpanPola').onclick = function () {
        T('instansi.simpan', Object.assign({}, pr, {
          instansiId: Sesi.instansiId(),
          polaNomor: document.getElementById('prPola').value.trim(),
          resetPeriode: document.getElementById('prReset').value,
          nomorAwal: document.getElementById('prAwal').value
        })).then(function (r) { Sesi.boot.profil = r.profil; toast(r.pesan, 'ok'); })
          .catch(function (err) { toast(err.message, 'err'); });
      };
      function runMig(dry) {
        T('migrasi.jalankan', {
          instansiId: Sesi.instansiId(),
          sumberIdOrUrl: document.getElementById('migUrl').value.trim(),
          namaSheetSumber: document.getElementById('migSrc').value.trim(),
          targetTab: document.getElementById('migDst').value,
          dryRun: dry
        }).then(function (res) {
          document.getElementById('migHasil').textContent = res.pesan;
          toast(res.pesan, 'ok');
        }).catch(function (err) { toast(err.message, 'err'); });
      }
      document.getElementById('btnMigDry').onclick = function () { runMig(true); };
      document.getElementById('btnMigRun').onclick = function () { runMig(false); };
    }

    if (setTab === 'landing') {
      sb.innerHTML =
        '<div class="card">' +
          '<h2 class="card-title">Edit Konten Halaman Landing &amp; Login</h2>' +
          '<p class="card-sub" style="margin-bottom:14px;">Ubah judul, deskripsi, tombol masuk, atau pengumuman yang tampil di gerbang login TEGAMI.</p>' +
          '<div class="field"><label for="lnSub">Kepanjangan / Sub-Brand</label><input id="lnSub" class="input" value="' + esc(land.subBrand || '') + '"></div>' +
          '<div class="field"><label for="lnJudul">Headline Utama (Tagline)</label><input id="lnJudul" class="input" value="' + esc(land.judul || '') + '"></div>' +
          '<div class="field"><label for="lnDesk">Deskripsi Aplikasi</label><textarea id="lnDesk" class="textarea">' + esc(land.deskripsi || '') + '</textarea></div>' +
          '<div class="grid-2">' +
            '<div class="field"><label for="lnKartu">Judul Kartu Login</label><input id="lnKartu" class="input" value="' + esc(land.judulKartu || '') + '"></div>' +
            '<div class="field"><label for="lnTombol">Teks Tombol Masuk</label><input id="lnTombol" class="input" value="' + esc(land.labelTombol || '') + '"></div>' +
          '</div>' +
          '<div class="field"><label for="lnSubKartu">Subteks Kartu Login</label><input id="lnSubKartu" class="input" value="' + esc(land.subKartu || '') + '"></div>' +
          '<div class="field"><label for="lnUmum">Banner Pengumuman di Halaman Login (Opsional)</label><input id="lnUmum" class="input" placeholder="Kosongkan jika tidak ada pengumuman" value="' + esc(land.pengumuman || '') + '"></div>' +
          '<label class="check-inline" style="margin-bottom:16px;"><input type="checkbox" id="lnAnim" ' + (String(land.tampilAnimasi) !== '0' ? 'checked' : '') + '> Tampilkan animasi pesawat kertas &amp; maskot terbang</label>' +
          '<button type="button" class="btn btn-primary" id="btnSimpanLanding">Simpan Perubahan Landing Page</button>' +
        '</div>';

      document.getElementById('btnSimpanLanding').onclick = function () {
        var payload = {
          subBrand: document.getElementById('lnSub').value.trim(),
          judul: document.getElementById('lnJudul').value.trim(),
          deskripsi: document.getElementById('lnDesk').value.trim(),
          judulKartu: document.getElementById('lnKartu').value.trim(),
          subKartu: document.getElementById('lnSubKartu').value.trim(),
          labelTombol: document.getElementById('lnTombol').value.trim(),
          pengumuman: document.getElementById('lnUmum').value.trim(),
          tampilAnimasi: document.getElementById('lnAnim').checked ? '1' : '0'
        };
        T('landing.simpan', payload).then(function (res) {
          Sesi.boot.landing = res.landing;
          try { localStorage.setItem('tegami_landing_cache', JSON.stringify(res.landing)); } catch (e) {}
          toast(res.pesan, 'ok');
        }).catch(function (err) { toast(err.message, 'err'); });
      };
    }
  }

  /* === HALAMAN 7B: KEAMANAN TINGKAT TINGGI, KODE UNIK & SIMULASI SERANGAN HACK === */
  function renderKeamanan(seq) {
    renderShell('keamanan', '<div class="card"><div class="skel" style="height:180px;"></div></div>');
    Q('security.status', {}).then(function (st) {
      if (seq !== Router.seq || !st) return;
      var me = (Sesi.boot && Sesi.boot.me) || {};
      var body = document.getElementById('pageBody');

      body.innerHTML =
        '<div class="grid-2" style="margin-bottom:16px;">' +
          '<div class="card">' +
            '<h2 class="card-title">Kode Unik Login &amp; Kredensial Sekretaris</h2>' +
            '<p class="card-sub" style="margin-bottom:12px;">Sekretaris dapat masuk memakai Email atau Kode Unik khusus tanpa perlu login media sosial.</p>' +
            '<div class="subtle-box" style="margin-bottom:14px;">' +
              '<div style="font-size:12px;color:var(--text-muted);">Kode Unik Aktif:</div>' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:4px;flex-wrap:wrap;">' +
                '<span class="mono" id="txtKodeUnik" style="font-size:18px;font-weight:800;color:var(--text-main);">' + esc(me.kodeUnik || 'Belum dibuat') + '</span>' +
                '<button type="button" class="btn btn-secondary btn-sm" id="btnGenKodeUnik">Buat Kode Unik Baru</button>' +
              '</div>' +
            '</div>' +
            '<div class="field"><label for="secEmail">Email Sekretaris</label><input id="secEmail" class="input" value="' + esc(me.email || '') + '"></div>' +
            '<div class="field"><label for="secPassLama">Kata Sandi Saat Ini</label><input id="secPassLama" class="input" type="password" placeholder="Kosongkan jika hanya ubah email"></div>' +
            '<div class="field"><label for="secPassBaru">Kata Sandi Baru (Min. 8 Karakter)</label><input id="secPassBaru" class="input" type="password" placeholder="Isi jika ingin mengganti sandi"></div>' +
            '<button type="button" class="btn btn-primary" id="btnSimpanKred">Perbarui Kredensial</button>' +
          '</div>' +
          '<div class="card">' +
            '<h2 class="card-title">Respon Cepat Darurat (Anti-Peretasan)</h2>' +
            '<p class="card-sub" style="margin-bottom:12px;">Jika mencurigai kebocoran sesi atau upaya peretasan, jalankan tindakan cepat 1-klik di bawah ini.</p>' +
            '<div class="subtle-box" style="margin-bottom:14px;font-size:13px;">' +
              'Status Lockdown: <b>' + (st.lockdown ? '<span style="color:#DC2626;">AKTIF (Portal Terkunci)</span>' : '<span style="color:var(--emerald-500);">NORMAL</span>') + '</b><br>' +
              'Session Secret: <code class="mono">' + esc(st.secretTersamar) + '</code> | Gagal Login Tercatat: <b>' + st.gagalLoginTercatat + '</b>' +
            '</div>' +
            '<div style="display:flex;flex-direction:column;gap:8px;">' +
              '<button type="button" class="btn btn-secondary" id="btnPanicRotasi">1. Putus Semua Sesi &amp; Rotasi Secret HMAC</button>' +
              '<button type="button" class="btn ' + (st.lockdown ? 'btn-primary' : 'btn-danger') + '" id="btnPanicLockdown">' + (st.lockdown ? 'Nonaktifkan Mode Lockdown' : '2. Aktifkan Mode Lockdown Darurat') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="card" style="margin-bottom:16px;">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">' +
            '<div><h2 class="card-title">Simulasi Serangan Hack &amp; Verifikasi Pertahanan</h2><p class="card-sub">Uji langsung 4 skenario serangan (Token Forgery, Formula Injection, Session Replay, Log Leak) tanpa merusak data.</p></div>' +
            '<button type="button" class="btn btn-primary" id="btnRunSimulasi">Jalankan Simulasi Serangan</button>' +
          '</div>' +
          '<div id="simHasilBox"><p style="margin:0;font-size:13.5px;color:var(--text-muted);">Klik tombol di kanan untuk menguji ketahanan pertahanan sistem secara langsung.</p></div>' +
        '</div>' +
        '<div class="card">' +
          '<h3 class="card-title" style="margin-bottom:10px;">Log Audit Keamanan Terbaru</h3>' +
          '<div class="table-wrap"><table class="table"><thead><tr><th>Waktu</th><th>Aksi</th><th>Subjek</th><th>Status</th><th>Ringkasan</th></tr></thead><tbody>' +
            (st.audit || []).map(function (a) {
              return '<tr><td class="mono" style="font-size:12px;">' + esc(String(a.waktu).slice(0, 19).replace('T', ' ')) + '</td><td><b>' + esc(a.aksi) + '</b></td><td>' + esc(a.subjek) + '</td><td><span class="pill ' + (a.status === 'GAGAL' || a.status === 'DITOLAK' || a.status === 'TERKUNCI' ? 'pill-err' : 'pill-ok') + '">' + esc(a.status) + '</span></td><td>' + esc(a.ringkasan) + '</td></tr>';
            }).join('') +
          '</tbody></table></div>' +
        '</div>';

      document.getElementById('btnGenKodeUnik').onclick = function () {
        T('auth.buatKodeUnik', {}).then(function (r) {
          if (Sesi.boot && Sesi.boot.me) Sesi.boot.me.kodeUnik = r.kodeUnik;
          document.getElementById('txtKodeUnik').textContent = r.kodeUnik;
          toast(r.pesan, 'ok');
        }).catch(function (err) { toast(err.message, 'err'); });
      };
      document.getElementById('btnSimpanKred').onclick = function () {
        T('auth.gantiSandi', {
          email: document.getElementById('secEmail').value.trim(),
          sandiLama: document.getElementById('secPassLama').value,
          sandiBaru: document.getElementById('secPassBaru').value
        }).then(function (r) { toast(r.pesan, 'ok'); })
          .catch(function (err) { toast(err.message, 'err'); });
      };
      document.getElementById('btnPanicRotasi').onclick = function () {
        T('security.respon', { aksiCepat: 'rotasi_cabut' }).then(function (r) {
          toast(r.pesan, 'warn');
          if (r.paksaKeluar) Sesi.berakhir(r.pesan);
        });
      };
      document.getElementById('btnPanicLockdown').onclick = function () {
        T('security.respon', { aksiCepat: st.lockdown ? 'lockdown_off' : 'lockdown_on' }).then(function (r) {
          toast(r.pesan, r.lockdown ? 'warn' : 'ok');
          if (r.paksaKeluar) Sesi.berakhir(r.pesan); else Router.render();
        });
      };
      document.getElementById('btnRunSimulasi').onclick = function () {
        var b = this; b.disabled = true; b.textContent = 'Menguji 4 Vektor Serangan...';
        T('security.simulasi', {}).then(function (res) {
          document.getElementById('simHasilBox').innerHTML =
            '<div style="margin-bottom:10px;"><span class="pill pill-ok">' + esc(res.skor) + '</span></div>' +
            '<div class="table-wrap"><table class="table"><thead><tr><th>Skenario Serangan</th><th>Vektor</th><th>Hasil</th><th>Mekanisme Pertahanan</th></tr></thead><tbody>' +
            res.skenario.map(function (s) {
              return '<tr><td><b>' + esc(s.serangan) + '</b></td><td>' + esc(s.vektor) + '</td><td><span class="pill pill-ok">' + esc(s.hasil) + '</span></td><td>' + esc(s.penanganan) + '</td></tr>';
            }).join('') + '</tbody></table></div>';
          toast('Simulasi selesai: ' + res.skor, 'ok');
        }).catch(function (err) { toast(err.message, 'err'); })
          .finally(function () { b.disabled = false; b.textContent = 'Jalankan Simulasi Serangan'; });
      };
    });
  }

  /* === ROUTER INSTAN (Turbo2 §4.5: Seq Guard, F5 0ms Boot, & Revalidasi Diam) === */
  var Router = {
    seq: 0,
    aktif: 'login',
    ke: function (route) {
      this.aktif = route;
      try { win.location.hash = '#/' + route; } catch (e) {}
      this.render();
    },
    segarkanDiam: function () {
      var body = document.getElementById('pageBody');
      if (body) body.classList.add('reloading');
      this.render();
      setTimeout(function () {
        var b = document.getElementById('pageBody');
        if (b) b.classList.remove('reloading');
      }, 150);
    },
    render: function () {
      this.seq++;
      var s = this.seq;
      var root = document.getElementById('appRoot');
      if (!API.token || this.aktif === 'login') {
        renderLoginPage(root);
        return;
      }
      if (this.aktif === 'beranda') renderBeranda(s);
      else if (this.aktif === 'buat-surat') renderBuatSurat(s);
      else if (this.aktif === 'surat-kustom') renderSuratKustom();
      else if (this.aktif === 'agenda-masuk' || this.aktif === 'agenda-keluar') renderAgenda(this.aktif, s);
      else if (this.aktif === 'notulensi') renderNotulensi(s);
      else if (this.aktif === 'pengaturan') renderPengaturan();
      else if (this.aktif === 'keamanan') renderKeamanan(s);
      else renderBeranda(s);
    }
  };
  win.Router = Router;

  /* === BOOT APLIKASI (F5 0ms jika sesi tersimpan) === */
  function startApp() {
    var hashRoute = (win.location.hash || '').replace(/^#\/?/, '').split('?')[0];
    var token = Sesi.pulihkanToken();
    var bootLama = Sesi.bootTersimpan();

    if (token && bootLama) {
      Sesi.terapkanBoot(bootLama);
      Data.pulihkanSesi();
      Router.aktif = (hashRoute && hashRoute !== 'login') ? hashRoute : 'beranda';
      Router.render(); /* 0ms tampil seketika */

      Promise.all([
        API.panggil('auth.boot', { instansiId: Sesi.instansiId() }, { diam: true }),
        API.panggil('instansi.aset', { instansiId: Sesi.instansiId() }, { diam: true })
      ]).then(function (res) {
        if (hashData(res[0]) !== hashData(bootLama)) {
          Sesi.terapkanBoot(res[0]);
        }
        Sesi.aset = res[1] || Sesi.aset;
      }).catch(function (err) {
        if (err && err.code === 'AUTH_REQUIRED') Sesi.berakhir(err.message);
      });
    } else if (token) {
      Router.aktif = (hashRoute && hashRoute !== 'login') ? hashRoute : 'beranda';
      Promise.all([
        T('auth.boot', { instansiId: Sesi.instansiId() }),
        T('instansi.aset', { instansiId: Sesi.instansiId() })
      ]).then(function (res) {
        Sesi.terapkanBoot(res[0]);
        Sesi.aset = res[1] || { kop: '', ttd: '', stempel: '' };
        Router.render();
      }).catch(function () {
        Sesi.hapus();
        Router.ke('login');
      });
    } else {
      Router.aktif = 'login';
      Router.render();
    }
  }

  win.addEventListener('hashchange', function () {
    var h = (win.location.hash || '').replace(/^#\/?/, '').split('?')[0];
    if (h && h !== Router.aktif) {
      Router.aktif = h;
      Router.render();
    }
  });

  startApp();
})(window);
