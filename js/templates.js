/* templates.js - Katalog 36 Template Surat Resmi Multi-Instansi (Umum, Keuangan/SDM, OPD, Desa, Koperasi, Sekolah) */

(function (win) {
  var KATEGORI = [
    'Semua',
    'Umum',
    'Keuangan & SDM',
    'Pemda/OPD',
    'Desa',
    'Koperasi',
    'Sekolah',
    'Template Saya'
  ];

  function f(key, label, tipe, def, ph) {
    return { key: key, label: label, tipe: tipe || 'text', def: def || '', ph: ph || '' };
  }

  function buatTpl(id, kategori, nama, kode, peruntukan, fields, builder) {
    return {
      id: id,
      kategori: kategori,
      nama: nama,
      kodeDefault: kode,
      peruntukan: peruntukan,
      fields: fields,
      renderBody: builder
    };
  }

  var TEMPLATES = [
    /* === 1. UMUM & LINTAS INSTANSI (11) === */
    buatTpl('um_undangan', 'Umum', 'Surat Undangan Rapat', '005', 'Mengundang pejabat, anggota, atau mitra menghadiri rapat resmi', [
      f('tujuan', 'Kepada / Yth.', 'text', 'Para Kepala Unit & Anggota Tim', 'Nama / Jabatan penerima'),
      f('perihal', 'Perihal', 'text', 'Undangan Rapat Koordinasi Evaluasi', ''),
      f('hariTgl', 'Hari / Tanggal Rapat', 'text', 'Kamis, 17 Desember 2026', ''),
      f('waktu', 'Waktu', 'text', '09.00 WIB s.d. selesai', ''),
      f('tempat', 'Tempat / Tautan', 'text', 'Ruang Rapat Utama Lt. 2', ''),
      f('agenda', 'Agenda Pembahasan', 'textarea', '1. Evaluasi capaian program berjalan\n2. Penyusunan rencana kerja periode berikutnya')
    ], function (d) {
      return '<p>Dengan hormat,</p>' +
        '<p>Sehubungan dengan agenda koordinasi dan sinkronisasi program kerja instansi, kami mengharap kehadiran Bapak/Ibu dalam rapat yang akan diselenggarakan pada:</p>' +
        '<table style="margin:10px 0 12px 16px;border-collapse:collapse;">' +
        '<tr><td style="width:130px;padding:2px 0;">Hari, Tanggal</td><td>: ' + d.hariTgl + '</td></tr>' +
        '<tr><td style="padding:2px 0;">Waktu</td><td>: ' + d.waktu + '</td></tr>' +
        '<tr><td style="padding:2px 0;">Tempat</td><td>: ' + d.tempat + '</td></tr>' +
        '<tr><td style="padding:2px 0;vertical-align:top;">Agenda</td><td>: ' + String(d.agenda).replace(/\n/g, '<br>&nbsp;&nbsp;') + '</td></tr>' +
        '</table>' +
        '<p>Mengingat pentingnya agenda tersebut, kami harapkan kehadiran Bapak/Ibu tepat pada waktunya. Atas perhatian dan kerja samanya, kami ucapkan terima kasih.</p>';
    }),

    buatTpl('um_tugas', 'Umum', 'Surat Perintah Tugas (SPT)', 'ST', 'Menugaskan personel untuk melaksanakan dinas atau kegiatan resmi', [
      f('tujuan', 'Nama yang Ditugaskan', 'text', 'Budi Santoso, S.E.', ''),
      f('jabatanPegawai', 'Jabatan / Unit', 'text', 'Staf Operasional', ''),
      f('perihal', 'Keperluan / Tugas', 'text', 'Menghadiri Rapat Koordinasi & Verifikasi Berkas', ''),
      f('waktuTugas', 'Tanggal Pelaksanaan', 'text', '18 s.d. 19 Desember 2026', ''),
      f('lokasiTugas', 'Lokasi Tujuan', 'text', 'Kantor Wilayah Provinsi', '')
    ], function (d) {
      return '<p>Yang bertanda tangan di bawah ini menugaskan kepada:</p>' +
        '<table style="margin:8px 0 12px 16px;border-collapse:collapse;">' +
        '<tr><td style="width:140px;padding:2px 0;">Nama</td><td>: <b>' + d.tujuan + '</b></td></tr>' +
        '<tr><td style="padding:2px 0;">Jabatan</td><td>: ' + d.jabatanPegawai + '</td></tr>' +
        '</table>' +
        '<p>Untuk melaksanakan tugas: <b>' + d.perihal + '</b> pada tanggal ' + d.waktuTugas + ' bertempat di ' + d.lokasiTugas + '.</p>' +
        '<p>Demikian surat perintah tugas ini diterbitkan untuk dilaksanakan dengan penuh tanggung jawab dan melaporkan hasilnya setelah selesai bertugas.</p>';
    }),

    buatTpl('um_sk', 'Umum', 'Surat Keputusan (SK)', 'SK', 'Menetapkan kebijakan, panitia, atau pengangkatan resmi', [
      f('tujuan', 'Pihak Terkait / Subjek SK', 'text', 'Tim Pelaksana Kegiatan Tahun 2026', ''),
      f('perihal', 'Tentang (Judul Keputusan)', 'text', 'Penetapan Susunan Panitia Pelaksana Kegiatan', ''),
      f('menimbang', 'Konsideran Menimbang', 'textarea', 'Bahwa untuk kelancaran pelaksanaan kegiatan operasional perlu ditetapkan susunan panitia pelaksana yang bertanggung jawab.'),
      f('memutuskan', 'Isi Diktum Keputusan', 'textarea', 'KESATU: Menetapkan nama-nama yang ditunjuk sebagai Panitia Pelaksana.\nKEDUA: Keputusan ini berlaku sejak tanggal ditetapkan.')
    ], function (d) {
      return '<p><b>MENIMBANG:</b><br>' + d.menimbang + '</p>' +
        '<p><b>MEMUTUSKAN:</b></p>' +
        '<p>Menetapkan Keputusan tentang <b>' + d.perihal + '</b> untuk ' + d.tujuan + '.</p>' +
        '<p>' + String(d.memutuskan).replace(/\n/g, '<br>') + '</p>';
    }),

    buatTpl('um_se', 'Umum', 'Surat Edaran (SE)', 'SE', 'Menyampaikan instruksi atau pemberitahuan serentak internal/eksternal', [
      f('tujuan', 'Ditujukan Kepada', 'text', 'Seluruh Unit Kerja & Pegawai', ''),
      f('perihal', 'Tentang', 'text', 'Pedoman Tertib Administrasi & Arsip Digital', ''),
      f('isiUtama', 'Isi Edaran', 'textarea', 'Dalam rangka meningkatkan ketertiban administrasi persuratan, seluruh unit kerja diwajibkan mendaftarkan surat keluar melalui sistem sekretariat terpadu mulai bulan berjalan.')
    ], function (d) {
      return '<p>Kepada Yth. ' + d.tujuan + '</p>' +
        '<p>Dengan hormat,</p>' +
        '<p>' + String(d.isiUtama).replace(/\n/g, '<br><br>') + '</p>' +
        '<p>Demikian surat edaran ini disampaikan untuk dipedomani dan dilaksanakan sebagaimana mestinya.</p>';
    }),

    buatTpl('um_permohonan', 'Umum', 'Surat Permohonan Resmi', '005', 'Mengajukan permohonan izin, bantuan, narasumber, atau kerja sama', [
      f('tujuan', 'Kepada Yth.', 'text', 'Pimpinan Instansi Mitra', ''),
      f('perihal', 'Perihal Permohonan', 'text', 'Permohonan Kerja Sama & Dukungan Narasumber', ''),
      f('isiPermohonan', 'Uraian Permohonan', 'textarea', 'Bersama surat ini kami mengajukan permohonan kesediaan Bapak/Ibu untuk menjadi narasumber / mitra pada kegiatan pembinaan administrasi yang akan kami selenggarakan.'),
      f('waktuTempat', 'Waktu & Tempat', 'text', 'Selasa, 22 Desember 2026 pukul 09.00 WIB', '')
    ], function (d) {
      return '<p>Dengan hormat,</p>' +
        '<p>' + String(d.isiPermohonan).replace(/\n/g, '<br><br>') + '</p>' +
        '<p>Adapun pelaksanaan kegiatan direncanakan pada: <b>' + d.waktuTempat + '</b>.</p>' +
        '<p>Besar harapan kami permohonan ini dapat dikabulkan. Atas perhatian dan kerja sama Bapak/Ibu, kami sampaikan terima kasih.</p>';
    }),

    buatTpl('um_pinjam_tempat', 'Umum', 'Surat Permohonan Peminjaman Tempat / Fasilitas', '005', 'Meminjam aula, ruang rapat, atau sarana prasarana pihak lain', [
      f('tujuan', 'Kepada Pengelola / Yth.', 'text', 'Kepala Bagian Umum & Perlengkapan', ''),
      f('perihal', 'Perihal', 'text', 'Permohonan Peminjaman Ruang Aula & Peralatan Audio', ''),
      f('fasilitas', 'Fasilitas yang Dipinjam', 'text', 'Aula Utama, Proyektor, dan 2 Mikrofon Nirkabel', ''),
      f('waktuPinjam', 'Hari, Tanggal & Jam', 'text', 'Sabtu, 20 Desember 2026 (08.00 - 15.00 WIB)', '')
    ], function (d) {
      return '<p>Dengan hormat,</p>' +
        '<p>Sehubungan dengan penyelenggaraan kegiatan resmi instansi, kami mengajukan permohonan peminjaman fasilitas berupa <b>' + d.fasilitas + '</b> untuk digunakan pada:</p>' +
        '<p style="margin-left:16px;">Waktu Penggunaan: <b>' + d.waktuPinjam + '</b></p>' +
        '<p>Kami berkomitmen menjaga kebersihan, ketertiban, dan keutuhan sarana selama peminjaman berlangsung. Atas izin dan bantuannya, kami ucapkan terima kasih.</p>';
    }),

    buatTpl('um_terima_kasih', 'Umum', 'Surat Ucapan Terima Kasih', '005', 'Menyampaikan apresiasi resmi pasca-acara, bantuan, atau kerja sama', [
      f('tujuan', 'Kepada Yth.', 'text', 'Bapak/Ibu Mitra Pendukung Kegiatan', ''),
      f('perihal', 'Perihal', 'text', 'Ucapan Terima Kasih atas Dukungan Kegiatan', ''),
      f('namaKegiatan', 'Nama Kegiatan / Bantuan', 'text', 'Pelatihan Tata Kelola Persuratan Digital 2026', ''),
      f('pesanApresiasi', 'Catatan Apresiasi', 'textarea', 'Kehadiran dan kontribusi Bapak/Ibu sangat membantu kelancaran serta keberhasilan seluruh rangkaian acara kami.')
    ], function (d) {
      return '<p>Dengan hormat,</p>' +
        '<p>Sehubungan dengan telah terlaksananya kegiatan <b>' + d.namaKegiatan + '</b> dengan baik dan lancar, kami menyampaikan ucapan terima kasih yang sebesar-besarnya atas dukungan dan partisipasi Bapak/Ibu.</p>' +
        '<p>' + d.pesanApresiasi + '</p>' +
        '<p>Semoga kerja sama yang baik ini dapat terus terjalin di masa mendatang.</p>';
    }),

    buatTpl('um_kuasa', 'Umum', 'Surat Kuasa', 'KET', 'Memberikan pelimpahan wewenang resmi kepada penerima kuasa', [
      f('tujuan', 'Nama Penerima Kuasa', 'text', 'Siti Aminah, S.H.', ''),
      f('nikPenerima', 'NIK / NIP Penerima Kuasa', 'text', '3171024405900002', ''),
      f('perihal', 'Perihal Kuasa', 'text', 'Pengurusan & Pengambilan Dokumen Resmi Instansi', ''),
      f('rincianKuasa', 'Lingkup Wewenang', 'textarea', 'Menyerahkan berkas persyaratan, menandatangani tanda terima, dan mengambil dokumen asli atas nama instansi pemberi kuasa.')
    ], function (d) {
      return '<p>Yang bertanda tangan di bawah ini memberikan kuasa penuh kepada:</p>' +
        '<table style="margin:8px 0 12px 16px;border-collapse:collapse;">' +
        '<tr><td style="width:140px;padding:2px 0;">Nama</td><td>: <b>' + d.tujuan + '</b></td></tr>' +
        '<tr><td style="padding:2px 0;">NIK / NIP</td><td>: ' + d.nikPenerima + '</td></tr>' +
        '</table>' +
        '<p>Khusus untuk bertindak atas nama pemberi kuasa dalam hal: <b>' + d.perihal + '</b>, meliputi: ' + d.rincianKuasa + '</p>' +
        '<p>Demikian surat kuasa ini dibuat untuk dipergunakan sebagaimana mestinya.</p>';
    }),

    buatTpl('um_bast', 'Umum', 'Berita Acara Serah Terima Barang / Aset (BAST)', 'BA', 'Mendokumentasikan serah terima barang atau inventaris antar pihak', [
      f('tujuan', 'Pihak Kedua (Penerima)', 'text', 'Kepala Bagian Logistik', ''),
      f('perihal', 'Perihal BAST', 'text', 'Serah Terima Perangkat Komputer & Printer Operasional', ''),
      f('daftarBarang', 'Rincian Barang / Kondisi', 'textarea', '1. 2 Unit Laptop Operasional (Kondisi Baik)\n2. 1 Unit Printer Laser A4 (Kondisi Baik)')
    ], function (d) {
      return '<p>Pada hari ini telah dilaksanakan serah terima barang/aset kepada <b>' + d.tujuan + '</b> dengan rincian sebagai berikut:</p>' +
        '<p style="margin-left:16px;">' + String(d.daftarBarang).replace(/\n/g, '<br>') + '</p>' +
        '<p>Sejak berita acara ini ditandatangani, tanggung jawab pemeliharaan dan penggunaan aset beralih kepada Pihak Penerima.</p>';
    }),

    buatTpl('um_disposisi', 'Umum', 'Lembar Disposisi Pimpinan', '005', 'Instruksi tindak lanjut pimpinan atas surat masuk', [
      f('tujuan', 'Diteruskan Kepada', 'text', 'Kepala Subbagian Administrasi', ''),
      f('perihal', 'Perihal Surat Masuk Terkait', 'text', 'Tindak Lanjut Surat Undangan Koordinasi Wilayah', ''),
      f('nomorAsal', 'Nomor & Asal Surat', 'text', '045/UND/2026 dari Sekretariat Daerah', ''),
      f('instruksi', 'Isi Instruksi Disposisi', 'textarea', 'Harap segera ditindaklanjuti, siapkan bahan paparan, dan laporkan hasilnya paling lambat H-1.')
    ], function (d) {
      return '<p><b>Referensi Surat Masuk:</b> ' + d.nomorAsal + '</p>' +
        '<p><b>Diteruskan Kepada:</b> ' + d.tujuan + '</p>' +
        '<p><b>Instruksi Disposisi:</b><br>' + String(d.instruksi).replace(/\n/g, '<br>') + '</p>';
    }),

    buatTpl('um_sp1', 'Umum', 'Surat Peringatan Pertama (SP 1)', '800', 'Teguran administratif resmi atas pelanggaran disiplin/prosedur', [
      f('tujuan', 'Nama Pegawai / Penerima', 'text', 'Ahmad Fauzi', ''),
      f('jabatan', 'Jabatan / Divisi', 'text', 'Staf Lapangan', ''),
      f('perihal', 'Perihal', 'text', 'Surat Peringatan Pertama (SP 1) Disiplin Kerja', ''),
      f('alasanSp', 'Uraian Pelanggaran', 'textarea', 'Ketidakhadiran tanpa keterangan selama 3 hari kerja berturut-turut serta keterlambatan penyampaian laporan operasional.')
    ], function (d) {
      return '<p>Surat peringatan ini diberikan kepada saudara <b>' + d.tujuan + '</b> (' + d.jabatan + ') sehubungan dengan pelanggaran disiplin kerja berupa:</p>' +
        '<p style="margin-left:16px;">' + d.alasanSp + '</p>' +
        '<p>Surat Peringatan Pertama ini berlaku selama 6 (enam) bulan. Apabila dalam masa tersebut terjadi pelanggaran kembali, manajemen berhak menjatuhkan sanksi lanjutan sesuai peraturan yang berlaku.</p>';
    }),

    /* === 2. KEUANGAN, PENGADAAN & SDM (6) === */
    buatTpl('keu_invoice', 'Keuangan & SDM', 'Surat Penagihan (Invoice)', '900', 'Penagihan pembayaran jasa atau pengadaan barang kepada klien', [
      f('tujuan', 'Kepada / Klien', 'text', 'PT Mitra Karya Sejahtera', ''),
      f('perihal', 'Perihal Tagihan', 'text', 'Penagihan Pembayaran Jasa Pengadaan Periode Desember 2026', ''),
      f('rincianTagihan', 'Rincian Item & Nilai', 'textarea', '1. Pengadaan Perlengkapan Kantor: Rp 8.500.000\n2. Jasa Instalasi & Pelatihan: Rp 2.000.000\nTotal Tagihan: Rp 10.500.000'),
      f('rekening', 'Nomor Rekening Tujuan', 'text', 'Bank Mandiri 123-000-456-7890 a.n. Instansi', '')
    ], function (d) {
      return '<p>Dengan hormat,</p>' +
        '<p>Bersama surat ini kami sampaikan rincian tagihan pembayaran atas pekerjaan/pengadaan yang telah diselesaikan:</p>' +
        '<p style="margin-left:16px;">' + String(d.rincianTagihan).replace(/\n/g, '<br>') + '</p>' +
        '<p>Pembayaran dapat ditransfer ke rekening: <b>' + d.rekening + '</b> paling lambat 14 hari kalender sejak surat ini diterima.</p>';
    }),

    buatTpl('keu_po', 'Keuangan & SDM', 'Surat Pesanan Barang / Jasa (PO)', '900', 'Pemesanan resmi barang atau jasa kepada vendor/supplier', [
      f('tujuan', 'Kepada Vendor / Supplier', 'text', 'CV Sumber Makmur Jaya', ''),
      f('perihal', 'Perihal Pesanan', 'text', 'Pemesanan Alat Tulis Kantor & Kertas A4', ''),
      f('daftarPesanan', 'Daftar Barang & Jumlah', 'textarea', '1. Kertas HVS A4 80gr: 50 Rim\n2. Tinta Printer Hitam: 10 Botol\n3. Map Dokumen Instansi: 100 Buah'),
      f('batasKirim', 'Batas Waktu Pengiriman', 'text', 'Maksimal 24 Desember 2026 ke Gudang Utama', '')
    ], function (d) {
      return '<p>Dengan hormat,</p>' +
        '<p>Kami mengajukan pemesanan resmi (Purchase Order) barang/jasa dengan spesifikasi berikut:</p>' +
        '<p style="margin-left:16px;">' + String(d.daftarPesanan).replace(/\n/g, '<br>') + '</p>' +
        '<p>Pengiriman mohon dilakukan sebelum <b>' + d.batasKirim + '</b> disertai nota pengiriman resmi.</p>';
    }),

    buatTpl('sdm_paklaring', 'Keuangan & SDM', 'Surat Keterangan Pengalaman Kerja (Paklaring)', '800', 'Menerangkan masa kerja dan jabatan mantan/pegawai aktif', [
      f('tujuan', 'Nama Pegawai', 'text', 'Rina Marlina, S.Kom.', ''),
      f('jabatanAkhir', 'Jabatan Terakhir', 'text', 'Analis Sistem Informasi', ''),
      f('masaKerja', 'Masa Bakti', 'text', '01 Maret 2022 s.d. 30 November 2026', ''),
      f('perihal', 'Perihal', 'text', 'Surat Keterangan Pengalaman Kerja', '')
    ], function (d) {
      return '<p>Yang bertanda tangan di bawah ini menerangkan dengan sebenarnya bahwa:</p>' +
        '<table style="margin:8px 0 12px 16px;border-collapse:collapse;">' +
        '<tr><td style="width:140px;padding:2px 0;">Nama</td><td>: <b>' + d.tujuan + '</b></td></tr>' +
        '<tr><td style="padding:2px 0;">Jabatan Terakhir</td><td>: ' + d.jabatanAkhir + '</td></tr>' +
        '<tr><td style="padding:2px 0;">Masa Kerja</td><td>: ' + d.masaKerja + '</td></tr>' +
        '</table>' +
        '<p>Selama bekerja di instansi kami, yang bersangkutan telah menunjukkan dedikasi dan kinerja yang baik. Demikian surat keterangan ini dibuat agar dapat dipergunakan sebagaimana mestinya.</p>';
    }),

    buatTpl('sdm_cuti', 'Keuangan & SDM', 'Surat Izin Cuti Pegawai', '800', 'Persetujuan resmi izin cuti tahunan/khusus bagi pegawai', [
      f('tujuan', 'Nama Pegawai', 'text', 'Dian Pratama', ''),
      f('jabatan', 'Jabatan / Unit', 'text', 'Staf Keuangan', ''),
      f('jenisCuti', 'Jenis & Lama Cuti', 'text', 'Cuti Tahunan (3 Hari Kerja: 22-24 Des 2026)', ''),
      f('perihal', 'Perihal', 'text', 'Persetujuan Izin Cuti Pegawai', '')
    ], function (d) {
      return '<p>Menindaklanjuti permohonan cuti yang diajukan oleh <b>' + d.tujuan + '</b> (' + d.jabatan + '), dengan ini diberikan izin untuk mengambil <b>' + d.jenisCuti + '</b>.</p>' +
        '<p>Selama masa cuti, tugas operasional yang mendesak agar diserahterimakan sementara kepada rekan satu unit. Demikian surat izin cuti ini diterbitkan.</p>';
    }),

    buatTpl('sdm_offering', 'Keuangan & SDM', 'Surat Penawaran Kerja (Offering Letter)', '800', 'Penawaran resmi penerimaan kerja beserta posisi & hak pegawai', [
      f('tujuan', 'Kepada Kandidat', 'text', 'Fajar Nugroho, S.T.', ''),
      f('posisi', 'Posisi yang Ditawarkan', 'text', 'Staf Administrasi & IT Support', ''),
      f('tanggalMulai', 'Tanggal Mulai Bergabung', 'text', '04 Januari 2027', ''),
      f('perihal', 'Perihal', 'text', 'Surat Penawaran Kerja (Offering Letter)', ''),
      f('ketentuan', 'Ringkasan Kompensasi & Status', 'textarea', 'Status Kontrak Awal 12 Bulan, Kompensasi Pokok & Tunjangan Transport sesuai kesepakatan wawancara.')
    ], function (d) {
      return '<p>Dengan hormat,</p>' +
        '<p>Berdasarkan hasil seleksi wawancara, kami dengan senang hati menawarkan posisi sebagai <b>' + d.posisi + '</b> mulai tanggal <b>' + d.tanggalMulai + '</b>.</p>' +
        '<p><b>Ketentuan Utama:</b> ' + d.ketentuan + '</p>' +
        '<p>Mohon konfirmasi kesediaan Anda paling lambat 3 hari kerja sejak surat ini diterima.</p>';
    }),

    buatTpl('sdm_penghasilan', 'Keuangan & SDM', 'Surat Keterangan Penghasilan Karyawan', '900', 'Verifikasi penghasilan pegawai untuk keperluan perbankan/KPR/visa', [
      f('tujuan', 'Nama Pegawai', 'text', 'Andi Saputra', ''),
      f('jabatan', 'Jabatan', 'text', 'Koordinator Lapangan', ''),
      f('penghasilan', 'Total Penghasilan per Bulan', 'text', 'Rp 7.500.000 (Tujuh Juta Lima Ratus Ribu Rupiah)', ''),
      f('perihal', 'Perihal', 'text', 'Surat Keterangan Penghasilan Karyawan', '')
    ], function (d) {
      return '<p>Yang bertanda tangan di bawah ini menerangkan bahwa <b>' + d.tujuan + '</b> berstatus sebagai pegawai aktif dengan jabatan <b>' + d.jabatan + '</b> dan menerima penghasilan tetap setiap bulan sebesar <b>' + d.penghasilan + '</b>.</p>' +
        '<p>Surat keterangan ini diterbitkan atas permintaan yang bersangkutan untuk keperluan administrasi perbankan/keuangan.</p>';
    }),

    /* === 3. PEMERINTAHAN DAERAH / OPD (3) === */
    buatTpl('opd_telaahan', 'Pemda/OPD', 'Telaahan Staf', '005', 'Analisis kebijakan dan rekomendasi teknis staf kepada pimpinan OPD', [
      f('tujuan', 'Kepada Yth. Pimpinan', 'text', 'Kepala Dinas / Pimpinan OPD', ''),
      f('perihal', 'Pokok Persoalan', 'text', 'Optimalisasi Digitalisasi Arsip Persuratan Triwulan IV', ''),
      f('fakta', 'Fakta & Data Pendukung', 'textarea', 'Volume surat keluar meningkat dan pencatatan manual rentan menyebabkan duplikasi penomoran.'),
      f('saran', 'Saran Tindak Lanjut', 'textarea', 'Menerapkan sistem penomoran terkunci dan penyimpanan PDF terintegrasi per unit kerja.')
    ], function (d) {
      return '<p><b>I. Pokok Persoalan:</b> ' + d.perihal + '</p>' +
        '<p><b>II. Fakta dan Data:</b> ' + d.fakta + '</p>' +
        '<p><b>III. Saran Tindak Lanjut:</b> ' + d.saran + '</p>';
    }),

    buatTpl('opd_riset', 'Pemda/OPD', 'Surat Izin Penelitian / Magang / KKN', '421', 'Rekomendasi izin riset, magang, atau KKN di wilayah kerja', [
      f('tujuan', 'Nama Mahasiswa / Peneliti', 'text', 'Nadia Kusuma (NIM. 202301045)', ''),
      f('asalKampus', 'Asal Universitas / Lembaga', 'text', 'Universitas Negeri Nusantara', ''),
      f('perihal', 'Judul / Topik Kegiatan', 'text', 'Izin Praktik Kerja Lapangan & Riset Administrasi Publik', ''),
      f('periode', 'Periode Pelaksanaan', 'text', '01 Januari s.d. 28 Februari 2027', '')
    ], function (d) {
      return '<p>Menindaklanjuti surat permohonan dari <b>' + d.asalKampus + '</b>, dengan ini diberikan izin kepada <b>' + d.tujuan + '</b> untuk melaksanakan penelitian/magang dengan topik: <b>' + d.perihal + '</b> selama periode ' + d.periode + '.</p>' +
        '<p>Peneliti wajib mematuhi ketentuan kerahasiaan data dan menyerahkan satu salinan laporan akhir setelah kegiatan selesai.</p>';
    }),

    buatTpl('opd_laporan_kegiatan', 'Pemda/OPD', 'Laporan Hasil Kegiatan / Perjalanan Dinas', '090', 'Pelaporan resmi hasil kegiatan atau dinas luar pegawai OPD', [
      f('tujuan', 'Dilaporkan Kepada Yth.', 'text', 'Kepala Instansi / Pejabat Pembuat Komitmen', ''),
      f('perihal', 'Nama Kegiatan / Dinas', 'text', 'Laporan Hasil Kunjungan Kerja & Monitoring Lapangan', ''),
      f('ringkasanHasil', 'Ringkasan Hasil Pelaksanaan', 'textarea', '1. Seluruh target verifikasi lapangan tercapai 100%\n2. Rekomendasi teknis telah diserahkan kepada tim pelaksana daerah.')
    ], function (d) {
      return '<p>Dengan hormat, bersama ini kami sampaikan laporan hasil pelaksanaan <b>' + d.perihal + '</b>:</p>' +
        '<p style="margin-left:16px;">' + String(d.ringkasanHasil).replace(/\n/g, '<br>') + '</p>' +
        '<p>Demikian laporan ini disusun sebagai bahan evaluasi dan pertanggungjawaban administrasi.</p>';
    }),

    /* === 4. PEMERINTAHAN DESA (6) === */
    buatTpl('desa_domisili', 'Desa', 'Surat Keterangan Domisili (Warga & Usaha)', '140', 'Menerangkan tempat tinggal warga atau lokasi operasional usaha di desa', [
      f('tujuan', 'Nama Lengkap Warga / Usaha', 'text', 'Slamet Riyadi', ''),
      f('nik', 'NIK / No. KK', 'text', '3301021504850003', ''),
      f('alamatDomisili', 'Alamat Domisili Lengkap', 'text', 'Dusun Krajan RT 02 / RW 01, Desa Sukamaju', ''),
      f('perihal', 'Perihal / Keperluan', 'text', 'Surat Keterangan Domisili untuk Administrasi Perbankan', '')
    ], function (d) {
      return '<p>Yang bertanda tangan di bawah ini menerangkan dengan sebenarnya bahwa:</p>' +
        '<table style="margin:8px 0 12px 16px;border-collapse:collapse;">' +
        '<tr><td style="width:140px;padding:2px 0;">Nama</td><td>: <b>' + d.tujuan + '</b></td></tr>' +
        '<tr><td style="padding:2px 0;">NIK</td><td>: ' + d.nik + '</td></tr>' +
        '<tr><td style="padding:2px 0;">Alamat</td><td>: ' + d.alamatDomisili + '</td></tr>' +
        '</table>' +
        '<p>Adalah benar berdomisili dan bertempat tinggal tetap pada alamat tersebut di atas. Surat keterangan ini dibuat untuk keperluan: <b>' + d.perihal + '</b>.</p>';
    }),

    buatTpl('desa_sku', 'Desa', 'Surat Keterangan Usaha (SKU)', '140', 'Menerangkan kepemilikan usaha mikro/dagang warga desa', [
      f('tujuan', 'Nama Pemilik Usaha', 'text', 'Ibu Sri Wahyuni', ''),
      f('nik', 'NIK', 'text', '3301025208880001', ''),
      f('jenisUsaha', 'Nama & Jenis Usaha', 'text', 'Warung Sembako & Kuliner Berkah', ''),
      f('lokasiUsaha', 'Lokasi Usaha', 'text', 'Jl. Pasar Desa No. 08 RT 03/02', ''),
      f('perihal', 'Keperluan SKU', 'text', 'Surat Keterangan Usaha (Pengajuan Kredit Usaha Rakyat)', '')
    ], function (d) {
      return '<p>Yang bertanda tangan di bawah ini menerangkan bahwa warga kami bernama <b>' + d.tujuan + '</b> (NIK: ' + d.nik + ') benar memiliki dan menjalankan usaha <b>' + d.jenisUsaha + '</b> yang berlokasi di ' + d.lokasiUsaha + '.</p>' +
        '<p>Surat keterangan usaha ini dibuat untuk keperluan: ' + d.perihal + '.</p>';
    }),

    buatTpl('desa_sktm', 'Desa', 'Surat Keterangan Tidak Mampu (SKTM)', '140', 'Pengantar bantuan sosial, pendidikan/beasiswa, atau layanan kesehatan', [
      f('tujuan', 'Nama Lengkap Warga', 'text', 'Suryono', ''),
      f('nik', 'NIK', 'text', '3301021001790005', ''),
      f('alamatWarga', 'Alamat', 'text', 'RT 04 / RW 02, Desa Harapan', ''),
      f('perihal', 'Keperluan SKTM', 'text', 'Surat Keterangan Tidak Mampu (Pengajuan Beasiswa Pendidikan)', '')
    ], function (d) {
      return '<p>Yang bertanda tangan di bawah ini menerangkan bahwa <b>' + d.tujuan + '</b> (NIK: ' + d.nik + '), beralamat di ' + d.alamatWarga + ', benar merupakan warga yang tergolong keluarga kurang mampu secara ekonomi.</p>' +
        '<p>Surat keterangan ini diterbitkan untuk keperluan: <b>' + d.perihal + '</b>.</p>';
    }),

    buatTpl('desa_ktp_skck', 'Desa', 'Surat Pengantar KTP / KK / SKCK', '140', 'Pengantar resmi ke Kecamatan/Polsek untuk pembuatan KTP, KK, atau SKCK', [
      f('tujuan', 'Nama Pemohon', 'text', 'Bagas Prakoso', ''),
      f('nik', 'NIK', 'text', '3301022209010004', ''),
      f('jenisPengantar', 'Jenis Pengurusan', 'text', 'Pembuatan Surat Keterangan Catatan Kepolisian (SKCK)', ''),
      f('perihal', 'Perihal', 'text', 'Surat Pengantar Pembuatan SKCK / KTP / KK', '')
    ], function (d) {
      return '<p>Bersama ini kami berikan surat pengantar kepada warga kami: <b>' + d.tujuan + '</b> (NIK: ' + d.nik + ') guna pengurusan: <b>' + d.jenisPengantar + '</b> pada instansi berwenang.</p>' +
        '<p>Sepanjang pengetahuan kami, yang bersangkutan berkelakuan baik di lingkungan masyarakat.</p>';
    }),

    buatTpl('desa_kelahiran', 'Desa', 'Surat Keterangan Kelahiran', '140', 'Menerangkan peristiwa kelahiran warga untuk akta catatan sipil', [
      f('tujuan', 'Nama Anak', 'text', 'Aisyah Putri Rahmawati', ''),
      f('ttlAnak', 'Tempat, Tanggal & Jam Lahir', 'text', 'Puskesmas Desa, 12 Desember 2026 pukul 07.30 WIB', ''),
      f('namaOrtu', 'Nama Ayah & Ibu', 'text', 'Rahmat Hidayat & Nurul Aini', ''),
      f('perihal', 'Perihal', 'text', 'Surat Keterangan Kelahiran untuk Pembuatan Akta Lahir', '')
    ], function (d) {
      return '<p>Menerangkan bahwa pada ' + d.ttlAnak + ' telah lahir seorang anak bernama <b>' + d.tujuan + '</b>, anak dari pasangan suami istri <b>' + d.namaOrtu + '</b>.</p>' +
        '<p>Surat keterangan ini dibuat sebagai dasar pengurusan akta kelahiran di Dinas Kependudukan dan Pencatatan Sipil.</p>';
    }),

    buatTpl('desa_keramaian', 'Desa', 'Surat Izin Keramaian / Kegiatan Masyarakat', '140', 'Rekomendasi izin acara hajatan, pentas, atau turnamen warga', [
      f('tujuan', 'Nama Penanggung Jawab Acara', 'text', 'Ketua Karang Taruna Desa', ''),
      f('perihal', 'Nama Acara / Kegiatan', 'text', 'Izin Kegiatan Peringatan Hari Jadi & Bazar Rakyat', ''),
      f('waktuLokasi', 'Waktu & Lokasi Acara', 'text', 'Minggu, 27 Desember 2026 di Lapangan Desa', '')
    ], function (d) {
      return '<p>Menerangkan bahwa Pemerintah Desa tidak keberatan dan memberikan rekomendasi izin kegiatan kepada <b>' + d.tujuan + '</b> untuk menyelenggarakan <b>' + d.perihal + '</b> pada ' + d.waktuLokasi + '.</p>' +
        '<p>Penyelenggara wajib menjaga ketertiban umum, keamanan lingkungan, dan kebersihan lokasi.</p>';
    }),

    /* === 5. KOPERASI & BADAN USAHA (5) === */
    buatTpl('kop_rat', 'Koperasi', 'Surat Undangan Rapat Anggota Tahunan (RAT)', '518', 'Mengundang seluruh anggota menghadiri RAT tutup buku koperasi', [
      f('tujuan', 'Kepada Seluruh Anggota Koperasi', 'text', 'Seluruh Anggota Aktif Koperasi', ''),
      f('perihal', 'Perihal', 'text', 'Undangan Rapat Anggota Tahunan (RAT) Tahun Buku 2026', ''),
      f('waktuTempat', 'Hari, Tanggal, Jam & Tempat', 'text', 'Sabtu, 16 Januari 2027 pukul 09.00 WIB di Gedung Serbaguna', '')
    ], function (d) {
      return '<p>Dengan hormat,</p>' +
        '<p>Pengurus mengundang Bapak/Ibu <b>' + d.tujuan + '</b> untuk menghadiri <b>' + d.perihal + '</b> yang akan diselenggarakan pada: ' + d.waktuTempat + '.</p>' +
        '<p>Agenda utama meliputi laporan pertanggungjawaban pengurus & pengawas, pengesahan rencana kerja, serta penetapan pembagian SHU.</p>';
    }),

    buatTpl('kop_anggota', 'Koperasi', 'Surat Keterangan Anggota Aktif Koperasi', '518', 'Menerangkan keanggotaan aktif dan kedudukan simpanan anggota', [
      f('tujuan', 'Nama Anggota', 'text', 'H. Ridwan Kamiluddin', ''),
      f('noAnggota', 'Nomor Induk Anggota', 'text', 'KOP-2021-0148', ''),
      f('perihal', 'Perihal', 'text', 'Surat Keterangan Keanggotaan Aktif Koperasi', '')
    ], function (d) {
      return '<p>Pengurus Koperasi menerangkan bahwa <b>' + d.tujuan + '</b> dengan Nomor Anggota <b>' + d.noAnggota + '</b> tercatat sebagai Anggota Aktif dan telah memenuhi kewajiban simpanan pokok serta simpanan wajib sesuai Anggaran Dasar.</p>';
    }),

    buatTpl('kop_pinjaman', 'Koperasi', 'Surat Persetujuan Pencairan Pinjaman', '518', 'Persetujuan resmi pencairan pinjaman/pembiayaan anggota koperasi', [
      f('tujuan', 'Nama Pemohon Anggota', 'text', 'Dewi Lestari (NIA. KOP-2022-0089)', ''),
      f('nominal', 'Plafon & Tenor Disetujui', 'text', 'Rp 15.000.000 dengan tenor 18 bulan', ''),
      f('perihal', 'Perihal', 'text', 'Persetujuan Pencairan Pinjaman Anggota', '')
    ], function (d) {
      return '<p>Berdasarkan hasil verifikasi tim kredit koperasi, permohonan pembiayaan atas nama <b>' + d.tujuan + '</b> dinyatakan <b>DISETUJUI</b> sebesar <b>' + d.nominal + '</b>.</p>' +
        '<p>Pemohon dipersilakan hadir ke kantor koperasi dengan membawa identitas asli untuk penandatanganan akad perjanjian pinjaman.</p>';
    }),

    buatTpl('kop_lunas', 'Koperasi', 'Surat Keterangan Bebas Pinjaman / Lunas', '518', 'Menerangkan seluruh kewajiban angsuran anggota telah lunas', [
      f('tujuan', 'Nama Anggota', 'text', 'Sulaiman Ahmad (NIA. KOP-2020-0031)', ''),
      f('perihal', 'Perihal', 'text', 'Surat Keterangan Lunas & Bebas Pinjaman', '')
    ], function (d) {
      return '<p>Pengurus menerangkan bahwa anggota atas nama <b>' + d.tujuan + '</b> telah melunasi seluruh kewajiban pokok maupun jasa pinjaman hingga tanggal diterbitkannya surat ini dan dinyatakan bebas tunggakan.</p>';
    }),

    buatTpl('kop_shu', 'Koperasi', 'Surat Pemberitahuan Pembagian SHU', '518', 'Informasi nominal Sisa Hasil Usaha tahun buku kepada anggota', [
      f('tujuan', 'Kepada Anggota', 'text', 'Seluruh Anggota Koperasi', ''),
      f('tahunBuku', 'Tahun Buku & Jadwal Pencairan', 'text', 'Tahun Buku 2026, pencairan mulai 25 Januari 2027', ''),
      f('perihal', 'Perihal', 'text', 'Pemberitahuan Pembagian Sisa Hasil Usaha (SHU)', '')
    ], function (d) {
      return '<p>Berdasarkan keputusan Rapat Anggota Tahunan (RAT), bersama ini diberitahukan bahwa pembagian Sisa Hasil Usaha (SHU) untuk <b>' + d.tahunBuku + '</b> akan didistribusikan melalui rekening anggota atau kas koperasi.</p>';
    }),

    /* === 6. SEKOLAH / PENDIDIKAN (7, Kategori Tambahan) === */
    buatTpl('sek_siswa_aktif', 'Sekolah', 'Surat Keterangan Siswa Aktif', '421', 'Menerangkan siswa tercatat aktif belajar untuk beasiswa/lomba/KJP', [
      f('tujuan', 'Nama Siswa', 'text', 'Muhammad Rizky Pratama', ''),
      f('nisn', 'NIS / NISN & Kelas', 'text', 'NISN 0091234567 / Kelas XI IPA 2', ''),
      f('perihal', 'Keperluan Surat', 'text', 'Surat Keterangan Siswa Aktif untuk Pengajuan Beasiswa', '')
    ], function (d) {
      return '<p>Kepala Sekolah menerangkan dengan sebenarnya bahwa peserta didik:</p>' +
        '<table style="margin:8px 0 12px 16px;border-collapse:collapse;">' +
        '<tr><td style="width:140px;padding:2px 0;">Nama Lengkap</td><td>: <b>' + d.tujuan + '</b></td></tr>' +
        '<tr><td style="padding:2px 0;">NISN / Kelas</td><td>: ' + d.nisn + '</td></tr>' +
        '</table>' +
        '<p>Adalah benar siswa aktif yang terdaftar pada tahun ajaran berjalan dan berkelakuan baik. Surat ini diberikan untuk keperluan: <b>' + d.perihal + '</b>.</p>';
    }),

    buatTpl('sek_wali_murid', 'Sekolah', 'Surat Undangan Rapat Wali Murid / Komite', '421', 'Mengundang orang tua siswa atau komite sekolah menghadiri rapat', [
      f('tujuan', 'Kepada Yth. Bapak/Ibu Orang Tua/Wali Siswa', 'text', 'Orang Tua / Wali Murid Kelas X, XI & XII', ''),
      f('perihal', 'Perihal', 'text', 'Undangan Rapat Komite & Pembagian Laporan Hasil Belajar', ''),
      f('jadwal', 'Hari, Tanggal, Jam & Ruang', 'text', 'Sabtu, 20 Desember 2026 pukul 08.30 WIB di Aula Sekolah', '')
    ], function (d) {
      return '<p>Dengan hormat,</p>' +
        '<p>Sehubungan dengan agenda evaluasi pembelajaran semester ganjil, kami mengundang Bapak/Ibu <b>' + d.tujuan + '</b> untuk hadir pada: <b>' + d.jadwal + '</b>.</p>' +
        '<p>Kehadiran Bapak/Ibu sangat kami harapkan demi kemajuan prestasi dan pembinaan karakter putra-putri kita.</p>';
    }),

    buatTpl('sek_panggilan_ortu', 'Sekolah', 'Surat Panggilan Orang Tua / Wali Siswa', '421', 'Mengundang orang tua untuk konsultasi akademik/kedisiplinan siswa', [
      f('tujuan', 'Yth. Orang Tua/Wali dari Siswa', 'text', 'Orang Tua/Wali dari Ananda Dimas Prasetyo (Kelas X-3)', ''),
      f('perihal', 'Perihal', 'text', 'Panggilan Konsultasi Pembinaan Akademik & Kehadiran Siswa', ''),
      f('jadwalHadir', 'Waktu & Menghadap Kepada', 'text', 'Senin, 22 Desember 2026 pukul 09.00 WIB menghadap Guru BK', '')
    ], function (d) {
      return '<p>Dengan hormat,</p>' +
        '<p>Melalui surat ini kami mengharap kehadiran Bapak/Ibu selaku ' + d.tujuan + ' untuk berkonsultasi mengenai perkembangan belajar dan kedisiplinan siswa pada: <b>' + d.jadwalHadir + '</b>.</p>' +
        '<p>Atas perhatian dan kerja sama Bapak/Ibu, kami ucapkan terima kasih.</p>';
    }),

    buatTpl('sek_izin_kegiatan', 'Sekolah', 'Surat Izin Kegiatan / Ekstrakurikuler / Studi Tour', '421', 'Pemberitahuan & persetujuan orang tua untuk kegiatan luar sekolah', [
      f('tujuan', 'Yth. Orang Tua/Wali Peserta Didik', 'text', 'Orang Tua/Wali Anggota Ekstrakurikuler & Siswa', ''),
      f('perihal', 'Nama Kegiatan', 'text', 'Pemberitahuan & Izin Kegiatan Edukasi / Studi Lapangan', ''),
      f('detailAcara', 'Tanggal, Lokasi & Pendamping', 'text', '23 Desember 2026 di Museum Sains & Teknologi (Didampingi 4 Guru Pembina)', '')
    ], function (d) {
      return '<p>Dengan hormat,</p>' +
        '<p>Sekolah akan menyelenggarakan kegiatan pembelajaran luar kelas bertajuk <b>' + d.perihal + '</b> pada ' + d.detailAcara + '.</p>' +
        '<p>Mohon izin dan dukungan Bapak/Ibu agar putra/putrinya dapat mengikuti kegiatan tersebut dengan tertib sesuai tata tertib sekolah.</p>';
    }),

    buatTpl('sek_mutasi', 'Sekolah', 'Surat Keterangan Pindah / Mutasi Sekolah', '421', 'Surat resmi kepindahan siswa ke sekolah tujuan', [
      f('tujuan', 'Nama Siswa', 'text', 'Zahra Aulia (NISN. 0108877665)', ''),
      f('sekolahTujuan', 'Sekolah Tujuan', 'text', 'SMA Negeri 2 Kota Harapan', ''),
      f('perihal', 'Perihal', 'text', 'Surat Keterangan Pindah Sekolah (Mutasi Siswa)', '')
    ], function (d) {
      return '<p>Berdasarkan permohonan orang tua/wali murid, Kepala Sekolah menerangkan bahwa siswa bernama <b>' + d.tujuan + '</b> mengajukan pindah sekolah ke <b>' + d.sekolahTujuan + '</b>.</p>' +
        '<p>Berkas rapor dan Dapodik siswa telah disiapkan untuk proses mutasi lebih lanjut.</p>';
    }),

    buatTpl('sek_kelakuan_baik', 'Sekolah', 'Surat Keterangan Kelakuan Baik Siswa', '421', 'Menerangkan siswa tidak pernah melanggar tata tertib berat di sekolah', [
      f('tujuan', 'Nama Siswa', 'text', 'Kevin Pratama (Kelas XII IPS 1)', ''),
      f('perihal', 'Perihal', 'text', 'Surat Keterangan Berkelakuan Baik (Syarat Pendaftaran PTN/Lomba)', '')
    ], function (d) {
      return '<p>Kepala Sekolah menerangkan bahwa peserta didik <b>' + d.tujuan + '</b> selama menempuh pendidikan di sekolah kami berkelakuan baik, tidak pernah terlibat pelanggaran tata tertib berat, dan aktif mengikuti kegiatan sekolah.</p>';
    }),

    buatTpl('sek_spp', 'Sekolah', 'Surat Pemberitahuan Ujian / Administrasi SPP', '421', 'Informasi jadwal ujian sekolah atau pengingat administrasi komite', [
      f('tujuan', 'Kepada Yth. Orang Tua/Wali Siswa', 'text', 'Seluruh Orang Tua/Wali Murid', ''),
      f('perihal', 'Perihal', 'text', 'Pemberitahuan Jadwal Penilaian Akhir Semester & Administrasi Sekolah', ''),
      f('keterangan', 'Jadwal & Catatan', 'textarea', 'Penilaian Akhir Semester dilaksanakan tanggal 14 s.d. 20 Desember 2026. Mohon memastikan kelengkapan kartu peserta ujian dan administrasi bulanan melalui bendahara sekolah.')
    ], function (d) {
      return '<p>Dengan hormat,</p>' +
        '<p>' + String(d.keterangan).replace(/\n/g, '<br><br>') + '</p>' +
        '<p>Demikian pemberitahuan ini kami sampaikan untuk menjadi perhatian bersama.</p>';
    })
  ];

  win.TegamiTemplates = {
    KATEGORI: KATEGORI,
    LIST: TEMPLATES
  };
})(window);
