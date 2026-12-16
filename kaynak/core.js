// ===== Koma Ölçer çekirdeği: AEU perde tablosu + YIN perde takibi + segmentleme =====
const KOMA_CENT = 1200 / 53;

// Kaba Çârgâh (yazılı Do4) = 0 koma. AEU 24 perde, 53 koma oktav.
// [koma, ad, yazılı nota, arıza (koma)]
const PERDELER = [
  [0, 'Kaba Çârgâh', 'Do', 0], [4, 'Kaba Nîm Hicaz', 'Do', 4], [5, 'Kaba Hicaz', 'Do', 5], [8, 'Kaba Dik Hicaz', 'Do', 8],
  [9, 'Yegâh', 'Re', 0], [13, 'Kaba Nîm Hisâr', 'Re', 4], [14, 'Kaba Hisâr', 'Re', 5], [17, 'Kaba Dik Hisâr', 'Re', 8],
  [18, 'Hüseynî Aşîrân', 'Mi', 0], [22, 'Acem Aşîrân', 'Fa', 0], [23, 'Dik Acem Aşîrân', 'Fa', 1], [26, 'Irak', 'Fa', 4],
  [27, 'Geveşt', 'Fa', 5], [30, 'Dik Geveşt', 'Fa', 8], [31, 'Rast', 'Sol', 0], [35, 'Nîm Zirgüle', 'Sol', 4],
  [36, 'Zirgüle', 'Sol', 5], [39, 'Dik Zirgüle', 'Sol', 8], [40, 'Dügâh', 'La', 0], [44, 'Kürdî', 'Si', -5],
  [45, 'Dik Kürdî', 'Si', -4], [48, 'Segâh', 'Si', -1], [49, 'Bûselik', 'Si', 0], [52, 'Dik Bûselik', 'Do', -1],
  [53, 'Çârgâh', 'Do', 0], [57, 'Nîm Hicaz', 'Do', 4], [58, 'Hicaz', 'Do', 5], [61, 'Dik Hicaz', 'Do', 8],
  [62, 'Nevâ', 'Re', 0], [66, 'Nîm Hisâr', 'Re', 4], [67, 'Hisâr', 'Re', 5], [70, 'Dik Hisâr', 'Re', 8],
  [71, 'Hüseynî', 'Mi', 0], [75, 'Acem', 'Fa', 0], [76, 'Dik Acem', 'Fa', 1], [79, 'Eviç', 'Fa', 4],
  [80, 'Mâhur', 'Fa', 5], [83, 'Dik Mâhur', 'Fa', 8], [84, 'Gerdâniye', 'Sol', 0], [88, 'Nîm Şehnaz', 'Sol', 4],
  [89, 'Şehnaz', 'Sol', 5], [92, 'Dik Şehnaz', 'Sol', 8], [93, 'Muhayyer', 'La', 0], [97, 'Sünbüle', 'Si', -5],
  [98, 'Dik Sünbüle', 'Si', -4], [101, 'Tîz Segâh', 'Si', -1], [102, 'Tîz Bûselik', 'Si', 0], [105, 'Tîz Dik Bûselik', 'Do', -1],
  [106, 'Tîz Çârgâh', 'Do', 0], [110, 'Tîz Nîm Hicaz', 'Do', 4], [111, 'Tîz Hicaz', 'Do', 5], [114, 'Tîz Dik Hicaz', 'Do', 8],
  [115, 'Tîz Nevâ', 'Re', 0], [119, 'Tîz Nîm Hisâr', 'Re', 4], [120, 'Tîz Hisâr', 'Re', 5], [123, 'Tîz Dik Hisâr', 'Re', 8],
  [124, 'Tîz Hüseynî', 'Mi', 0], [128, 'Tîz Acem', 'Fa', 0], [129, 'Tîz Dik Acem', 'Fa', 1], [132, 'Tîz Eviç', 'Fa', 4],
  [133, 'Tîz Mâhur', 'Fa', 5], [136, 'Tîz Dik Mâhur', 'Fa', 8], [137, 'Tîz Gerdâniye', 'Sol', 0],
];
// Rast oktavı (31..83) ile tablo dışına uzatma
function perdeAt(k) {
  for (const p of PERDELER) if (p[0] === k) return p;
  return null;
}
const ARIZA = { 1: 'koma diyez', 4: 'bakiye diyez', 5: 'küçük mücennep diyez', 8: 'büyük mücennep diyez',
  '-1': 'koma bemol', '-4': 'bakiye bemol', '-5': 'küçük mücennep bemol', '-8': 'büyük mücennep bemol' };
const ARIZA_KISA = { 1: '+1', 4: '+4', 5: '+5', 8: '+8', '-1': '−1', '-4': '−4', '-5': '−5', '-8': '−8' };

// Bütün perdeler: tablo (Kaba Çârgâh..Tîz Gerdâniye) + iki yöne oktav uzatma
function perdeAdi(k) {
  const p = perdeAt(k);
  if (p) return p[1];
  if (k < 0) { const b = perdeAdi(k + 53); return b.startsWith('Kaba ') ? b + ' (bir oktav pes)' : 'Kaba ' + b; }
  const b = perdeAdi(k - 53); return b.startsWith('Tîz ') ? b + ' (bir oktav tiz)' : 'Tîz ' + b;
}
const TUM = (() => {
  const out = [];
  for (const p of PERDELER) if (p[0] < 53) {
    for (let k = p[0] - 106; k <= 190; k += 53) out.push({ k, ad: perdeAdi(k), nota: p[2], ariza: p[3] });
  }
  return out.sort((a, b) => a.k - b.k);
})();

// Yazılı oktav numarası (Kaba Çârgâh = Do4)
function yaziliOktav(k) {
  // doğal notaların koma konumu: Do0 Re9 Mi18 Fa22 Sol31 La40 Si49
  return 4 + Math.floor(k / 53);
}

// Ahenk: yazılı Rast (Sol4) hangi frekansta duyulur
const AHENKLER = [
  { id: 'bolahenk', ad: 'Bolahenk', rast: 587.33 },
  { id: 'supurde', ad: 'Süpürde', rast: 523.25 },
  { id: 'mustahsen', ad: 'Müstahsen', rast: 493.88 },
  { id: 'kiz', ad: 'Kız', rast: 440.0 },
  { id: 'mansur', ad: 'Mansur', rast: 392.0 },
  { id: 'sah', ad: 'Şah', rast: 349.23 },
  { id: 'davut', ad: 'Davut', rast: 329.63 },
];

function hzToK(f, rastHz) { return 31 + 53 * Math.log2(f / rastHz); }
function kToHz(k, rastHz) { return rastHz * Math.pow(2, (k - 31) / 53); }

function enYakinPerde(kf) {
  let best = null, bd = Infinity;
  for (const p of TUM) { const d = Math.abs(kf - p.k); if (d < bd) { bd = d; best = p; } }
  return best;
}

const BATI = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
function batiNota(f) {
  const m = 69 + 12 * Math.log2(f / 440);
  const r = Math.round(m);
  return { ad: BATI[((r % 12) + 12) % 12] + (Math.floor(r / 12) - 1), cent: (m - r) * 100 };
}

// ----- Perde takibi -----
// 2'ye seyreltme (basit ortalama alçak geçiren)
function seyrelt(x) {
  const n = x.length >> 1, y = new Float32Array(n);
  for (let i = 0; i < n; i++) y[i] = 0.5 * (x[2 * i] + x[2 * i + 1]);
  return y;
}

