// Sentetik ney sesiyle çekirdek testi
const C = require('../kaynak/core.js');
const sr = 48000;
let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const gauss = () => { let u = 0; for (let i = 0; i < 6; i++) u += rnd(); return u - 3; };

// ney benzeri: güçlü temel, zayıf harmonikler, nefes gürültüsü, hafif vibrato
function ney(f, sure, nefesDb = -14, ciftHarm = 0.25) {
  const n = Math.round(sure * sr), y = new Float32Array(n);
  let ph = 0, lp = 0;
  const g = Math.pow(10, nefesDb / 20);
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const fi = f * (1 + 0.004 * Math.sin(2 * Math.PI * 5 * t));
    ph += 2 * Math.PI * fi / sr;
    const env = Math.min(1, t / 0.05, (sure - t) / 0.05);
    let s = Math.sin(ph) + ciftHarm * Math.sin(2 * ph) + 0.15 * Math.sin(3 * ph) + 0.05 * Math.sin(4 * ph);
    lp = 0.7 * lp + 0.3 * gauss();
    y[i] = 0.4 * env * (s + g * 3 * lp * (1 + 0.5 * Math.sin(ph)));
  }
  return y;
}
function birlestir(parcalar) {
  const n = parcalar.reduce((a, p) => a + p.length, 0), y = new Float32Array(n);
  let o = 0; for (const p of parcalar) { y.set(p, o); o += p.length; } return y;
}
const sessiz = s => new Float32Array(Math.round(s * sr));

const rast = 440; // Kız ahengi
// 1) Tek nota doğruluğu: Kaba Rast'tan Tîz bölgeye her perde
let maxHata = 0, oktavHata = 0, bos = 0, say = 0;
for (const p of C.TUM.filter(p => p.k >= -22 && p.k <= 115)) {
  const f = C.kToHz(p.k, rast);
  const kar = C.yumusat(C.analizEt(ney(f, 0.6), sr, rast));
  const ks = kar.filter(x => x.ks != null).map(x => x.ks);
  say++;
  if (!ks.length) { bos++; continue; }
  const m = C.medyan(ks);
  const h = m - p.k;
  if (Math.abs(h) > 26) oktavHata++; else maxHata = Math.max(maxHata, Math.abs(h));
}
console.log(`Tek nota: ${say} perde, en büyük hata ${maxHata.toFixed(3)} koma, oktav hatası ${oktavHata}, tespit yok ${bos}`);

// 2) Gürültü dayanıklılığı
for (const db of [-20, -10, -6, -3]) {
  let mh = 0, ok = 0, bad = 0;
  for (const k of [31, 40, 48, 49, 62, 71, 84]) {
    const kar = C.yumusat(C.analizEt(ney(C.kToHz(k, rast), 0.6, db), sr, rast));
    const ks = kar.filter(x => x.ks != null).map(x => x.ks);
    if (!ks.length) { bad++; continue; }
    const h = Math.abs(C.medyan(ks) - k); if (h > 26) bad++; else { ok++; mh = Math.max(mh, h); }
  }
  console.log(`Nefes ${db} dB: doğru ${ok}/7, en büyük hata ${mh.toFixed(3)} koma, hatalı ${bad}`);
}

// 3) Segâh/Bûselik ayrımı ve sapma ölçümü: Rast dizisi + sapmalı notalar
const dizi = [[31, 0], [40, 0], [48, 0], [53, 0], [62, 0], [71, 0], [79, 0], [84, 0], [49, 0], [48, 0.4], [44, -0.6]];
const ses = birlestir(dizi.flatMap(([k, s]) => [ney(C.kToHz(k + s, rast), 0.45), sessiz(0.05)]));
const segs = C.notala(C.analizEt(ses, sr, rast)).notlar;
console.log('\nRast dizisi + Bûselik, Segâh(+0.4), Kürdî(−0.6):');
for (const s of segs) console.log(`  ${s.t0.toFixed(2)}s ${s.perde.ad.padEnd(16)} sapma ${s.sapma >= 0 ? '+' : ''}${s.sapma.toFixed(2)} koma  ${C.yaziliAd(s.perde)}`);
console.log(`  beklenen ${dizi.length} segment, bulunan ${segs.length}`);

// 4) Legato (sessizliksiz) geçişler
const leg = birlestir([31, 40, 48, 53, 62, 53, 48, 40, 31].map(k => ney(C.kToHz(k, rast), 0.3)));
const ls = C.notala(C.analizEt(leg, sr, rast)).notlar;
console.log('\nLegato: ' + ls.map(s => s.perde.ad).join(' → '));

// 5) Sadece gürültü
const gur = new Float32Array(sr); for (let i = 0; i < sr; i++) gur[i] = 0.1 * gauss();
const gs = C.notala(C.analizEt(gur, sr, rast)).notlar;
console.log(`\nSadece nefes gürültüsü: ${gs.length} segment (0 olmalı)`);

// süre
const t0 = Date.now(); C.analizEt(birlestir(Array(20).fill(ney(440, 1))), sr, rast); console.log(`20 sn ses analizi: ${Date.now() - t0} ms`);
