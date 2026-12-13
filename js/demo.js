/* demo.js - Simulator Lokal Peramban (Hanya aktif jika URL GAS belum dipasang di js/config.js) */
(function (win) {
  var KEY = 'tegami_local_sim_v1';

  function initialState() {
    var now = new Date().toISOString();
    return {
      lockdown: false,
      sekretaris: {
        id: 'sek_utama',
        email: 'sekretaris@instansi.go.id',
        kodeUnik: 'SEK-TEGAMI-01',
        sandi: 'tegami1234',
        nama: 'Sekretaris Utama',
        jabatan: 'Sekretaris'
      },
      landing: {
        subBrand: 'Transformasi Elektronik Gerbang Administrasi Mandiri Instansi',
        judul: 'Satu Gerbang Cerdas untuk Semua Urusan Persuratan Instansi.',
        deskripsi: 'Susun surat resmi ber-kop instansi, kunci nomor otomatis tanpa duplikasi, arsipkan surat masuk dan keluar, hingga rekam notulensi rapat dengan transkrip suara.',
        judulKartu: 'Portal Khusus Sekretaris',
        subKartu: 'Masuk menggunakan email atau kode unik Sekretaris untuk mengelola dokumen instansi.',
        labelTombol: 'Masuk ke TEGAMI',
        catatanKeamanan: 'Akses terkunci hanya untuk Sekretaris terdaftar dengan token sesi terenkripsi.',
        tampilAnimasi: '1',
        pengumuman: ''
      },
      instansiList: [
        { id: 'inst_utama', kode: 'INST', nama: 'Instansi Utama (Demo)', spreadsheetId: 'SIM_DB_INST' }
      ],
      db: {
        inst_utama: {
          profil: {
            id: 'profil_utama',
            nama: 'Sekretariat Instansi Terpadu',
            kodeInstansi: 'INST',
            alamat: 'Jl. Merdeka Selatan No. 14, Jakarta Pusat 10110',
            telepon: '(021) 345-6789',
            email: 'sekretariat@instansi.go.id',
            website: 'www.instansi.go.id',
            namaPejabat: 'Drs. Hendra Wijaya, M.Si.',
            jabatanPejabat: 'Sekretaris Instansi',
            nipPejabat: '19780412 200501 1 004',
            kopFileId: '', ttdFileId: '', stempelFileId: '',
            skalaTtd: '100', skalaStempel: '100',
            tampilKop: '1', tampilTtd: '1', tampilStempel: '1',
            polaNomor: '{no_urut}/{kode_surat}/{kode_instansi}/{bulan_romawi}/{tahun}',
            resetPeriode: 'tahunan', nomorAwal: '1', urutTerakhir: '0', periodeTerakhir: String(new Date().getFullYear())
          },
          aset: { kop: '', ttd: '', stempel: '', pejabatTtd: {} },
          pejabatList: [
            { id: 'pj_utama', nama: 'Drs. Hendra Wijaya, M.Si.', jabatan: 'Sekretaris Instansi', nip: '19780412 200501 1 004', awalan: '', ttdFileId: '', defaultPosisi: 'kanan_bawah', urutan: '1', aktif: '1' },
            { id: 'pj_ketua', nama: 'H. Bambang Sutrisno, M.M.', jabatan: 'Kepala / Pimpinan Instansi', nip: '19720110 199803 1 002', awalan: 'Mengetahui,', ttdFileId: '', defaultPosisi: 'tengah_bawah', urutan: '2', aktif: '1' }
          ],
          masuk: [],
          keluar: [],
          customTemplates: [],
          notulensi: [],
          deTemplates: [],
          deDokumen: []
        }
      },
      audit: [
        { id: 'aud_1', waktu: now, aksi: 'SIMULATOR_SIAP', subjek: 'sistem', status: 'AKTIF', ringkasan: 'Mode pratinjau lokal siap diuji.' }
      ]
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) {
        var init = initialState();
        localStorage.setItem(KEY, JSON.stringify(init));
        return init;
      }
      return JSON.parse(raw);
    } catch (e) {
      return initialState();
    }
  }

  function save(st) {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
  }

  function romawi(m) { return ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][m] || 'I'; }

  function formatNo(pola, urut, kodeSurat, kodeInst, tgl) {
    var d = tgl ? new Date(tgl + 'T00:00:00') : new Date();
    var pad = ('000' + urut).slice(-3);
    var bln = ('0' + (d.getMonth() + 1)).slice(-2);
    return String(pola || '{no_urut}/{kode_surat}/{kode_instansi}/{bulan_romawi}/{tahun}')
      .replace(/\{no_urut\}/g, pad)
      .replace(/\{kode_surat\}/g, kodeSurat || '005')
      .replace(/\{kode_instansi\}/g, kodeInst || 'INST')
      .replace(/\{bulan_romawi\}/g, romawi(d.getMonth()))
      .replace(/\{bulan_angka\}/g, bln)
      .replace(/\{tahun\}/g, String(d.getFullYear()));
  }

  function execAction(req, st) {
    var a = req.action;
    var p = req.payload || {};
    var instId = p.instansiId || (st.instansiList[0] && st.instansiList[0].id);
    var tdb = st.db[instId] || st.db[st.instansiList[0].id];

    if (a === 'landing.get') return { ok: true, data: st.landing };
    if (a === 'auth.login') {
      var idn = String(p.identitas || '').trim();
      var pw = String(p.sandi || '');
      if (!idn || !pw) return { ok: false, error: { code: 'VALIDATION', message: 'Email/Kode Unik dan Kata Sandi wajib diisi.' } };
      if (st.lockdown && idn.toLowerCase() !== 'darurat') {
        return { ok: false, error: { code: 'LOCKDOWN', message: 'Mode Lockdown aktif.' } };
      }
      var matchUser = (idn.toLowerCase() === st.sekretaris.email.toLowerCase() || idn.toUpperCase() === st.sekretaris.kodeUnik.toUpperCase()) && pw === st.sekretaris.sandi;
      var matchDarurat = idn.toLowerCase() === 'darurat' && pw === 'darurat123';
      if (!matchUser && !matchDarurat) {
        st.audit.push({ id: 'aud_' + Date.now(), waktu: new Date().toISOString(), aksi: 'LOGIN_GAGAL', subjek: idn, status: 'DITOLAK', ringkasan: 'Kredensial salah.' });
        save(st);
        return { ok: false, error: { code: 'INVALID_CREDENTIALS', message: 'Email/Kode Unik atau Kata Sandi salah. (Demo: sekretaris@instansi.go.id / tegami1234)' } };
      }
      st.audit.push({ id: 'aud_' + Date.now(), waktu: new Date().toISOString(), aksi: 'LOGIN_BERHASIL', subjek: st.sekretaris.email, status: 'SUKSES', ringkasan: 'Login lokal berhasil.' });
      save(st);
      return { ok: true, data: { token: 'DEMO_HMAC_TOKEN_' + Date.now(), me: st.sekretaris } };
    }
    if (a === 'auth.lupaSandi') {
      return { ok: true, data: { terkirim: true, pesan: 'Mode Simulasi: gunakan OTP "123456" atau Recovery Key "RCV-DEMO-2026".' } };
    }
    if (a === 'auth.resetSandi') {
      if (p.metode === 'recovery' && p.recoveryKey !== 'RCV-DEMO-2026') {
        return { ok: false, error: { code: 'INVALID_CREDENTIALS', message: 'Recovery key simulasi salah (pakai RCV-DEMO-2026).' } };
      }
      if (p.metode !== 'recovery' && p.otp !== '123456') {
        return { ok: false, error: { code: 'INVALID_CREDENTIALS', message: 'OTP simulasi salah (pakai 123456).' } };
      }
      st.sekretaris.sandi = p.sandiBaru;
      st.lockdown = false;
      save(st);
      return { ok: true, data: { pesan: 'Kata sandi simulasi berhasil diperbarui.' } };
    }
    if (!req.token) return { ok: false, error: { code: 'AUTH_REQUIRED', message: 'Sesi habis.' } };

    if (a === 'auth.boot') {
      return {
        ok: true,
        data: {
          me: st.sekretaris,
          instansiList: st.instansiList,
          instansiAktif: st.instansiList.find(function (x) { return x.id === instId; }) || st.instansiList[0],
          profil: tdb.profil,
          pejabatList: (tdb.pejabatList || []).filter(function (x) { return String(x.aktif) !== '0'; }),
          kodeKlasifikasi: [
            { kode: '005', label: '005 - Undangan & Rapat' },
            { kode: '090', label: '090 - Perjalanan Dinas (SPPD)' },
            { kode: '140', label: '140 - Pemerintahan Desa' },
            { kode: '421', label: '421 - Pendidikan & Sekolah' },
            { kode: '518', label: '518 - Koperasi & UMKM' },
            { kode: '800', label: '800 - Kepegawaian & SDM' },
            { kode: '900', label: '900 - Keuangan & Pengadaan' },
            { kode: 'SK', label: 'SK - Surat Keputusan' },
            { kode: 'SE', label: 'SE - Surat Edaran' },
            { kode: 'ST', label: 'ST - Surat Tugas / Perintah' }
          ],
          lockdown: st.lockdown,
          landing: st.landing
        }
      };
    }
    if (a === 'dash.data') {
      var ym = new Date().toISOString().slice(0, 7);
      var gabung = tdb.keluar.slice(-5).map(function (k) {
        return { id: k.id, jenis: 'Keluar', judul: k.perihal, nomor: k.nomorSurat, tanggal: k.tanggalSurat, status: k.status, waktuSort: k.dibuat };
      }).concat(tdb.masuk.slice(-5).map(function (m) {
        return { id: m.id, jenis: 'Masuk', judul: 'Surat Masuk: ' + m.perihal, nomor: m.noAgenda, tanggal: m.tanggalTerima, status: m.status, waktuSort: m.dibuat };
      })).sort(function (x, y) { return String(y.waktuSort).localeCompare(String(x.waktuSort)); });
      return {
        ok: true,
        data: {
          instansiId: instId,
          nomorTerakhir: tdb.keluar.length ? tdb.keluar[tdb.keluar.length - 1].nomorSurat : 'Belum ada surat terbit',
          polaNomor: tdb.profil.polaNomor,
          masukBulanIni: tdb.masuk.filter(function (x) { return String(x.tanggalTerima).indexOf(ym) === 0; }).length,
          keluarBulanIni: tdb.keluar.filter(function (x) { return String(x.tanggalSurat).indexOf(ym) === 0; }).length,
          totalMasuk: tdb.masuk.length,
          totalKeluar: tdb.keluar.length,
          totalNotulensi: tdb.notulensi.length,
          profilLengkap: !!(tdb.profil.alamat && tdb.aset.kop && tdb.aset.ttd),
          aktivitas: gabung.slice(0, 6)
        }
      };
    }
    if (a === 'instansi.aset') return { ok: true, data: tdb.aset };
    if (a === 'instansi.list') return { ok: true, data: st.instansiList };
    if (a === 'instansi.buat') {
      var idBaru = 'inst_' + Date.now();
      var kd = String(p.kode || 'NEW').toUpperCase();
      var item = { id: idBaru, kode: kd, nama: p.nama, spreadsheetId: 'SIM_DB_' + kd };
      st.instansiList.push(item);
      st.db[idBaru] = initialState().db.inst_utama;
      st.db[idBaru].profil.nama = p.nama;
      st.db[idBaru].profil.kodeInstansi = kd;
      save(st);
      return { ok: true, data: { instansi: item, pesan: 'Database terpisah untuk "' + p.nama + '" berhasil dibuat (Simulasi).' } };
    }
    if (a === 'instansi.simpan') {
      Object.assign(tdb.profil, p);
      var meta = st.instansiList.find(function (x) { return x.id === instId; });
      if (meta && p.nama) meta.nama = p.nama;
      if (meta && p.kodeInstansi) meta.kode = p.kodeInstansi;
      save(st);
      return { ok: true, data: { profil: tdb.profil, pesan: 'Profil instansi tersimpan.' } };
    }
    if (a === 'instansi.upload') {
      tdb.aset[p.jenis] = p.base64;
      tdb.profil[p.jenis + 'FileId'] = 'demo_' + p.jenis;
      save(st);
      return { ok: true, data: { jenis: p.jenis, dataUrl: p.base64, pesan: 'Aset ' + p.jenis.toUpperCase() + ' terpasang.' } };
    }
    if (a === 'pejabat.list') return { ok: true, data: (tdb.pejabatList || []).filter(function (x) { return String(x.aktif) !== '0'; }) };
    if (a === 'pejabat.simpan') {
      if (!tdb.pejabatList) tdb.pejabatList = [];
      if (!tdb.aset.pejabatTtd) tdb.aset.pejabatTtd = {};
      var pjId = p.id || ('pj_' + Date.now());
      var existingPj = tdb.pejabatList.find(function (x) { return x.id === pjId; });
      if (p.ttdBase64) tdb.aset.pejabatTtd[pjId] = p.ttdBase64;
      var pjObj = {
        id: pjId,
        nama: p.nama,
        jabatan: p.jabatan,
        nip: p.nip || '',
        awalan: p.awalan || '',
        ttdFileId: p.ttdBase64 ? ('demo_' + pjId) : (existingPj ? existingPj.ttdFileId : ''),
        defaultPosisi: p.defaultPosisi || 'kanan_bawah',
        urutan: p.urutan || '1',
        aktif: '1'
      };
      if (existingPj) Object.assign(existingPj, pjObj); else tdb.pejabatList.push(pjObj);
      save(st);
      return { ok: true, data: { pejabat: pjObj, ttdDataUrl: tdb.aset.pejabatTtd[pjId] || '', pesan: 'Penanda tangan "' + pjObj.nama + '" berhasil disimpan.' } };
    }
    if (a === 'pejabat.hapus') {
      var targetPj = (tdb.pejabatList || []).find(function (x) { return x.id === p.id; });
      if (targetPj) { targetPj.aktif = '0'; save(st); }
      return { ok: true, data: { pesan: 'Penanda tangan dihapus.' } };
    }
    if (a === 'surat.terbitkan') {
      var modeNo = p.modeNomor || (p.nomorManual ? 'manual' : 'otomatis');
      var urut = Number(tdb.profil.urutTerakhir || 0) + 1;
      var noFinal = modeNo === 'tanpa' ? 'TANPA-NOMOR' : (modeNo === 'manual' && p.nomorManual ? p.nomorManual : formatNo(tdb.profil.polaNomor, urut, p.kodeKlasifikasi, tdb.profil.kodeInstansi, p.tanggalSurat));
      if (modeNo === 'otomatis') tdb.profil.urutTerakhir = String(urut);
      var sk = {
        id: 'sk_' + Date.now(),
        nomorSurat: noFinal,
        tanggalSurat: p.tanggalSurat,
        kodeKlasifikasi: p.kodeKlasifikasi,
        kategori: p.kategori,
        namaTemplate: p.namaTemplate,
        peruntukan: p.peruntukan || '',
        tujuan: p.tujuan || '',
        perihal: p.perihal || '',
        isiHtml: p.isiHtml || '',
        penandaTangan: p.penandaTangan || tdb.profil.namaPejabat,
        status: 'Terbit',
        kodeVerifikasi: 'DEMO' + Math.random().toString(36).slice(2, 10).toUpperCase(),
        dibuat: new Date().toISOString()
      };
      tdb.keluar.push(sk);
      save(st);
      return { ok: true, data: { surat: sk, urutTerakhir: tdb.profil.urutTerakhir, pesan: 'Surat "' + noFinal + '" diterbitkan.' } };
    }
    if (a === 'agenda.list') return { ok: true, data: { masuk: tdb.masuk.slice().reverse(), keluar: tdb.keluar.slice().reverse() } };
    if (a === 'agenda.catatMasuk') {
      var sm = {
        id: 'sm_' + Date.now(),
        noAgenda: 'AGD-' + new Date().getFullYear() + '/' + ('000' + (tdb.masuk.length + 1)).slice(-3),
        nomorAsal: p.nomorAsal,
        tanggalSurat: p.tanggalSurat,
        tanggalTerima: p.tanggalTerima,
        pengirim: p.pengirim,
        perihal: p.perihal,
        urgensi: p.urgensi || 'Biasa',
        status: p.disposisi ? 'Tercatat' : 'Perlu Disposisi',
        disposisi: p.disposisi || '',
        lampiranNama: p.lampiranNama || '',
        lampiranUrl: p.lampiranBase64 ? '#' : '',
        dibuat: new Date().toISOString()
      };
      tdb.masuk.push(sm);
      save(st);
      return { ok: true, data: { surat: sm, pesan: 'Surat masuk "' + sm.noAgenda + '" tercatat.' } };
    }
    if (a === 'agenda.disposisi') {
      var target = tdb.masuk.find(function (x) { return x.id === p.id; });
      if (target) { target.disposisi = p.disposisi; target.status = p.status || 'Selesai'; save(st); }
      return { ok: true, data: { pesan: 'Disposisi diperbarui.' } };
    }
    if (a === 'template.list') return { ok: true, data: tdb.customTemplates.slice().reverse() };
    if (a === 'template.simpan') {
      var ct = Object.assign({ id: 'ct_' + Date.now(), dibuat: new Date().toISOString() }, p);
      tdb.customTemplates.push(ct);
      save(st);
      return { ok: true, data: { template: ct, pesan: 'Template kustom tersimpan.' } };
    }
    if (a === 'notulensi.list') return { ok: true, data: tdb.notulensi.slice().reverse() };
    if (a === 'notulensi.simpan') {
      var nt = Object.assign({ id: p.id || ('not_' + Date.now()), dibuat: new Date().toISOString(), status: 'Tersimpan' }, p);
      var idxNt = tdb.notulensi.findIndex(function (x) { return x.id === nt.id; });
      if (idxNt > -1) tdb.notulensi[idxNt] = nt; else tdb.notulensi.push(nt);
      save(st);
      return { ok: true, data: { notulensi: nt, pesan: 'Notulensi rapat tersimpan.' } };
    }
    if (a === 'landing.simpan') {
      Object.assign(st.landing, p);
      save(st);
      return { ok: true, data: { landing: st.landing, pesan: 'Tampilan landing page diperbarui.' } };
    }
    if (a === 'auth.buatKodeUnik') {
      st.sekretaris.kodeUnik = p.kodeUnik || ('SEK-' + Math.random().toString(36).slice(2, 6).toUpperCase() + '-' + Math.floor(100 + Math.random() * 899));
      save(st);
      return { ok: true, data: { kodeUnik: st.sekretaris.kodeUnik, pesan: 'Kode unik baru dibuat.' } };
    }
    if (a === 'auth.gantiSandi') {
      if (p.email) st.sekretaris.email = p.email;
      if (p.sandiBaru) st.sekretaris.sandi = p.sandiBaru;
      save(st);
      return { ok: true, data: { pesan: 'Kredensial Sekretaris diperbarui.' } };
    }
    if (a === 'security.status') {
      return {
        ok: true,
        data: {
          lockdown: st.lockdown,
          gagalLoginTercatat: 0,
          secretTersamar: 'DEMO••••••XYZ',
          recoveryTersedia: true,
          audit: st.audit.slice(-20).reverse()
        }
      };
    }
    if (a === 'security.simulasi') {
      var sken = [
        { serangan: '1. Token Forgery / Manipulasi Sesi HMAC', vektor: 'Ubah 1 byte tanda tangan token.', hasil: 'TERBLOKIR', penanganan: 'samaAman_() menolak token dalam < 1 ms.' },
        { serangan: '2. Spreadsheet Formula Injection', vektor: 'Payload =IMPORTXML(...) di kolom Perihal.', hasil: 'TERBLOKIR', penanganan: 'sel_() menambahkan prefiks kutip tunggal aman.' },
        { serangan: '3. Session Hijack Replay Pasca-Revoke', vektor: 'Gunakan token tercuri setelah Putus Sesi.', hasil: 'TERBLOKIR', penanganan: 'REV_<email> menggugurkan semua token lama.' },
        { serangan: '4. Kebocoran Kredensial pada Audit Log', vektor: 'Log berisi field password/token/otp.', hasil: 'TERBLOKIR', penanganan: 'redaksi_() menyamarkan seluruh field sensitif.' }
      ];
      st.audit.push({ id: 'aud_' + Date.now(), waktu: new Date().toISOString(), aksi: 'SIMULASI_SERANGAN', subjek: st.sekretaris.email, status: 'SELESAI', ringkasan: '4/4 skenario terblokir.' });
      save(st);
      return { ok: true, data: { waktuUji: new Date().toISOString(), skor: '4/4 Pertahanan Aktif', skenario: sken } };
    }
    if (a === 'security.respon') {
      if (p.aksiCepat === 'lockdown_on') { st.lockdown = true; save(st); return { ok: true, data: { lockdown: true, paksaKeluar: true, pesan: 'Mode Lockdown diaktifkan.' } }; }
      if (p.aksiCepat === 'lockdown_off') { st.lockdown = false; save(st); return { ok: true, data: { lockdown: false, pesan: 'Mode Lockdown dinonaktifkan.' } }; }
      return { ok: true, data: { paksaKeluar: true, pesan: 'Sesi dirotasi.' } };
    }
    if (a === 'de.list') return { ok: true, data: { templates: tdb.deTemplates, dokumen: tdb.deDokumen } };
    if (a === 'doc.verifikasi') {
      var q = String(p.kode || '').toUpperCase();
      var found = tdb.keluar.find(function (k) { return String(k.kodeVerifikasi).toUpperCase() === q; });
      return { ok: true, data: found ? { valid: true, instansi: tdb.profil.nama, nomor: found.nomorSurat, perihal: found.perihal, tanggal: found.tanggalSurat } : { valid: false, message: 'Kode tidak ditemukan.' } };
    }
    if (a === 'migrasi.jalankan') {
      return { ok: true, data: { dryRun: p.dryRun !== false, totalSumber: 0, siapImpor: 0, dilewatiDuplikat: 0, pesan: 'Sambungkan URL GAS live untuk membaca Spreadsheet Google asli.' } };
    }
    return { ok: false, error: { code: 'NOT_FOUND', message: 'Aksi belum tersedia di simulator lokal.' } };
  }

  win.TegamiDemo = {
    handle: function (req) {
      return new Promise(function (resolve) {
        setTimeout(function () {
          var st = load();
          if (req.action === 'batch') {
            var calls = (req.payload && req.payload.calls) || [];
            resolve({
              ok: true,
              ms: 42,
              v: '1.0.0-sim',
              data: calls.map(function (c) {
                return execAction({ action: c.action, token: req.token, payload: c.payload || {} }, st);
              })
            });
            return;
          }
          var sesudah = req.payload && req.payload._sesudah;
          var res = execAction(req, st);
          res.ms = 48;
          res.v = '1.0.0-sim';
          if (res.ok && sesudah) {
            var tok = (res.data && res.data.token) || req.token;
            res.sesudah = sesudah.map(function (c) {
              return execAction({ action: c[0], token: tok, payload: c[1] || {} }, st);
            });
          }
          resolve(res);
        }, 65);
      });
    }
  };
})(window);
