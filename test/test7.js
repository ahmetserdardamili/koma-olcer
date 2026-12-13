const C=require('../kaynak/core.js');
// test4'teki süslemeli ezgi: ana notalar kesintisiz mi, süslemeler doğru ev sahibinde mi
const {y,sr,rast}=require('./t4lib.js');
for (const ay of ['kaba','orta','ince']) {
  const {notlar}=C.notala(C.analizEt(y,sr,rast),ay); C.profilUygula(notlar,C.MAKAMLAR.find(m=>m.id==='saba').dizi);
  let bos=0; for(let i=1;i<notlar.length;i++) bos=Math.max(bos,notlar[i].t0-notlar[i-1].t1);
  console.log(`[${ay}] ${notlar.length} ana nota, en büyük boşluk ${bos.toFixed(3)} sn, en kısa ${Math.min(...notlar.map(n=>n.t1-n.t0)).toFixed(2)} sn`);
  console.log('   '+notlar.map(n=>`${n.perdeD.ad}(${(n.t1-n.t0).toFixed(2)})${n.suslemeler.length?'['+n.suslemeler.map(s=>s.titreme?'tit:'+s.perdeD.ad+'↔'+s.titreme.perdeD.ad:s.perdeD.ad).join(',')+']':''}`).join(' '));
}
