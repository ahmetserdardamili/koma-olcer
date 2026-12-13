// Sözlü okuma: notalar arasında ünsüz (100–300 ms nefesli gürültü, şiddet düşer ama ses kesilmez) ve yumuşak başlangıç
const C=require('../kaynak/core.js'); const sr=44100; let seed=3; const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const rast=196;
function okuma(p){ const tot=p.reduce((a,x)=>a+x.d,0),N=Math.round(tot*sr),y=new Float32Array(N); let ph=0,acc=0,pi=0,lp=0;
  for(let i=0;i<N;i++){ const t=i/sr; while(pi<p.length-1&&t>=acc+p[pi].d){acc+=p[pi].d;pi++;} const x=p[pi], tt=t-acc;
    let v;
    if(x.unsuz){ lp=0.6*lp+0.4*(rnd()-0.5); v=0.06*lp; }
    else { const f=C.kToHz(x.k+0.8*Math.sin(2*Math.PI*5.5*t),rast); ph+=2*Math.PI*f/sr; let s=0; for(let h=1;h<=12;h++) s+=(Math.exp(-(((h*f-650)/300)**2))+0.25/h)*Math.sin(h*ph);
      const zarf = x.yumusak ? Math.min(1, (tt/x.d)**2*1.5+0.02) : Math.min(1,tt/0.03); v=0.15*s*zarf; }
    y[i]=v*Math.min(1,(tot-t)/0.05); }
  return y; }
const y=okuma([{k:31,d:0.6,yumusak:true},{k:40,d:0.5},{unsuz:1,d:0.15},{k:48,d:0.4},{unsuz:1,d:0.3},{k:53,d:0.5},{unsuz:1,d:0.12},{k:40,d:0.8}]);
const {notlar,ip}=C.notala(C.analizEt(y,sr,rast));
const ilk=ip.findIndex(p=>p.k!=null), son=ip.length-1-[...ip].reverse().findIndex(p=>p.k!=null);
const kop=ip.slice(ilk,son).filter(p=>p.k==null).length;
console.log(`ip ${ip[ilk].t.toFixed(2)}–${ip[son].t.toFixed(2)} sn, aradaki kopuk kare ${kop}, tahmini ${ip.filter(p=>p.tahmini).length}`);
console.log(notlar.map(n=>`${n.k.toFixed(1)}[${n.t0.toFixed(2)}-${n.t1.toFixed(2)}]${n.susleme?'(s)':''}`).join(' '));