// YIN: buf uzunluğu 2W. Döner {f, guven} ya da null
function yin(buf, sr, fmin = 70, fmax = 1700, esik = 0.15, onceki = null) {
  const W = buf.length >> 1;
  const tMin = Math.max(2, Math.floor(sr / fmax)), tMax = Math.min(W - 2, Math.ceil(sr / fmin));
  const d = new Float32Array(tMax + 2);
  for (let t = 1; t <= tMax + 1; t++) {
    let s = 0;
    for (let i = 0; i < W; i++) { const v = buf[i] - buf[i + t]; s += v * v; }
    d[t] = s;
  }
  const c = new Float32Array(tMax + 2); c[0] = 1;
  let run = 0;
  for (let t = 1; t <= tMax + 1; t++) { run += d[t]; c[t] = run > 0 ? d[t] * t / run : 1; }
  let tau = -1, yedek = false;
  for (let t = tMin; t <= tMax; t++) {
    if (c[t] < esik) { while (t + 1 <= tMax && c[t + 1] < c[t]) t++; tau = t; break; }
  }
  if (tau < 0) {
    yedek = true;
    let m = Infinity;
    for (let t = tMin; t <= tMax; t++) if (c[t] < m) { m = c[t]; tau = t; }
    if (m > 0.4) tau = -1;
    // Alt oktav denetimi (yalnızca eşik aşılmadığında): gürültüde YIN 2τ'daki çukuru seçebilir
    if (tau > 0) for (const bol of [4, 3, 2]) {
      const m2 = Math.round(tau / bol);
      if (m2 < tMin) continue;
      let tb = m2;
      for (let t = Math.max(tMin, m2 - 2); t <= Math.min(tMax, m2 + 2); t++) if (c[t] < c[tb]) tb = t;
      if (c[tb] < c[tau] + 0.05 && c[tb] < 0.4) { tau = tb; break; }
    }
  }
  // Süreklilik takibi: bir önceki karenin perdesine yakın bir çukur varsa ve seçilen τ ondan uzaksa
  // (oktav ya da büyük sıçrama), ya da hiç seçim yapılamadıysa, yakındaki çukuru kullan
  if (onceki) {
    const tp = sr / onceki;
    if (tp >= tMin && tp <= tMax) {
      const r = Math.max(2, Math.round(tp * 0.06));
      let tn = Math.round(tp);
      for (let t = Math.max(tMin, tn - r); t <= Math.min(tMax, tn + r); t++) if (c[t] < c[tn]) tn = t;
      const yerel = c[tn] <= c[tn - 1] && c[tn] <= c[tn + 1];
      if (yerel) {
        if (tau < 0) { if (c[tn] < 0.55) tau = tn; }
        else if (Math.abs(Math.log2(tau / tp)) > 0.2 && c[tn] < c[tau] + 0.12 && c[tn] < 0.5) tau = tn;
      }
    }
  }
  if (tau < 0) return null;
  if (tau < 1) tau = 1;
  const s0 = c[tau - 1], s1 = c[tau], s2 = c[tau + 1];
  const den = 2 * (2 * s1 - s2 - s0);
  const ince = den !== 0 ? tau + (s2 - s0) / den : tau;
  return { f: sr / ince, guven: 1 - s1 };
}

// Bütün bir kaydı analiz et: kareler (10 ms adım)
// YIN farkı (CMND) üzerinden aday perdeler: bütün yerel çukurlar (en iyi 6), ince ayarlı
function yinAdaylar(buf, sr, fmin = 70, fmax = 1700) {
  const W = buf.length >> 1;
  const tMin = Math.max(2, Math.floor(sr / fmax)), tMax = Math.min(W - 2, Math.ceil(sr / fmin));
  const d = new Float32Array(tMax + 2);
  for (let t = 1; t <= tMax + 1; t++) { let s = 0; for (let i = 0; i < W; i++) { const v = buf[i] - buf[i + t]; s += v * v; } d[t] = s; }
  const c = new Float32Array(tMax + 2); c[0] = 1;
  let run = 0;
  for (let t = 1; t <= tMax + 1; t++) { run += d[t]; c[t] = run > 0 ? d[t] * t / run : 1; }
  const ad = [];
  for (let t = tMin; t <= tMax; t++) if (c[t] < 0.75 && c[t] <= c[t - 1] && c[t] < c[t + 1]) {
    const s0 = c[t - 1], s1 = c[t], s2 = c[t + 1], den = 2 * (2 * s1 - s2 - s0);
    ad.push({ f: sr / (den !== 0 ? t + (s2 - s0) / den : t), c: s1 });
  }
  // pYIN: eşik değeri bir dağılımdan gelir; her eşikte "eşiğin altındaki ilk çukur" o eşiğin olasılığını alır.
  // Böylece aynı derinlikteki çukurlardan en kısa periyotlusu (doğru oktav) kayırılır; derin olmayanlar küçük olasılık alır.
  // adaylar: periyot sırasında "o ana kadarki en derin" çukurlar (bir eşiğin altındaki ilk çukur ancak bunlardan biri olabilir)
  // ve en derin iki çukur
  const sec = [];
  let enDus = Infinity;
  for (const a of ad) if (a.c < enDus) { sec.push(a); enDus = a.c; } // ad periyot sırasında (f azalan)
  for (const a of ad.slice().sort((p, q) => p.c - q.c).slice(0, 2)) if (!sec.includes(a)) sec.push(a);
  sec.sort((p, q) => q.f - p.f);
  for (const a of sec) a.p = 0;
  for (const [th, w] of ESIKLER) {
    const ilk = sec.find(a => a.c < th);
    if (ilk) ilk.p += w; else if (sec.length) sec.reduce((u, v) => v.c < u.c ? v : u).p += w * 0.01;
  }
  return sec;
}
const ESIKLER = (() => { // Beta(2, 11.3) — ortalama 0,15
  const o = []; let top = 0;
  for (let th = 0.01; th <= 0.6; th += 0.01) { const w = th * Math.pow(1 - th, 10.3); o.push([th, w]); top += w; }
  return o.map(([t, w]) => [t, w / top]);
})();

// Bütün bir kaydı analiz et (pYIN'e benzer): her karede birkaç aday perde tutulur, sonra bütün kayıt boyunca
// gözlem bedeli (aday ne kadar periyodik) + geçiş bedeli (perde ne kadar sıçradı) toplamı en küçük yol seçilir (Viterbi).
// Böylece oktav/beşli kaymaları ve kısa kopmalar, çevresindeki tutarlı perde izine göre çözülür.
const VITERBI = { sabit: 2, sicrama: 0.08, sessizlik: 2.5, gecis: 2 };
function analizEt(ornek, sr, rastHz, ilerleme) {
  let x = ornek, s = sr;
  while (s > 26000) { x = seyrelt(x); s /= 2; }
  const W = Math.round(s * 0.023), N = 2 * W, adim = Math.round(s * 0.01);
  let tepe = 0;
  for (let i = 0; i < x.length; i++) tepe = Math.max(tepe, Math.abs(x[i]));
  const kareler = [], adaylar = [], buf = new Float32Array(N);
  for (let b = 0; b + N <= x.length; b += adim) {
    let e = 0;
    for (let i = 0; i < N; i++) { buf[i] = x[b + i]; e += buf[i] * buf[i]; }
    const rms = Math.sqrt(e / N), t = (b + W) / s;
    const sessiz = rms < tepe * 0.015 || rms < 1e-4;
    kareler.push({ t, k: null, f: null, rms, sessiz });
    adaylar.push(sessiz ? [] : yinAdaylar(buf, s).map(a => ({ ...a, k: hzToK(a.f, rastHz) })));
    if (ilerleme && kareler.length % 200 === 0) ilerleme(b / x.length);
  }
  // Viterbi: durum 0 = sessiz, 1.. = adaylar
  const V = VITERBI, n = kareler.length;
  let onc = [{ bedel: 0, k: null }], geri = [];
  for (let i = 0; i < n; i++) {
    const ad = adaylar[i], dur = [{ k: null, gz: ad.length ? V.sessizlik : 0 }].concat(ad.map(a => ({ k: a.k, gz: -Math.log(a.p + 1e-3), a })));
    const yeni = [], g = [];
    for (const d of dur) {
      let en = Infinity, ei = 0;
      for (let j = 0; j < onc.length; j++) {
        const o = onc[j];
        let tb;
        if (d.k == null && o.k == null) tb = 0;
        else if (d.k == null || o.k == null) tb = V.gecis;
        else { const fark = Math.abs(d.k - o.k); tb = fark <= V.sabit ? 0 : (fark - V.sabit) * V.sicrama; }
        const v = o.bedel + tb;
        if (v < en) { en = v; ei = j; }
      }
      yeni.push({ bedel: en + d.gz, k: d.k, a: d.a }); g.push(ei);
    }
    geri.push(g); onc = yeni; adaylar[i] = yeni;
  }
  let j = 0; for (let q = 1; q < onc.length; q++) if (onc[q].bedel < onc[j].bedel) j = q;
  for (let i = n - 1; i >= 0; i--) {
    const d = adaylar[i][j];
    if (d.k != null) { kareler[i].k = d.k; kareler[i].f = d.a.f; kareler[i].guven = 1 - d.a.c; }
    j = geri[i][j];
  }
  return kareler;
}

function medyan(a) { const b = a.slice().sort((p, q) => p - q); const n = b.length; return n % 2 ? b[n >> 1] : 0.5 * (b[n / 2 - 1] + b[n / 2]); }

// 5'li medyan süzgeci (oktav sıçramalarını ve tekil hataları temizler)
function yumusat(kareler) {
  const k = kareler.map(f => f.k);
  return kareler.map((f, i) => {
    if (k[i] == null) return { ...f, ks: null };
    const w = [];
    for (let j = i - 2; j <= i + 2; j++) if (j >= 0 && j < k.length && k[j] != null) w.push(k[j]);
    return { ...f, ks: w.length >= 3 ? medyan(w) : k[i] };
  });
}

