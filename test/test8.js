// Kâni Karaca'nın kapanışı: Çârgâh → (Hicaz dokunuşu) → Segâh geçişi → (Dik Bûselik sıçraması) → Dügâh
const C=require('../kaynak/core.js'); const {sarki}=require('./t4lib.js'); const rast=196, sr=44100;
const ezgi=[[40,0.8,0.05,1.2],[52,0.9,0.06,1.0],[59,0.12,0.03,0],[45,0.16,0.04,0],[50.6,0.11,0.03,0],[40,1.6,0.04,1.3]];
const y=sarki(ezgi,rast);
for (const ay of ['kaba','orta','ince']) {
  const {notlar}=C.notala(C.analizEt(y,sr,rast),ay);
  console.log(`[${ay}] `+notlar.map(n=>`${n.k.toFixed(1)}${n.gecis?'(geçiş)':''}[${(n.t1-n.t0).toFixed(2)}]${n.suslemeler.length?'{'+n.suslemeler.map(s=>s.k.toFixed(1)).join(',')+'}':''}`).join(' → '));
}
