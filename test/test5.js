// Gırtlak sesi: perde aynı kalırken periyot ikiye/üçe katlanır (her 2. ya da 3. dalga zayıf) + perdesi okunamayan pürüzlü bölüm
const C=require('../kaynak/core.js'); const sr=44100; let seed=9; const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const rast=196;
function ses(parca){ const tot=parca.reduce((a,p)=>a+p.d,0),N=Math.round(tot*sr),y=new Float32Array(N); let ph=0,cyc=0,acc=0,pi=0;
  for(let i=0;i<N;i++){ const t=i/sr; while(pi<parca.length-1&&t>=acc+parca[pi].d){acc+=parca[pi].d;pi++;} const p=parca[pi];
    const f=C.kToHz(p.k,rast); const dph=2*Math.PI*f/sr; ph+=dph; if(ph>2*Math.PI){ph-=2*Math.PI;cyc++;}
    let a=1; if(p.tip==='2x') a=cyc%2?0.45:1; if(p.tip==='3x') a=cyc%3?0.5:1;
    let s=0; for(let h=1;h<=12;h++) s+=(Math.exp(-(((h*f-650)/300)**2))+0.25/h)*Math.sin(h*ph);
    if(p.tip==='puruz') s=s*(0.6+0.8*rnd())+0.8*(rnd()-0.5);
    y[i]=0.15*a*s*Math.min(1,t/0.05,(tot-t)/0.05); }
  return y; }
for (const tip of ['2x','3x','puruz']) {
  const y=ses([{k:48,d:0.6},{k:40,d:0.5,tip},{k:40,d:0.8}]);
  const {notlar,ip}=C.notala(C.analizEt(y,sr,rast));
  const kop=ip.filter((p,i)=>i>5&&i<ip.length-5&&p.k==null).length, tah=ip.filter(p=>p.tahmini).length;
  console.log(`${tip}: ${notlar.map(n=>n.k.toFixed(1)+'('+(n.t1-n.t0).toFixed(2)+')').join(' ')} | kopuk kare ${kop}, tahmini ${tah}`);
}