// Sabit perde bölgelerine ayır
function segmentle(kareler, minSure = 0.09) {
  const segs = [];
  let cur = null, bekleyen = [], bosluk = 0;
  const kapat = () => {
    if (!cur) return;
    const t0 = cur.kare[0].t, t1 = cur.kare[cur.kare.length - 1].t + 0.01;
    if (t1 - t0 >= minSure) {
      const ks = cur.kare.map(f => f.ks);
      // geçişleri at: orta %80
      const n = ks.length, a = Math.floor(n * 0.1), b = Math.max(a + 1, Math.ceil(n * 0.9));
      const ort = ks.slice(a, b);
      const km = medyan(ort);
      const p = enYakinPerde(km);
      const sirali = ort.slice().sort((x, y) => x - y);
      const iqr = sirali[Math.floor(sirali.length * 0.75)] - sirali[Math.floor(sirali.length * 0.25)];
      // eğim (koma/sn): karar kuyruğu gibi kayan sesleri tanımak için
      const ts = cur.kare.map(f => f.t), mt = ts.reduce((x, y) => x + y, 0) / n, mk = ks.reduce((x, y) => x + y, 0) / n;
      let sxy = 0, sxx = 0; for (let i = 0; i < n; i++) { sxy += (ts[i] - mt) * (ks[i] - mk); sxx += (ts[i] - mt) ** 2; }
      segs.push({ t0, t1, k: km, perde: p, sapma: km - p.k, oynaklik: iqr, egim: sxx > 0 ? sxy / sxx : 0 });
    }
    cur = null;
  };
  for (const f of kareler) {
    if (f.ks == null) { bosluk++; if (bosluk > 3) { kapat(); bekleyen = []; } continue; }
    bosluk = 0;
    if (!cur) { cur = { kare: [f] }; continue; }
    const m = medyan(cur.kare.slice(-20).map(x => x.ks));
    if (Math.abs(f.ks - m) > 1.6) {
      bekleyen.push(f);
      if (bekleyen.length >= 4) {
        const bm = medyan(bekleyen.map(x => x.ks));
        if (bekleyen.every(x => Math.abs(x.ks - bm) < 1.6)) { kapat(); cur = { kare: bekleyen }; bekleyen = []; }
        else bekleyen.shift();
      }
    } else {
      if (bekleyen.length) { cur.kare.push(...bekleyen.filter(x => Math.abs(x.ks - m) <= 3)); bekleyen = []; }
      cur.kare.push(f);
    }
  }
  kapat();
  return sonIsle(segs);
}

const SUSLEME_SURE = 0.15;
function birlestir2(o, s) {
  const w0 = o.t1 - o.t0, w1 = s.t1 - s.t0;
  o.k = (o.k * w0 + s.k * w1) / (w0 + w1); o.t1 = s.t1;
  o.oynaklik = Math.max(o.oynaklik, s.oynaklik);
  if (o.durak != null || s.durak != null) o.durak = (o.durak || 0) + (s.durak || 0);
}
function yenidenAdlandir(s) { s.perde = enYakinPerde(s.k); s.sapma = s.k - s.perde.k; return s; }

// Segment sonrası işlemler: kesintisiz parçaları birleştir, oktav sıçramalarını düzelt,
// karar kuyruğunu önceki notaya kat, kısa parçaları süsleme olarak işaretle
function sonIsle(segs) {
  // 1) kesintisiz (boşluk < 0,05 sn) ve 0,7 komadan yakın parçalar aynı notadır
  let out = [];
  for (const s of segs) {
    const o = out[out.length - 1];
    if (o && s.t0 - o.t1 < 0.025 && Math.abs(s.k - o.k) < 0.5) birlestir2(o, s);
    else out.push({ ...s });
  }
  // 2) oktav sıçraması: kısa (<0,4 sn) bir parça, çevresindeki (±5 sn) uzun notaların medyanından 45 komadan uzaksa oktav kaydır, olmazsa at
  const uzunlar = out.filter(s => s.t1 - s.t0 >= 0.25);
  // icranın genel aralığı (süreye göre %2–%98); bunun dışına düşen uzun notalar da oktav hatası olabilir (ör. cümle sonu)
  const agir = out.map(s => ({ k: s.k, w: s.t1 - s.t0 })).sort((a, b) => a.k - b.k), top = agir.reduce((u, a) => u + a.w, 0);
  const yuzde = p => { let acc = 0; for (const a of agir) { acc += a.w; if (acc >= p * top) return a.k; } return agir.length ? agir[agir.length - 1].k : 0; };
  const altS = yuzde(0.02) - 8, ustS = yuzde(0.98) + 8;
  out = out.filter(s => {
    const komsu = uzunlar.filter(u => u !== s && Math.abs(u.t0 - s.t0) < 5).map(u => u.k);
    if (komsu.length < 2) return true;
    const m = medyan(komsu);
    if (Math.abs(s.k - m) <= 45 || (s.t1 - s.t0 >= 0.4 && s.k >= altS && s.k <= ustS)) return true;
    let best = s.k;
    for (const c of [-2, -1, 1, 2]) if (Math.abs(s.k + 53 * c - m) < Math.abs(best - m)) best = s.k + 53 * c;
    if (Math.abs(best - m) > 30) return s.t1 - s.t0 >= 0.4;
    s.oktavKay = Math.round((best - s.k) / 53) * 53; s.k = best; s.oktavDuz = true; return true;
  });
  // 2b) geçiş: iki komşu nota arasında, perdesi ikisinin arasında kalan kısa (<0,15 sn) parça ayrı nota değil kaydırmadır; komşulara paylaştır
  for (let degisti = true; degisti;) {
    degisti = false;
    for (let i = 1; i < out.length - 1; i++) {
      const p = out[i - 1], q = out[i], m = out[i + 1];
      if (q.t1 - q.t0 >= SUSLEME_SURE || q.t0 - p.t1 > 0.03 || m.t0 - q.t1 > 0.03) continue;
      const kayiyor = Math.abs(q.egim || 0) > 15 || q.t1 - q.t0 < 0.1; // durak yok: gerçek kaydırma
      if (kayiyor && q.k > Math.min(p.k, m.k) + 0.3 && q.k < Math.max(p.k, m.k) - 0.3) { const o = (q.t0 + q.t1) / 2; p.t1 = o; m.t0 = o; out.splice(i, 1); i--; degisti = true; }
    }
  }
  // 2c) titreme: iki perde arasında hızlı gidip gelen (her biri ≤0,16 sn, en az 4 parça) kısa notalar tek bir süsleme olarak toplanır
  const tit = [];
  for (let i = 0; i < out.length; i++) {
    const kisa = j => j < out.length && out[j].t1 - out[j].t0 <= 0.16 && (j === i || out[j].t0 - out[j - 1].t1 <= 0.03);
    if (kisa(i) && kisa(i + 1) && Math.abs(out[i].k - out[i + 1].k) >= 2) {
      const A = [out[i].k], B = [out[i + 1].k];
      let j = i + 2;
      while (kisa(j)) { const hedef = (j - i) % 2 ? B : A, ort = hedef.reduce((u, v) => u + v, 0) / hedef.length; if (Math.abs(out[j].k - ort) > 1.5) break; hedef.push(out[j].k); j++; }
      if (j - i >= 4) {
        const ka = medyan(A), kb = medyan(B);
        tit.push({ t0: out[i].t0, t1: out[j - 1].t1, k: ka, oynaklik: Math.abs(ka - kb), egim: 0, vib: null, titreme: { k2: kb, n: j - i } });
        i = j - 1; continue;
      }
    }
    tit.push(out[i]);
  }
  out = tit;
  // 3) karar kuyruğu: cümle sonunda (ardından ≥0,3 sn sessizlik), önceki notadan hemen sonra gelen ve 0,2–2 koma aşağı kayan parça
  const tmp = [];
  for (let i = 0; i < out.length; i++) {
    const s = out[i], p = tmp[tmp.length - 1], sonraki = out[i + 1];
    const cumleSonu = !sonraki || sonraki.t0 - s.t1 > 0.3;
    if (p && !p.titreme && !s.titreme && cumleSonu && s.t0 - p.t1 < 0.15 && p.t1 - p.t0 >= 0.25 && p.k - s.k >= 0.2 && p.k - s.k <= 2) { p.t1 = s.t1; p.kuyruk = true; continue; }
    tmp.push(s);
  }
  out = tmp.map(yenidenAdlandir);
  for (const s of out) { s.susleme = !s.titreme && s.t1 - s.t0 < SUSLEME_SURE; if (s.titreme) s.titreme.perde = enYakinPerde(s.titreme.k2); }
  return out;
}

