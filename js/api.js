/* api.js - Mesin Performa GAS-Scale-Turbo2 (SWR 30 dtk, Dedupe, Epoch, Batcher <=10, _sesudah, Prefetch, & F5 0ms) */

(function (win) {
  function debounce(fn, ms) {
    var t;
    return function () {
      var a = arguments, s = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(s, a); }, ms);
    };
  }

  function hashData(d) {
    var s = JSON.stringify(d || '');
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return h;
  }

  function jeda(ms) {
    return new Promise(function (ok) { setTimeout(ok, ms); });
  }

  function ApiError(code, message, fields) {
    this.code = code || 'SERVER';
    this.message = message || 'Terjadi kesalahan pada server.';
    this.fields = fields || null;
  }
  ApiError.prototype = Object.create(Error.prototype);

  var BACA = {};
  function aksiBaca(daftar) {
    daftar.split(/\s+/).forEach(function (a) { if (a) BACA[a] = 1; });
  }
  aksiBaca('landing.get doc.verifikasi auth.boot dash.data instansi.list instansi.aset agenda.list template.list notulensi.list security.status de.list');

  var Muat = {
    hitung: 0,
    timer: null,
    mulai: function () {
      this.hitung++;
      if (this.timer) return;
      this.timer = setTimeout(function () {
        var el = document.getElementById('topProgress');
        if (el && Muat.hitung > 0) el.classList.add('active');
      }, 90);
    },
    selesai: function () {
      this.hitung = Math.max(0, this.hitung - 1);
      if (this.hitung === 0) {
        clearTimeout(this.timer);
        this.timer = null;
        var el = document.getElementById('topProgress');
        if (el) el.classList.remove('active');
      }
    }
  };

  function getGasUrl() {
    var cfg = win.APP_CONFIG || {};
    return String(cfg.GAS_URL || '');
  }

  function isDemoMode() {
    var u = getGasUrl();
    if (!u || u.indexOf('GANTI_DENGAN_URL_GAS_ANDA') !== -1 || u.indexOf('XXXX') !== -1) return true;
    return sessionStorage.getItem('tegami_force_demo') === '1';
  }

  var API = {
    token: '',
    putus: false,
    lastMs: 0,
    versiServer: '',
    isDemo: isDemoMode,
    panggil: function (action, payload, o) {
      o = o || {};
      var self = this;
      var req = { action: action, token: this.token, payload: Object.assign({}, payload || {}) };
      if (o.sesudah) req.payload._sesudah = o.sesudah;
      if (!o.diam) Muat.mulai();

      var kirimPromise = isDemoMode() && win.TegamiDemo
        ? win.TegamiDemo.handle(req)
        : this._kirim(req, o, 0);

      return kirimPromise.then(function (res) {
        if (!o.diam) Muat.selesai();
        if (res.tokenBaru) {
          self.token = res.tokenBaru;
          if (win.Sesi) win.Sesi.simpanToken(res.tokenBaru);
        }
        if (res.ms != null) self.lastMs = res.ms;
        if (res.v) self.versiServer = res.v;
        if (!res.ok) {
          var er = res.error || {};
          if (er.code === 'AUTH_REQUIRED' && action !== 'auth.login' && win.Sesi) {
            win.Sesi.berakhir(er.message);
          }
          throw new ApiError(er.code, er.message, er.fields);
        }
        if (!BACA[action] && action !== 'batch') {
          Data.setelahTulis(o.sesudah, res.sesudah);
        }
        return o.lengkap ? res : res.data;
      }, function (err) {
        if (!o.diam) Muat.selesai();
        throw err instanceof ApiError ? err : new ApiError('JARINGAN', (err && err.message) || 'Koneksi ke server gagal.');
      });
    },
    _kirim: function (req, o, coba) {
      var self = this;
      var ctrl = win.AbortController ? new AbortController() : null;
      var batas = setTimeout(function () { if (ctrl) ctrl.abort(); }, o.batasMs || 45000);
      var bolehUlang = BACA[req.action] || req.action === 'batch';

      return fetch(getGasUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, /* Wajib text/plain agar bebas preflight CORS */
        body: JSON.stringify(req),
        redirect: 'follow',
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (r) {
        clearTimeout(batas);
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      }).then(function (t) {
        try {
          return JSON.parse(t);
        } catch (e) {
          throw new Error('Respons server bukan JSON valid. Periksa URL /exec dan akses "Siapa saja".');
        }
      }).then(function (res) {
        self.putus = false;
        if (!res.ok && res.error && res.error.code === 'SERVER_BUSY' && coba < 2) {
          return jeda(700 * (coba + 1)).then(function () { return self._kirim(req, o, coba + 1); });
        }
        return res;
      }, function (err) {
        clearTimeout(batas);
        if (bolehUlang && coba < 2) {
          return jeda(600 * (coba + 1)).then(function () { return self._kirim(req, o, coba + 1); });
        }
        self.putus = true;
        throw new ApiError(
          'JARINGAN',
          err && err.name === 'AbortError' ? 'Server tidak merespons (batas waktu). Silakan coba lagi.' : 'Tidak dapat terhubung ke server GAS.'
        );
      });
    },
    hangatkan: function (lingkup) {
      if (isDemoMode()) return;
      try {
        var k = 'warm_' + lingkup;
        var t = Number(sessionStorage.getItem(k) || 0);
        if (Date.now() - t < 240000) return;
        sessionStorage.setItem(k, String(Date.now()));
        fetch(getGasUrl() + '?w=' + encodeURIComponent(lingkup), { mode: 'no-cors' }).catch(function () {});
      } catch (e) {}
    }
  };

  var Data = {
    c: {},
    inflight: {},
    epoch: 0,
    dipakai: {},
    antre: null,
    SEGAR: 30000,
    kunci: function (a, p) { return a + '|' + JSON.stringify(p || {}); },
    ambil: function (a, p, o) {
      o = o || {};
      var k = this.kunci(a, p);
      var e = this.c[k];
      var segar = o.ttl == null ? this.SEGAR : o.ttl;
      this.dipakai[k] = 1;
      if (e && !o.paksa && !e.tulis) {
        if (e.basi || (Date.now() - e.t > segar)) {
          this._jaringan(a, p, k, true);
        }
        return Promise.resolve(e.d);
      }
      return this._jaringan(a, p, k, false);
    },
    _jaringan: function (a, p, k, latar) {
      var self = this;
      var ep = this.epoch;
      if (this.inflight[k]) return this.inflight[k];
      var pr = this._antre(a, p, latar).then(function (d) {
        delete self.inflight[k];
        if (ep !== self.epoch && latar) return d;
        var lama = self.c[k];
        var h = hashData(d);
        self.c[k] = { d: d, t: Date.now(), h: h };
        self.simpanSesi();
        if (latar && lama && lama.h !== h && self.dipakai[k] && win.Router && win.Router.segarkanDiam) {
          win.Router.segarkanDiam();
        }
        return d;
      }, function (er) {
        delete self.inflight[k];
        if (latar) return null;
        throw er;
      });
      this.inflight[k] = pr;
      return pr;
    },
    _antre: function (a, p, diam) {
      var self = this;
      return new Promise(function (ok, gagal) {
        if (!self.antre) {
          self.antre = [];
          setTimeout(function () { self._kirimAntre(); }, 0);
        }
        self.antre.push({ a: a, p: p, ok: ok, gagal: gagal, diam: diam });
      });
    },
    _kirimAntre: function () {
      var q = this.antre;
      this.antre = null;
      while (q && q.length) {
        var paket = q.splice(0, 10);
        if (paket.length === 1) {
          var j = paket[0];
          API.panggil(j.a, j.p, { diam: j.diam }).then(j.ok, j.gagal);
          continue;
        }
        (function (pk) {
          API.panggil('batch', {
            calls: pk.map(function (x) { return { action: x.a, payload: x.p }; })
          }, { diam: pk.every(function (x) { return x.diam; }) }).then(function (hasil) {
            pk.forEach(function (x, i) {
              var r = (hasil && hasil[i]) || {};
              if (r.tokenBaru) {
                API.token = r.tokenBaru;
                if (win.Sesi) win.Sesi.simpanToken(r.tokenBaru);
              }
              if (r.ok) x.ok(r.data);
              else {
                if (r.error && r.error.code === 'AUTH_REQUIRED' && win.Sesi) win.Sesi.berakhir(r.error.message);
                x.gagal(new ApiError((r.error || {}).code, (r.error || {}).message));
              }
            });
          }, function (er) {
            pk.forEach(function (x) { x.gagal(er); });
          });
        })(paket);
      }
    },
    setelahTulis: function (minta, hasil) {
      this.epoch++;
      var c = this.c;
      var self = this;
      Object.keys(c).forEach(function (k) { c[k].basi = true; c[k].tulis = true; });
      (hasil || []).forEach(function (r, i) {
        var q = minta && minta[i];
        if (r && r.ok && q) {
          self.c[self.kunci(q[0], q[1])] = { d: r.data, t: Date.now(), h: hashData(r.data) };
        }
      });
    },
    hapusSemua: function () {
      this.c = {};
      this.inflight = {};
      this.epoch++;
      if (win.Sesi && win.Sesi.uid) {
        try { sessionStorage.removeItem('swr_' + win.Sesi.uid); } catch (e) {}
      }
    },
    prefetch: function (daftar, segera) {
      var self = this;
      var f = function () {
        (daftar || []).forEach(function (x) {
          var k = self.kunci(x[0], x[1]);
          if (!self.c[k] && !self.inflight[k]) self._jaringan(x[0], x[1] || {}, k, true);
        });
      };
      if (segera) f();
      else if (win.requestIdleCallback) win.requestIdleCallback(f, { timeout: 2200 });
      else setTimeout(f, 800);
    },
    simpanSesi: debounce(function () {
      if (!win.Sesi || !win.Sesi.uid) return;
      try {
        var o = {};
        Object.keys(Data.c).sort(function (a, b) { return Data.c[b].t - Data.c[a].t; }).slice(0, 30)
          .forEach(function (k) { o[k] = Data.c[k]; });
        sessionStorage.setItem('swr_' + win.Sesi.uid, JSON.stringify(o));
      } catch (e) {}
    }, 900),
    pulihkanSesi: function () {
      if (!win.Sesi || !win.Sesi.uid) return;
      try {
        var o = JSON.parse(sessionStorage.getItem('swr_' + win.Sesi.uid) || '{}');
        Object.keys(o).forEach(function (k) { o[k].basi = true; Data.c[k] = o[k]; });
      } catch (e) {}
    }
  };

  win.API = API;
  win.Data = Data;
  win.Q = function (a, p, o) { return Data.ambil(a, p, o); };
  win.T = function (a, p, o) { return API.panggil(a, p, o); };
  win.hashData = hashData;
  win.ApiError = ApiError;
})(window);
