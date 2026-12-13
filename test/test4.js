// Kâni Karaca tarzı: titreme, kaydırmalar, iniş/çıkış Segâh farkı, yapay oktav hataları
const C=require('../kaynak/core.js'); const sr=44100;
let seed=5; const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648; const gauss=()=>{let u=0;for(let i=0;i<6;i++)u+=rnd();return u-3;};
function sarki(n, rast){ // n: [k, sure, kaydirma, vibKoma]
  const tot=n.reduce((a,x)=>a+x[1],0), N=Math.round(tot*sr), y=new Float32Array(N); let ph=0;
  const bas=[]; let acc=0; for(const x of n){bas.push(acc); acc+=x[1];}
  let idx=0;
  for(let i=0;i<N;i++){ const t=i/sr; while(idx<n.length-1 && t>=bas[idx+1]) idx++;
    const [k,d,gl,vk]=n[idx], prev=idx?n[idx-1][0]:k, tt=t-bas[idx];
    let kk = tt<gl ? prev+(k-prev)*tt/gl : k; kk += (vk||0)*Math.sin(2*Math.PI*5.8*t);
    const f=C.kToHz(kk,rast); ph+=2*Math.PI*f/sr; let s=0;
    for(let h=1;h<=12;h++){const fh=h*f; s+=(Math.exp(-(((fh-650)/300)**2))+0.5*Math.exp(-(((fh-1100)/350)**2))+0.25/h)*Math.sin(h*ph);}
    y[i]=0.15*s*Math.min(1,t/0.05,(tot-t)/0.05)+0.003*gauss(); }
  return y; }
const rast=196;
const ezgi=[[40,0.8,0.05,1.2],[48,0.5,0.06,1.0],[53,0.6,0.06,1.2],[59,0.8,0.06,1.2],[53,0.5,0.06,1.0],
  // titreme Dügâh–Segâh (hızlı gidip gelme)
  [45.5,0.5,0.06,1.0],[40,0.10,0.03,0],[45.5,0.10,0.03,0],[40,0.10,0.03,0],[45.5,0.10,0.03,0],[40,0.10,0.03,0],[45.5,0.10,0.03,0],
  [40,0.9,0.05,1.2],[48,0.5,0.06,1.0],[53,0.7,0.06,1.2],[45.5,0.5,0.08,1.0],[40,1.4,0.06,1.3]];
const y=sarki(ezgi,rast);
let kar=C.analizEt(y,sr,rast);
// yapay oktav hataları: 3 yerde 8–12 karelik pes oktav
for(const [a,len] of [[90,8],[260,12],[700,10]]) for(let i=a;i<a+len;i++) if(kar[i].k!=null) kar[i]={...kar[i],k:kar[i].k-53};
const {notlar,ip}=C.notala(kar,'orta');
const pr=C.profilUygula(notlar, C.MAKAMLAR.find(m=>m.id==='saba').dizi);
console.log(notlar.map(n=>`${n.perdeD.ad}${n.titreme?`↔${n.titreme.perdeD.ad}×${n.titreme.n}`:''}${n.susleme?'(s)':''}${n.yon?(n.yon==='cikis'?'↑':'↓'):''}`).join(' '));
console.log('ip oktav dışı kare:', ip.filter(p=>p.k!=null&&p.k<30).length);
console.log('dizi:', pr.dizi.map(d=>`${d.perde.ad} ${d.k.toFixed(1)} (↑${d.cikis?d.cikis.k.toFixed(1):'-'} ↓${d.inis?d.inis.k.toFixed(1):'-'})`).join(' | '));
// şüpheli: oktavla açıklanamayan 0,25 sn'lik pes parça (gırtlak sesi benzeri) + bağlam
let kar2=C.analizEt(y,sr,rast); for(let i=520;i<545;i++) if(kar2[i].k!=null) kar2[i]={...kar2[i],k:-20};
const r2=C.notala(kar2,'orta'); const p2=C.profilUygula(r2.notlar,C.MAKAMLAR.find(m=>m.id==='saba').dizi);
console.log('şüpheli:', r2.notlar.filter(n=>n.supheli).map(n=>`${n.t0.toFixed(2)} ${n.kd.toFixed(1)}`).join(', '), '| dizi satırı:', p2.dizi.map(d=>d.perde.ad).join(','));
console.log('bağlam:', p2.dizi.map(d=>d.perde.ad+': '+d.baglam.map(b=>`→${b.hedef.ad} ${b.k.toFixed(1)}(${b.n})`).join(' ')).join(' | '));
console.log('titreme merkez:', r2.notlar.filter(n=>n.titreme).map(n=>n.titreme.merkez?n.titreme.merkez.perde.ad:'trill '+n.perdeD.ad+'↔'+n.titreme.perdeD.ad).join(','));