// ----- Vibratoya duyarlı notalama -----
// İp: kesintisiz perde eğrisi. Nota: eğrinin, vibrato periyodu kadar bir pencerede ortalanmış merkez çizgisinin
// kararlı bölgeleri. Ayrıntı düzeyi pencere boyunu, kararlılık eşiğini ve en kısa nota süresini belirler.
const AYRINTI = {
  // ceza: her yeni nota için bedel (koma²·kare); büyükse az ve uzun nota, küçükse ince ayrıntı
  // minAna: bundan kısa notalar (ve bütün titremeler) ayrı nota sayılmaz, komşu ana notanın süslemesi olur
  kaba: { ceza: 25, minNota: 0.08, birlesme: 0.8, pencere: 0.19, minAna: 0.35 },
  orta: { ceza: 25, minNota: 0.08, birlesme: 0.6, pencere: 0.19, minAna: 0.2 },
  ince: { ceza: 10, minNota: 0.05, birlesme: 0.4, pencere: 0.13, minAna: 0.1 },
};
// Parçalı sabit en iyi yaklaşım (dinamik programlama): ses bölgesini, karesel hata + nota başına ceza toplamı
// en küçük olacak şekilde sabit perdeli parçalara böler. Vibrato tek bir düzeye oturur; basamaklar ayrılır.
function parcala(x, ceza, m) {
  const L = x.length, p1 = [0], p2 = [0];
  for (const v of x) { p1.push(p1[p1.length - 1] + v); p2.push(p2[p2.length - 1] + v * v); }
  const mal = (i, j) => { const n = j - i, s = p1[j] - p1[i]; return (p2[j] - p2[i]) - s * s / n; }; // [i, j)
  const F = new Float64Array(L + 1).fill(Infinity), G = new Int32Array(L + 1).fill(-1); F[0] = -ceza;
  for (let j = m; j <= L; j++) {
    for (let i = 0; i <= j - m; i++) {
      if (F[i] === Infinity) continue;
      const v = F[i] + mal(i, j) + ceza;
      if (v < F[j]) { F[j] = v; G[j] = i; }
    }
  }
  if (F[L] === Infinity) return [[0, L]];
  const out = []; for (let j = L; j > 0; j = G[j]) out.unshift([G[j], j]);
  return out;
}
const KATLAMA = [[-106, 10], [-84, 5], [-53, 10], [-31, 4], [31, 4], [53, 10], [84, 5], [106, 10]];
function sivriTorpule(ip, w) {
  const n = ip.length, out = ip.slice(), r = w >> 1;
  const pen = (v, f) => v.map((_, i) => { let q = v[i]; for (let j = Math.max(0, i - r); j <= Math.min(v.length - 1, i + r); j++) q = f(q, v[j]); return q; });
  for (let a = 0; a < n; a++) {
    if (ip[a] == null) continue;
    let b = a; while (b + 1 < n && ip[b + 1] != null) b++;
    let x = ip.slice(a, b + 1);
    if (x.length >= 2 * w) {
      x = pen(pen(x, Math.min), Math.max); // açma: dar tepeleri indirir
      x = pen(pen(x, Math.max), Math.min); // kapama: dar çukurları doldurur
      // yalnızca belirgin sıçramalar (2,5 komadan büyük fark) değişir; vibrato ve ince oynamalar ham kalır
      for (let i = 0; i < x.length; i++) if (Math.abs(x[i] - ip[a + i]) > 2.5) out[a + i] = x[i];
    }
    a = b;
  }
  return out;
}
// Kaydın makam dizisine göre ince akort kayması (koma): notaların süreye göre ağırlıklı dağılımını dizinin perdelerine
// en iyi oturtan kaydırma. Ahenk seçilip kalibre edilmediyse kayıt birkaç koma tiz ya da pes olabilir.
// Makamların AEU donanımı (anahtar yanındaki arızalar): [yazılı nota, arıza koma]
const DONANIM = {
  acemasiran: [['Si', -5]], acemkurdi: [['Si', -5]], kurdi: [['Si', -5]], nihavend: [['Si', -5], ['Mi', -5]],
  kurdilihicazkar: [['Si', -5], ['Mi', -5], ['La', -5]], arazbar: [['Si', -1], ['Mi', -4], ['Fa', 4]], karcigar: [['Si', -1], ['Mi', -4], ['Fa', 4]],
  rast: [['Si', -1], ['Fa', 4]], ussak: [['Si', -1]], bayati: [['Si', -1]], neva: [['Si', -1]], tahir: [['Si', -1]], saba: [['Si', -1]],
  huseyni: [['Si', -1], ['Fa', 4]], muhayyer: [['Si', -1], ['Fa', 4]], segah: [['Si', -1], ['Fa', 4]],
  huzzam: [['Si', -1], ['Mi', -4], ['Fa', 4]], suzinak: [['Si', -1], ['Mi', -4], ['Fa', 4]], hicazkar: [['Si', -1], ['Mi', -4], ['La', -4], ['Fa', 4]],
  hicaz: [['Si', -4], ['Do', 4], ['Fa', 4]], uzzal: [['Si', -4], ['Do', 4], ['Fa', 4]], humayun: [['Si', -4], ['Do', 4]],
  zirgulelihicaz: [['Si', -4], ['Do', 4], ['Fa', 1]], nikriz: [['Si', -4], ['Do', 4]], neveser: [['Si', -4], ['Mi', -4], ['Do', 4], ['Fa', 4]],
  sultaniyegah: [['Si', -4], ['Do', 4]], seddiaraban: [['Si', -4], ['Mi', -4], ['Do', 4], ['Fa', 4]], mahur: [['Fa', 5]],
};
function akortBul(notlar, dizi) {
  const ns = notlar.filter(q => !q.titreme && !q.supheli && q.t1 - q.t0 >= 0.12);
  if (!dizi || ns.length < 8) return null;
  const g = diziIzgara(dizi);
  const skor = d => { let s = 0, w = 0; for (const q of ns) { const k = q.k - d, m = enYakin(g, k), dur = q.t1 - q.t0; s += dur * Math.exp(-((k - m) ** 2) / 1.28); w += dur; } return s / w; };
  let en = { d: 0, s: skor(0) }; const s0 = en.s;
  for (let d = -6; d <= 6.001; d += 0.25) { const v = skor(d) - 0.004 * Math.abs(d); if (v > en.s) en = { d, s: v }; }
  return { d: en.d, skor: en.s, skor0: s0 };
}
function notala(kareler, ayrinti = 'orta', dizi = null) {
  const P = AYRINTI[ayrinti] || AYRINTI.orta, n = kareler.length;
  if (n < 3) return { notlar: [], ip: [] };
  const dt = (kareler[n - 1].t - kareler[0].t) / (n - 1);
  const k0 = kareler.map(f => f.k);
  // 1) tekil sıçramaları sil: 7'li çevre medyanından 20 komadan uzak kareler
  const k = k0.map((v, i) => {
    if (v == null) return null;
    const w = []; for (let j = i - 3; j <= i + 3; j++) if (j >= 0 && j < n && k0[j] != null) w.push(k0[j]);
    if (w.length < 3) return v;
    const m = medyan(w); return Math.abs(v - m) > 20 ? null : v;
  });
  const k3 = k.map((v, i) => { if (v == null || i === 0 || i === n - 1 || k[i - 1] == null || k[i + 1] == null) return v; return medyan([k[i - 1], v, k[i + 1]]); });
  // 1b) oktav katlama: sürekli bir perde parçası (ardışık kareler <6 koma) 0,5 sn'den kısaysa ve ±0,4 sn çevresinin
  // medyanından bir ya da iki oktav (±10 koma) uzaksa katla; oktavla açıklanamayan ve 30 komadan uzak kısa parçaları sil
  for (let a = 0; a < n; a++) {
    if (k3[a] == null) continue;
    let b = a; while (b + 1 < n && k3[b + 1] != null && Math.abs(k3[b + 1] - k3[b]) < 6) b++;
    if ((b - a + 1) * dt < 0.6) {
      const r = Math.round(0.4 / dt), sol = [], sag = [], uz = (b - a + 1) * dt;
      for (let j = Math.max(0, a - r); j < a; j++) if (k3[j] != null) sol.push(k3[j]);
      for (let j = b + 1; j <= Math.min(n - 1, b + r); j++) if (k3[j] != null) sag.push(k3[j]);
      const mL = sol.length >= 4 ? medyan(sol) : null, mR = sag.length >= 4 ? medyan(sag) : null;
      // iki yanın da aynı yerde olması gerekir; biri yoksa yalnızca çok kısa parçalar katlanır (gerçek sıçramaları korumak için)
      let m = null, ikiYan = false;
      if (mL != null && mR != null) {
        if (Math.abs(mL - mR) <= 6) { m = (mL + mR) / 2; ikiYan = true; }
        else { // iki nota arasında: bir harmonik oranıyla katlanınca yanlardan birine tam oturuyorsa katla
          const pm = medyan(k3.slice(a, b + 1));
          if (Math.min(Math.abs(pm - mL), Math.abs(pm - mR)) > 22) {
            let en = null;
            for (const yan of [mL, mR]) for (const [c, tol] of KATLAMA) { const d = Math.abs(pm + c - yan); if (d <= (uz < 0.25 ? Math.min(tol, 5) : 3) && (!en || d < en.d)) en = { c, d }; }
            if (en) for (let j = a; j <= b; j++) k3[j] += en.c;
          }
        }
      }
      else if ((mL ?? mR) != null && uz < 0.2) m = mL ?? mR;
      if (m != null) {
        const pm = medyan(k3.slice(a, b + 1)), fark = pm - m;
        if (Math.abs(fark) > 22) {
          // alt/üst harmonik oranları: 2 (53 koma), 4 (106), 3 (84), 3/2 (31); gırtlak sesinde periyot ikiye ya da üçe katlanabilir
          let kay = 0, en = Infinity;
          for (const [c, tol] of KATLAMA) { const d = Math.abs(fark + c); if (d <= tol && d < en) { en = d; kay = c; } }
          if (kay) { for (let j = a; j <= b; j++) k3[j] += kay; }
          else if (ikiYan && uz < 0.15 && Math.abs(fark) > 30) { for (let j = a; j <= b; j++) k3[j] = null; }
        }
      }
    }
    a = b;
  }
  // 2) 80 ms'ye kadar boşlukları (perde 12 komadan az değiştiyse) doğrusal doldur
  // Doldurulan boşlukta ses şiddeti belirgin düşüyorsa bu bir yeniden basıştır (dil, nefes): ip sürer, nota bölünür
  // Ses sürüyorsa (şiddet düşmüyorsa) 0,6 sn'ye kadar perdesi okunamayan yerler de doldurulur: ip kopmaz, "tahmini" işaretlenir
  const ip = k3.slice(), kesik = new Uint8Array(n), tahmini = new Uint8Array(n), rms = kareler.map(f => f.rms || 0);
  for (let i = 0; i < n; i++) if (ip[i] == null && i > 0 && ip[i - 1] != null) {
    let j = i; while (j < n && ip[j] == null) j++;
    if (j < n) {
      const cevre = medyan(rms.slice(Math.max(0, i - 10), i).concat(rms.slice(j, j + 10)));
      const dusuk = Math.min(...rms.slice(i, j)) < 0.35 * cevre, fark = Math.abs(ip[j] - ip[i - 1]), uz = (j - i) * dt;
      let sus = 0; for (let q = i; q < j; q++) if (kareler[q].sessiz) sus++;
      // ses sürüyorsa (araya 20 ms'den uzun sessizlik girmiyorsa) ünsüz, nefesli ya da gırtlak yerleri de doldurulur
      const doldur = (uz <= 0.08 && fark < 12) || (sus <= 2 && uz <= 0.6 && fark < 25);
      if (doldur) {
        for (let q = i; q < j; q++) { ip[q] = ip[i - 1] + (ip[j] - ip[i - 1]) * (q - i + 1) / (j - i + 1); tahmini[q] = 1; }
        if (j - i >= 3 && dusuk) kesik[Math.round((i + j) / 2)] = 1;
      }
    }
    i = j - 1;
  }
  // cümle başı ve sonu: perdesi okunmadan önce/sonra süren sesli kısım (0,3 sn'ye kadar) ipin uç perdesiyle uzatılır
  const uzat = Math.round(0.3 / dt);
  for (let i = 0; i < n; i++) {
    if (ip[i] == null || (i > 0 && ip[i - 1] != null)) continue;
    for (let q = i - 1, c = 0; q >= 0 && c < uzat && ip[q] == null && !kareler[q].sessiz; q--, c++) { ip[q] = ip[i]; tahmini[q] = 1; }
  }
  for (let i = n - 1; i >= 0; i--) {
    if (ip[i] == null || (i < n - 1 && ip[i + 1] != null)) continue;
    for (let q = i + 1, c = 0; q < n && c < uzat && ip[q] == null && !kareler[q].sessiz; q++, c++) { ip[q] = ip[i]; tahmini[q] = 1; }
  }
  // parmak sıçramaları: nota değişirken neyde parmak kalkıp inerken ipte 60 ms'den kısa sivri tepeler (yukarı ya da aşağı) oluşur.
  // Notalama bunları görmesin diye açma + kapama (düz pencere) ile törpülenir; çizilen ip ham kalır.
  const ipN = sivriTorpule(ip, Math.max(3, Math.round(0.06 / dt)));
  const notlar = [], m = Math.max(2, Math.round(P.minNota / dt)), h = Math.max(2, Math.round(P.pencere / 2 / dt));
  for (let a = 0; a < n; a++) {
    if (ip[a] == null) continue;
    let b = a; while (b + 1 < n && ip[b + 1] != null && !kesik[b + 1]) b++;
    if ((b - a + 1) >= m) bolgeIsle(a, b);
    a = b;
  }
  function bolgeIsle(a, b) {
    const x = ipN.slice(a, b + 1);
    // uzun bölgeleri 12 sn'lik parçalarda işle (hesap süresi)
    let parcalar = [];
    for (let o = 0; o < x.length; o += 1200) parcalar.push(...parcala(x.slice(o, o + 1200), P.ceza, Math.min(m, x.length - o)).map(([i, j]) => [i + o, j + o]));
    // komşu ve yakın düzeyleri birleştir
    let seg = parcalar.map(([i, j]) => ({ i, j, k: medyan(x.slice(i, j)) }));
    const bir = [];
    for (const q of seg) {
      const o = bir[bir.length - 1];
      if (o && Math.abs(q.k - o.k) < P.birlesme) { o.j = q.j; o.k = medyan(x.slice(o.i, o.j)); } else bir.push({ ...q });
    }
    for (const q of bir) {
      const ham = x.slice(q.i, q.j), L = ham.length, sir = ham.slice().sort((u, v) => u - v);
      const iqr = sir[Math.floor(L * 0.75)] - sir[Math.floor(L * 0.25)];
      // vibrato: nota içindeki hareketli ortalamadan artık; genlik ve sıfır geçişleri
      const pre = [0]; for (const v of ham) pre.push(pre[pre.length - 1] + v);
      const c = ham.map((_, i) => { const l = Math.max(0, i - h), r = Math.min(L - 1, i + h); return (pre[r + 1] - pre[l]) / (r - l + 1); });
      const art = ham.map((v, i) => v - c[i]);
      const kes = art.slice(Math.min(h, L >> 2), L - Math.min(h, L >> 2)), sd = kes.length ? Math.sqrt(kes.reduce((u, v) => u + v * v, 0) / kes.length) : 0;
      let gec = 0; for (let i = 1; i < kes.length; i++) if ((kes[i - 1] < 0) !== (kes[i] < 0)) gec++;
      const sure = L * dt, hz = kes.length ? gec / 2 / (kes.length * dt) : 0;
      const vib = sure >= 0.3 && sd >= 0.42 && hz >= 4 && hz <= 8 ? { hz, genlik: sd * Math.SQRT2 } : null;
      // eğim: ham perdeye doğru uydurma (koma/sn); kısa notalarda kayma ile durağı ayırır
      let sx = 0, sy = 0, sxy = 0, sxx = 0; for (let i = 0; i < L; i++) { sx += i; sy += ham[i]; sxy += i * ham[i]; sxx += i * i; }
      const eg = L > 2 ? (L * sxy - sx * sy) / (L * sxx - sx * sx) / dt : 0;
      let tah = 0; for (let i = q.i; i < q.j; i++) if (tahmini[a + i]) tah++;
      // durak: perdenin ±1 koma içinde kaldığı en uzun kesintisiz bölüm (sn); basamağı kaymadan ayırır
      let duz = 0; for (let i = 0, r = 0; i < L; i++) { r = Math.abs(ham[i] - q.k) <= 1 ? r + 1 : 0; if (r > duz) duz = r; }
      const p = enYakinPerde(q.k);
      notlar.push({ t0: kareler[a + q.i].t - dt / 2, t1: kareler[a + q.j - 1].t + dt / 2, k: q.k, perde: p, sapma: q.k - p.k, oynaklik: iqr, egim: eg, vib, tahmini: tah / L, durak: duz * dt });
    }
  }
  const ham = sonIsle(notlar); if (notala.izle) notala.izle(ham);
  // oktavı düzeltilen kısa parçaların ipini de aynı miktarda kaydır: nota ile ip hep aynı yerde görünsün
  const oktav = new Int16Array(n);
  for (const q of ham) if (q.oktavKay) for (let i = 0; i < n; i++) if (kareler[i].t >= q.t0 - dt / 2 && kareler[i].t <= q.t1 + dt / 2 && ip[i] != null) oktav[i] = q.oktavKay;
  return { notlar: anaNotalar(ham, P.minAna, dizi), ip: kareler.map((f, i) => ({ t: f.t, k: ip[i] == null ? null : ip[i] + oktav[i], tahmini: !!tahmini[i], oktav: oktav[i] || 0 })) };
}

