// Vibratolu, kesintisiz (legato) şarkı sesi testi + eski testlerin notala ile tekrarı
const C=require('../kaynak/core.js'); const sr=44100;
let seed=11; const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648; const gauss=()=>{let u=0;for(let i=0;i<6;i++)u+=rnd();return u-3;};
// kesintisiz ses: perde dizisi + vibrato + 60 ms kaydırmalar
function sarki(notalar, rast, vibHz=5.8, vibKoma=1.3){ // notalar: [[k, sure]]
  const tot=notalar.reduce((a,n)=>a+n[1],0), N=Math.round(tot*sr), y=new Float32Array(N); let ph=0, t0=0, idx=0;
  const kAt=t=>{ let acc=0; for(let i=0;i<notalar.length;i++){ const [k,d]=notalar[i]; if(t<acc+d){ const prev=i?notalar[i-1][0]:k; const gl=0.06; return (t-acc<gl)? prev+(k-prev)*(t-acc)/gl : k; } acc+=d;} return notalar.at(-1)[0]; };
  for(let i=0;i<N;i++){ const t=i/sr; const k=kAt(t)+vibKoma*Math.sin(2*Math.PI*vibHz*t)*Math.min(1,t/0.3); const f=C.kToHz(k,rast); ph+=2*Math.PI*f/sr;
    let s=0; for(let h=1;h<=12;h++){ const fh=h*f; s+=(Math.exp(-(((fh-650)/300)**2))+0.5*Math.exp(-(((fh-1100)/350)**2))+0.25/h)*Math.sin(h*ph);} y[i]=0.15*s*Math.min(1,t/0.05,(tot-t)/0.05)+0.003*gauss(); }
  return y; }
const rast=196;
// Kâni Karaca tarzı Sabâ: Dügâh ~40, Segâh ~46, Çârgâh ~52.8, Hicaz ~59
const ezgi=[[40,0.7],[46,0.5],[52.8,0.6],[59,0.8],[52.8,0.5],[46,0.6],[40,1.2]];
const y=sarki(ezgi,rast);
for(const ay of ['kaba','orta','ince']){
  const {notlar,ip}=C.notala(C.analizEt(y,sr,rast),ay);
  const ses=ip.filter(p=>p.k!=null).length, top=ip.length;
  const kapsama=notlar.reduce((a,n)=>a+(n.t1-n.t0),0);
  console.log(`[${ay}] ${notlar.length} nota (beklenen ${ezgi.length}), ip kapsaması %${(100*ses/top).toFixed(0)}, nota kapsaması ${kapsama.toFixed(2)}/${(ezgi.reduce((a,n)=>a+n[1],0)).toFixed(2)} sn`);
  console.log('   '+notlar.map(n=>`${n.k.toFixed(1)}${n.vib?`~${n.vib.hz.toFixed(1)}Hz±${n.vib.genlik.toFixed(1)}`:''}${n.susleme?'(s)':''}`).join('  '));
}
const {notlar}=C.notala(C.analizEt(y,sr,rast),'orta');
const pr=C.profilUygula(notlar, C.MAKAMLAR.find(m=>m.id==='saba').dizi);
console.log('\nProfil (Sabâ):', pr.profil.map(p=>`${p.perde.ad} ${p.k.toFixed(1)} (AEU ${p.aeuK}, ${p.fark>=0?'+':''}${p.fark.toFixed(1)})`).join(' | '));
console.log('Adlar:', notlar.map(n=>n.perdeD.ad).join(' → '));
const pr2=C.profilUygula(notlar, null);
console.log('Profil (serbest):', pr2.profil.map(p=>`${p.perde.ad} ${p.k.toFixed(1)}`).join(' | '));
