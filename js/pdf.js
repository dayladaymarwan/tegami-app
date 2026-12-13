/* pdf.js - Mesin Ekspor PDF A4 (210x297mm) Vektor & File .PDF Langsung Tanpa Cacat + Ekspor CSV Agenda */

(function (win) {
  function loadScriptOnce(src) {
    return new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[src="' + src + '"]');
      if (existing && existing.dataset.loaded === '1') { resolve(); return; }
      var s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = function () { s.dataset.loaded = '1'; resolve(); };
      s.onerror = function () { reject(new Error('Gagal memuat modul PDF. Gunakan Cetak PDF Vektor.')); };
      document.head.appendChild(s);
    });
  }

  function ensurePdfLibs() {
    if (win.html2canvas && win.jspdf) return Promise.resolve();
    return loadScriptOnce('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js')
      .then(function () {
        return loadScriptOnce('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js');
      });
  }

  function tungguGambar(container) {
    var imgs = Array.prototype.slice.call(container.querySelectorAll('img'));
    return Promise.all(imgs.map(function (img) {
      if (img.complete) return Promise.resolve();
      return new Promise(function (res) {
        img.onload = res;
        img.onerror = res;
      });
    }));
  }

  /* Mode 1: Cetak / Save as PDF Vektor Asli via CSS @page A4 */
  function cetakPdfVektor(htmlA4, judulDokumen) {
    var printRoot = document.getElementById('printRoot');
    if (!printRoot) return;
    var judulLama = document.title;
    if (judulDokumen) document.title = judulDokumen;
    printRoot.innerHTML = htmlA4;
    tungguGambar(printRoot).then(function () {
      setTimeout(function () {
        win.print();
        setTimeout(function () {
          document.title = judulLama;
        }, 500);
      }, 120);
    });
  }

  /* Mode 2: Unduh File .PDF Langsung ke HP/Laptop (A4 210x297mm proporsi 794px @ 96dpi) */
  function unduhPdfLangsung(htmlA4, namaFile, onStatus) {
    var safeName = String(namaFile || 'Dokumen_TEGAMI').replace(/[\/\\:*?"<>|]/g, '-') + '.pdf';
    if (onStatus) onStatus('Menyiapkan mesin PDF A4...');

    return ensurePdfLibs().then(function () {
      if (onStatus) onStatus('Merender halaman A4 presisi...');
      var host = document.createElement('div');
      host.style.cssText = 'position:fixed;left:-99999px;top:0;width:794px;background:#FFFFFF;z-index:-1;';
      host.innerHTML = htmlA4;
      var sheet = host.querySelector('.a4-sheet') || host;
      sheet.style.zoom = '1';
      sheet.style.width = '794px';
      sheet.style.minHeight = '1123px';
      sheet.style.padding = '68px 76px';
      sheet.style.boxShadow = 'none';
      sheet.style.border = 'none';
      document.body.appendChild(host);

      return tungguGambar(host).then(function () {
        return win.html2canvas(sheet, {
          scale: 2,
          useCORS: true,
          allowTaint: false,
          backgroundColor: '#FFFFFF',
          logging: false,
          windowWidth: 794
        });
      }).then(function (canvas) {
        document.body.removeChild(host);
        var jsPDF = win.jspdf.jsPDF;
        var pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
        var imgW = 210;
        var pageH = 297;
        var imgH = (canvas.height * imgW) / canvas.width;
        var imgData = canvas.toDataURL('image/jpeg', 0.96);

        var sisaH = imgH;
        var pos = 0;
        pdf.addImage(imgData, 'JPEG', 0, pos, imgW, imgH, undefined, 'FAST');
        sisaH -= pageH;

        while (sisaH > 2) {
          pos = sisaH - imgH;
          pdf.addPage();
          pdf.addImage(imgData, 'JPEG', 0, pos, imgW, imgH, undefined, 'FAST');
          sisaH -= pageH;
        }

        pdf.save(safeName);
        return pdf.output('datauristring');
      }, function (err) {
        if (host.parentNode) document.body.removeChild(host);
        throw err;
      });
    }).catch(function () {
      /* Fallback otomatis ke dialog PDF Vektor bila sedang offline */
      cetakPdfVektor(htmlA4, safeName.replace(/\.pdf$/i, ''));
      return '';
    });
  }

  /* Ekspor Rekap Buku Agenda ke CSV (Excel-ready UTF-8 BOM) */
  function eksporCsv(rows, headers, namaFile) {
    var esc = function (v) {
      var s = String(v == null ? '' : v).replace(/"/g, '""');
      return '"' + s + '"';
    };
    var lines = [headers.map(esc).join(',')];
    rows.forEach(function (r) {
      lines.push(headers.map(function (h) { return esc(r[h]); }).join(','));
    });
    var blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = (namaFile || 'Rekap_Agenda_TEGAMI') + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  win.TegamiPdf = {
    cetakPdfVektor: cetakPdfVektor,
    unduhPdfLangsung: unduhPdfLangsung,
    eksporCsv: eksporCsv
  };
})(window);