// ----- Ana notalar: kısa notalar ve titremeler, bitişik (kesintisiz) komşu ana notanın süslemesi olur -----
// Ev sahibi, perdesi en yakın komşudur (eşitse uzun olan); ana notanın perdesi değişmez, yalnızca süresi süslemeyi kapsar.
function anaNotalar(notlar, minAna, dizi = null) {
  const L = notlar.map(q => ({ ...q, suslemeler: [], c0: q.t0, c1: q.t1 })); // c0–c1: notanın kendi gövdesi
  const bitisik = (a, b) => a && b && b.t0 - a.t1 < 0.06;
  // yerel tempo: notanın ±0,5 sn çevresinde, örtüşme süresiyle ağırlıklı medyan nota süresi. Hızlı pasajda ana nota
  // eşiği iner (en az 0,09 sn); uzun notaların arasındaki tek bir kısa süs ise eşiği indirmez, süsleme kalır.
  const dz = dizi && dizi.length ? diziIzgara(dizi) : null;
  for (let qi = 0; qi < L.length; qi++) {
    const q = L[qi], o = (q.t0 + q.t1) / 2, v = [];
    for (const z of L) { if (z.titreme) continue; const w = Math.min(z.t1, o + 0.5) - Math.max(z.t0, o - 0.5); if (w > 0) v.push({ d: z.t1 - z.t0, w }); }
    v.sort((a, b) => a.d - b.d);
    const top = v.reduce((u, z) => u + z.w, 0); let acc = 0, wm = minAna / 0.6;
    for (const z of v) { acc += z.w; if (acc >= top / 2) { wm = z.d; break; } }
    q.minA = Math.min(minAna, Math.max(0.09, 0.3 * minAna, 0.5 * wm));
    // pasaj notası (basamak): kısa ama sesin durduğu, makam dizisinde bir perdeye oturan nota
    const d = q.t1 - q.t0;
    q.pasaj = !q.titreme && d < minAna && d >= q.minA && (q.durak ?? d) >= Math.max(0.06, 0.45 * d) && Math.abs(q.egim || 0) < 40 && (q.tahmini || 0) < 0.5
      && (!dz || Math.abs(enYakin(dz, q.k) - q.k) <= 3);
    // basamak: dizideki yeri bitişik komşularınınkinden farklı olmalı (komşusunun yanında kalan bir çıkıntı basamak değildir)
    if (q.pasaj && dz) { const yer = enYakin(dz, q.k); for (const z of [L[qi - 1], L[qi + 1]]) if (z && !z.titreme && z.t1 - z.t0 >= q.t1 - q.t0 && (bitisik(z, q) || bitisik(q, z)) && enYakin(dz, z.k) === yer) q.pasaj = false; }
    if (!q.pasaj) delete q.pasaj;
  }
  const uzun = q => !q.titreme && (q.t1 - q.t0 >= minAna || !!q.pasaj);
  const dizide = q => !dz || Math.abs(enYakin(dz, q.k) - q.k) <= 3;
  // geçiş notası: iki ana nota arasındaki kesintisiz zincirde, perdesi ikisinin arasında (1 komadan fazla içeride),
  // en az 0,1 sn ve sesin durduğu (kaymadığı) kısa nota. Melodinin bir basamağıdır, süsleme sayılmaz.
  // iki ana nota arasındaki her kısa nota zincirinde, yönü bozmadan ilerleyen (monoton) basamaklar geçiş notasıdır
  const aday = q => !uzun(q) && !q.titreme && q.t1 - q.t0 >= 0.1 && Math.abs(q.egim || 0) < 15 && (q.tahmini || 0) < 0.5;
  for (let a = 0; a < L.length; a++) {
    if (!uzun(L[a])) continue;
    let b = a + 1; while (b < L.length && !uzun(L[b]) && bitisik(L[b - 1], L[b])) b++;
    if (b >= L.length || b === a + 1 || !bitisik(L[b - 1], L[b])) continue;
    const yon = Math.sign(L[b].k - L[a].k);
    let son = L[a].k;
    for (let i = a + 1; i < b; i++) {
      const q = L[i];
      const pq = enYakinPerde(q.k).k;
      if (aday(q) && dizide(q) && yon * (q.k - son) > 1 && yon * (L[b].k - q.k) > 1 && pq !== enYakinPerde(son).k && pq !== enYakinPerde(L[b].k).k) { q.gecis = true; son = q.k; }
    }
  }
  const kisa = q => !q.gecis && !q.pasaj && (q.titreme || q.t1 - q.t0 < minAna);
  for (;;) {
    let en = -1;
    for (let i = 0; i < L.length; i++) {
      const q = L[i];
      if (!kisa(q) || !(bitisik(L[i - 1], q) || bitisik(q, L[i + 1]))) continue;
      if (en < 0 || (q.t1 - q.t0) < (L[en].t1 - L[en].t0)) en = i;
    }
    if (en < 0) break;
    const q = L[en], adaylar = [bitisik(L[en - 1], q) ? L[en - 1] : null, bitisik(q, L[en + 1]) ? L[en + 1] : null].filter(Boolean);
    const uzaklik = h => q.titreme ? Math.min(Math.abs(h.k - q.k), Math.abs(h.k - q.titreme.k2)) : Math.abs(h.k - q.k);
    // önce ana (uzun) komşular; aralarında perdesi en yakın olan
    adaylar.sort((a, b) => (kisa(a) - kisa(b)) || (!!a.gecis - !!b.gecis) || (uzaklik(a) - uzaklik(b)) || ((b.t1 - b.t0) - (a.t1 - a.t0)));
    const h = adaylar[0];
    const { suslemeler, c0, c1, ...oz } = q;
    h.suslemeler.push(...suslemeler, { ...oz, susleme: true });
    h.suslemeler.sort((a, b) => a.t0 - b.t0);
    h.t0 = Math.min(h.t0, q.t0); h.t1 = Math.max(h.t1, q.t1);
    L.splice(en, 1);
  }
  for (const q of L) q.susleme = !q.titreme && !q.gecis && !q.pasaj && q.t1 - q.t0 < SUSLEME_SURE; // komşusuz tek başına kısa parçalar
  return L;
}

// ----- Kişisel akort profili: icracının kendi perdeleri (süreye göre ağırlıklı perde dağılımının tepeleri) -----
function akortProfili(notlar, dizi = null) {
  const v = notlar.filter(q => !q.susleme && !q.titreme && q.t1 - q.t0 >= 0.12);
  if (v.length < 3) return [];
  const lo = Math.floor(Math.min(...v.map(q => q.k))) - 3, hi = Math.ceil(Math.max(...v.map(q => q.k))) + 3, sig = 0.35;
  const xs = [], ys = [];
  for (let x = lo; x <= hi; x += 0.1) { let y = 0; for (const q of v) y += (q.t1 - q.t0) * Math.exp(-((x - q.k) ** 2) / (2 * sig * sig)); xs.push(x); ys.push(y); }
  const mx = Math.max(...ys), aday = [];
  for (let i = 1; i < ys.length - 1; i++) if (ys[i] >= ys[i - 1] && ys[i] > ys[i + 1] && ys[i] >= 0.06 * mx) aday.push({ x: xs[i], y: ys[i] });
  aday.sort((p, q) => q.y - p.y);
  const tepe = [];
  for (const p of aday) if (tepe.every(t => Math.abs(t.x - p.x) >= 2.2)) tepe.push(p);
  const g = dizi ? diziIzgara(dizi) : null;
  return tepe.map(p => {
    const yak = v.filter(q => Math.abs(q.k - p.x) <= 1.1), w = yak.reduce((u, q) => u + (q.t1 - q.t0), 0);
    const kk = w ? yak.reduce((u, q) => u + q.k * (q.t1 - q.t0), 0) / w : p.x;
    let aeuK = enYakinPerde(kk).k;
    if (g) { const d = enYakin(g, kk); if (Math.abs(d - kk) <= 3) aeuK = d; }
    const perde = TUM.find(t => t.k === aeuK) || enYakinPerde(aeuK);
    return { k: kk, sure: w, n: yak.length, perde, aeuK, fark: kk - aeuK };
  }).sort((p, q) => p.k - q.k);
}
// Profil perdelerini oktavlara yay: [{pos, aeuK, perde}]
function profilIzgara(profil) {
  const out = [];
  for (const p of profil) for (let m = -3; m <= 3; m++) {
    const aeuK = p.aeuK + 53 * m, perde = TUM.find(t => t.k === aeuK);
    if (perde) out.push({ pos: p.k + 53 * m, aeuK, perde, kaynak: p });
  }
  return out.sort((x, y) => x.pos - y.pos);
}
// Kayma tahmini, icracının kendi perdelerine göre; sonra adlandırma
function profilUygula(notlar, dizi) {
  let profil = akortProfili(notlar, dizi);
  if (!profil.length) return null;
  let kay = kaymaTahmin(notlar, profil.map(p => p.k));
  // ikinci tur: kaymayı çıkarıp profili yeniden öğren
  const duz = notlar.map(q => ({ ...q, k: q.k - kay.f((q.t0 + q.t1) / 2) }));
  profil = akortProfili(duz, dizi);
  if (!profil.length) return null;
  kay = kaymaTahmin(notlar, profil.map(p => p.k));
  const iz = profilIzgara(profil);
  const herNota = notlar.flatMap(q => [q, ...(q.suslemeler || [])]), anaSet = new Set(notlar);
  for (const q of herNota) {
    const dl = kay.f((q.t0 + q.t1) / 2), kd = q.k - dl;
    let en = null; for (const z of iz) if (!en || Math.abs(z.pos - kd) < Math.abs(en.pos - kd)) en = z;
    q.kayma = dl; q.kd = kd;
    const tol = q.pasaj || (anaSet.has(q) && !q.titreme && q.t1 - q.t0 < 0.25) ? 3 : 1.5; // hızlı notalar perdesine tam varamayabilir
    if (en && Math.abs(en.pos - kd) <= tol) { q.perdeD = en.perde; q.sapmaD = kd - en.aeuK; q.kendi = kd - en.pos; }
    else { q.perdeD = enYakinPerde(kd); q.sapmaD = kd - q.perdeD.k; q.kendi = null; }
    if (q.titreme) {
      const k2 = q.titreme.k2 - dl; let e2 = null; for (const z of iz) if (!e2 || Math.abs(z.pos - k2) < Math.abs(e2.pos - k2)) e2 = z;
      q.titreme.perdeD = e2 && Math.abs(e2.pos - k2) <= 1.5 ? e2.perde : enYakinPerde(k2); q.titreme.sapmaD = k2 - q.titreme.perdeD.k;
    }
  }
  // şüpheli: icracının ana perde aralığının (en az 0,5 sn okunan perdeler) 6 komadan fazla dışında kalan kısa notalar.
  // Çoğu perde takibi hatasıdır (oktav, gırtlak/nefes sesi) ama gerçek bir pes/tiz süsleme de olabilir: silinmez, işaretlenir.
  const anaTepe = profil.filter(p => p.sure >= 0.5);
  const alt = anaTepe.length ? Math.min(...anaTepe.map(p => p.k)) - 6 : -Infinity, ust = anaTepe.length ? Math.max(...anaTepe.map(p => p.k)) + 6 : Infinity;
  for (const q of herNota) q.supheli = !q.titreme && q.t1 - q.t0 < 0.5 && (q.kd < alt || q.kd > ust);
  profil = profil.filter(p => p.k >= alt && p.k <= ust);
  // titreşim: iki düzeyin ortası icracının bir perdesine oturuyor, düzeylerin kendisi oturmuyorsa bu bir trill değil, o perde etrafında geniş salınımdır
  const enYakinIz = k => { let e = null; for (const z of iz) if (!e || Math.abs(z.pos - k) < Math.abs(e.pos - k)) e = z; return e; };
  for (const q of herNota) if (q.titreme) {
    const A = q.kd, B = q.titreme.k2 - q.kayma, C = (A + B) / 2, eA = enYakinIz(A), eB = enYakinIz(B), eC = enYakinIz(C);
    q.titreme.merkez = eC && Math.abs(eC.pos - C) <= 1 && Math.abs(eA.pos - A) > 1.5 && Math.abs(eB.pos - B) > 1.5 ? { perde: eC.perde, genlik: Math.abs(A - B) / 2 } : null;
  }
  // bağlam: her notanın hemen ardından gelen (süsleme olmayan, 0,6 sn içinde) farklı perde
  const ana = notlar.filter(q => !q.susleme && !q.supheli);
  for (let i = 0; i < ana.length; i++) {
    const q = ana[i], m = ana[i + 1]; q.yon = null; q.hedef = null;
    if (q.titreme || !m || m.t0 - q.t1 >= 0.6) continue;
    const hp = m.perdeD;
    if (hp.k === q.perdeD.k) continue;
    q.hedef = hp; q.yon = hp.k > q.perdeD.k ? 'cikis' : 'inis';
  }
  // icra edilen dizi: AEU perdesine göre gruplanmış, süreye göre ağırlıklı konum; sonraki perdeye göre ayrıntı
  const grup = new Map(), yeni = () => ({ w: 0, s: 0, n: 0 });
  for (const q of ana) {
    if (q.titreme) continue;
    const w = q.t1 - q.t0, g = grup.get(q.perdeD.k) || { perde: q.perdeD, aeuK: q.perdeD.k, ...yeni(), cikis: yeni(), inis: yeni(), baglam: new Map() };
    g.w += w; g.s += q.kd * w; g.n++;
    if (q.yon) {
      const y = g[q.yon]; y.w += w; y.s += q.kd * w; y.n++;
      const b = g.baglam.get(q.hedef.k) || { hedef: q.hedef, ...yeni() }; b.w += w; b.s += q.kd * w; b.n++; g.baglam.set(q.hedef.k, b);
    }
    grup.set(q.perdeD.k, g);
  }
  const ort = y => y.n ? { k: y.s / y.w, n: y.n } : null;
  const diziT = [...grup.values()].filter(g => g.n >= 2 || g.w >= 0.4).map(g => ({ perde: g.perde, aeuK: g.aeuK, sure: g.w, n: g.n, k: g.s / g.w, fark: g.s / g.w - g.aeuK,
    cikis: ort(g.cikis), inis: ort(g.inis),
    baglam: [...g.baglam.values()].map(b => ({ hedef: b.hedef, k: b.s / b.w, n: b.n })).sort((x, y) => y.n - x.n) })).sort((a, b) => b.k - a.k);
  return { profil, kay, iz: profilIzgara(profil), dizi: diziT };
}

// ----- Makam dizileri (AEU, koma; kayma tahmini için aday perdeler) -----
// Makam dizileri (AEU koma konumları; Rast = 31, Dügâh = 40, Nevâ = 62). Dörtlü/beşli aralıkları:
// Rast T K S T, Uşşak K S T, Bûselik T B T T, Kürdî B T T, Hicaz S A12 S (+T), Çârgâh T T B T, Nikriz T S A12 S, Sabâ K S S.
const MAKAMLAR = [
  { id: 'serbest', ad: 'Serbest', dizi: null },
  ...[
    { id: 'acemasiran', ad: 'Acemaşîran', dizi: [22, 31, 40, 44, 53, 62, 71, 75, 84] },
    { id: 'acemkurdi', ad: 'Acemkürdî', dizi: [31, 40, 44, 53, 62, 71, 75, 84, 93] },
    { id: 'arazbar', ad: 'Arazbar', dizi: [31, 40, 48, 53, 62, 67, 70, 75, 84] }, // çârgâhta rast beşlisi + karcığarlı karar
    { id: 'bayati', ad: 'Bayâtî', dizi: [31, 40, 48, 53, 62, 71, 75, 79, 84, 93] },
    { id: 'buselik', ad: 'Bûselik', dizi: [31, 35, 40, 49, 53, 62, 71, 75, 84, 93] },
    { id: 'cargah', ad: 'Çârgâh', dizi: [31, 40, 49, 53, 62, 71, 75, 84, 93, 102] },
    { id: 'hicaz', ad: 'Hicaz', dizi: [31, 40, 45, 57, 62, 71, 75, 79, 84, 93] },
    { id: 'hicazkar', ad: 'Hicazkâr', dizi: [31, 36, 48, 53, 62, 67, 79, 84] },
    { id: 'humayun', ad: 'Hümâyun', dizi: [31, 40, 45, 57, 62, 71, 75, 84, 93] },
    { id: 'huseyni', ad: 'Hüseynî', dizi: [31, 40, 48, 53, 62, 71, 75, 79, 84, 93] },
    { id: 'huzzam', ad: 'Hüzzam', dizi: [31, 40, 48, 53, 62, 67, 79, 84] },
    { id: 'karcigar', ad: 'Karcığar', dizi: [31, 40, 48, 53, 62, 67, 79, 84, 93] },
    { id: 'kurdi', ad: 'Kürdî', dizi: [31, 40, 44, 53, 62, 71, 75, 84, 93] },
    { id: 'kurdilihicazkar', ad: 'Kürdilihicazkâr', dizi: [31, 35, 44, 53, 62, 66, 75, 84] },
    { id: 'mahur', ad: 'Mâhur', dizi: [31, 40, 49, 53, 62, 71, 80, 84, 93] },
    { id: 'muhayyer', ad: 'Muhayyer', dizi: [31, 40, 48, 53, 62, 71, 75, 79, 84, 93] },
    { id: 'neva', ad: 'Nevâ', dizi: [31, 40, 48, 53, 62, 71, 75, 79, 84, 93] },
    { id: 'neveser', ad: 'Neveser', dizi: [31, 40, 45, 57, 62, 67, 79, 84] },
    { id: 'nihavend', ad: 'Nihâvend', dizi: [31, 40, 44, 53, 62, 66, 75, 79, 84] },
    { id: 'nikriz', ad: 'Nikriz', dizi: [31, 40, 45, 57, 62, 71, 75, 84] },
    { id: 'rast', ad: 'Rast', dizi: [31, 40, 48, 53, 62, 71, 75, 79, 84] },
    { id: 'saba', ad: 'Sabâ', dizi: [31, 40, 48, 53, 58, 71, 75, 84, 93] },
    { id: 'segah', ad: 'Segâh', dizi: [40, 48, 53, 62, 71, 75, 79, 84, 93] },
    { id: 'sultaniyegah', ad: 'Sultânîyegâh', dizi: [9, 18, 22, 31, 40, 45, 57, 62, 71] },
    { id: 'suzinak', ad: 'Sûzinak', dizi: [31, 40, 48, 53, 62, 67, 79, 84] },
    { id: 'seddiaraban', ad: 'Şedd-i Arabân', dizi: [9, 14, 26, 31, 40, 45, 57, 62] },
    { id: 'tahir', ad: 'Tâhir', dizi: [31, 40, 48, 53, 62, 71, 75, 79, 84, 93] },
    { id: 'ussak', ad: 'Uşşak', dizi: [31, 40, 48, 53, 62, 71, 75, 84, 93] },
    { id: 'uzzal', ad: 'Uzzâl', dizi: [31, 40, 45, 57, 62, 71, 79, 84, 93] },
    { id: 'zirgulelihicaz', ad: 'Zirgüleli Hicaz', dizi: [31, 40, 45, 57, 62, 71, 76, 88, 93] },
  ].sort((a, b) => a.ad.localeCompare(b.ad, 'tr')),
];
function izgaraYap(kokler) {
  const sinif = [...new Set(kokler.map(k => +((((k % 53) + 53) % 53).toFixed(3))))], g = [];
  for (const c of sinif) for (let k = c - 159; k <= 243; k += 53) g.push(k);
  return g.sort((a, b) => a - b);
}
function diziIzgara(dizi) {
  const sinif = [...new Set(dizi.map(k => ((k % 53) + 53) % 53))];
  const g = [];
  for (const c of sinif) for (let k = c - 159; k <= 243; k += 53) g.push(k);
  return g.sort((a, b) => a - b);
}
function enYakin(g, k) { let b = g[0]; for (const x of g) if (Math.abs(x - k) < Math.abs(b - k)) b = x; return b; }
function agirlikliMedyan(v) { // v: [{r,w}]
  const s = v.slice().sort((a, b) => a.r - b.r), top = s.reduce((a, x) => a + x.w, 0);
  let acc = 0; for (const x of s) { acc += x.w; if (acc >= top / 2) return x.r; }
  return 0;
}
// Zamanla değişen akort kayması δ(t) (koma). Döner: {f: t => δ, ornek: [{t, d}]}
function kaymaTahmin(segs, kokler, pencere = 4) {
  const g = izgaraYap(kokler);
  const uzun = segs.filter(s => !s.susleme && s.t1 - s.t0 >= 0.2).map(s => ({ t: (s.t0 + s.t1) / 2, k: s.k, w: s.t1 - s.t0 }));
  if (uzun.length < 3) return { f: () => 0, ornek: [] };
  const sure = Math.max(...segs.map(s => s.t1));
  let d = () => 0;
  for (let it = 0; it < 3; it++) {
    const r = uzun.map(u => ({ t: u.t, w: u.w, r: u.k - enYakin(g, u.k - d(u.t)) }));
    const ornek = [];
    for (let t = 0; t <= sure + 0.25; t += 0.5) {
      const onceki = d(t);
      let W = pencere, v = [];
      for (let deneme = 0; deneme < 3 && v.length < 3; deneme++, W *= 2)
        v = r.filter(x => Math.abs(x.t - t) <= W && Math.abs(x.r - onceki) < 2.2);
      ornek.push({ t, d: v.length ? agirlikliMedyan(v) : onceki });
    }
    // hafif yumuşatma
    const yum = ornek.map((o, i) => { const w = ornek.slice(Math.max(0, i - 2), i + 3).map(x => x.d); return { t: o.t, d: w.reduce((a, b) => a + b, 0) / w.length }; });
    d = t => { const i = Math.min(yum.length - 1, Math.max(0, Math.round(t / 0.5))); return yum[i].d; };
    d.ornek = yum;
  }
  return { f: d, ornek: d.ornek };
}
// Kaymayı uygula: her segmente düzeltilmiş perde/sapma ekler
function kaymaUygula(segs, kay) {
  for (const s of segs) {
    const dl = kay.f((s.t0 + s.t1) / 2);
    s.kayma = dl; s.kd = s.k - dl;
    s.perdeD = enYakinPerde(s.kd); s.sapmaD = s.kd - s.perdeD.k;
  }
  return segs;
}

// porte konumu: adım (Do4 = 28, Mi4 = 30 alt çizgi), yazılı nota, oktav, arıza (koma)
const NOTA_ADIM = { Do: 0, Re: 1, Mi: 2, Fa: 3, Sol: 4, La: 5, Si: 6 };
function yaziliKonum(p) {
  const okt = yaziliOktav(p.k) + ((p.nota === 'Do' && p.ariza < 0) ? 1 : 0);
  return { adim: NOTA_ADIM[p.nota] + 7 * okt, nota: p.nota, oktav: okt, ariza: p.ariza };
}
function yaziliAd(p) {
  const okt = yaziliOktav(p.k);
  // Dik Bûselik vb. bir üst Do'nun koma bemolü
  const notaOkt = (p.nota === 'Do' && p.ariza < 0) ? okt + 1 : okt;
  return p.nota + notaOkt + (p.ariza ? ' ' + ARIZA[p.ariza] : '');
}

if (typeof module !== 'undefined') module.exports = { akortBul, DONANIM, sivriTorpule, anaNotalar, sonIsle, yaziliKonum, yinAdaylar, KOMA_CENT, PERDELER, TUM, AHENKLER, hzToK, kToHz, enYakinPerde, batiNota, yin, seyrelt, analizEt, yumusat, segmentle, yaziliAd, medyan, sonIsle, MAKAMLAR, kaymaTahmin, kaymaUygula, diziIzgara, notala, akortProfili, profilUygula, AYRINTI };

// En yakın ahenk: kalibre edilen Rast frekansına göre (oktav farkı ve cent)
function enYakinAhenk(rastHz) {
  let en = null;
  for (const a of AHENKLER) {
    const c = 1200 * Math.log2(rastHz / a.rast), okt = Math.round(c / 1200), kalan = c - okt * 1200;
    if (!en || Math.abs(kalan) < Math.abs(en.cent)) en = { ahenk: a, oktav: okt, cent: kalan };
  }
  return en;
}
if (typeof module !== 'undefined') module.exports.enYakinAhenk = enYakinAhenk;
