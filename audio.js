// Semua bunyi dijana terus oleh Web Audio, tiada fail bunyi.
class Bunyi{
 constructor(ctx){this.c=ctx||null;this.on=true;this.tahap=0;this.dunia=0;this.rupa=0;this.live=false}
 mula(){ // mesti dipanggil dari sentuhan pemain
  if(!this.c){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;this.c=new A()}
  if(this.c.state=='suspended')this.c.resume().catch(()=>{});
  if(this.m)return;const c=this.c;
  this.m=c.createGain();this.m.gain.value=this.on?.9:0;const cp=c.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=6;this.m.connect(cp);cp.connect(c.destination);
  const n=c.sampleRate*2,b=this.nb=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
  const rl=c.sampleRate*2.4|0,ir=c.createBuffer(2,rl,c.sampleRate);for(let k=0;k<2;k++){const q=ir.getChannelData(k);for(let i=0;i<rl;i++)q[i]=(Math.random()*2-1)*Math.pow(1-i/rl,3)}
  this.rv=c.createConvolver();this.rv.buffer=ir;const rg=c.createGain();rg.gain.value=.55;this.rv.connect(rg);rg.connect(this.m)}
 senyap(v){this.on=!v;if(this.m)this.m.gain.setTargetAtTime(v?0:.9,this.c.currentTime,.03)}
 tidur(){this.c&&this.c.suspend&&this.c.suspend().catch(()=>{})}
 bangun(){this.c&&this.c.resume&&this.c.resume().catch(()=>{})}
 out(vol,wet=0,pan=0){const c=this.c,g=c.createGain();g.gain.value=vol;let o=g;if(pan&&c.createStereoPanner){o=c.createStereoPanner();o.pan.value=pan;g.connect(o)}o.connect(this.m);if(wet){const w=c.createGain();w.gain.value=wet;o.connect(w);w.connect(this.rv)}return g}
 nada(f,t,len,vol,{type='sine',to=0,wet=0,pan=0,at=.005}={}){if(!this.m)return;const c=this.c,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(1,t+at);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g);g.connect(this.out(vol,wet,pan));o.start(t);o.stop(t+len+.02)}
 desis(t,len,vol,{f=1000,to=0,q=1,type='bandpass',wet=0,pan=0,at=.005}={}){if(!this.m)return;const c=this.c,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=this.nb;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(1,t+at);g.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(b);b.connect(g);g.connect(this.out(vol,wet,pan));s.start(t,Math.random());s.stop(t+len+.02)}
 // ---- suasana: dengung kuil, angin, peti muzik sumbang
 suasana(){if(!this.m||this.live)return;this.live=true;const c=this.c,t=c.currentTime;this.am=c.createGain();this.am.gain.setValueAtTime(.0001,t);this.am.gain.linearRampToValueAtTime(1,t+2);this.am.connect(this.m);this.src=[];
  const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=320;const dg=c.createGain();dg.gain.value=.085;lp.connect(dg);dg.connect(this.am);
  for(const f of[[55,55.7,82.2,110.9],[49,49.8,73.6,103.8],[46.2,46.9,69.3,97.9],[41.2,42,58.3,87.3]][this.tahap]){const o=c.createOscillator();o.type='sawtooth';o.frequency.value=f;o.connect(lp);o.start();this.src.push(o)}
  const w=c.createBufferSource(),bp=c.createBiquadFilter(),wg=c.createGain(),l=c.createOscillator(),lg=c.createGain();w.buffer=this.nb;w.loop=true;bp.type='bandpass';bp.Q.value=5;bp.frequency.value=520;wg.gain.value=.17;l.frequency.value=.13;lg.gain.value=260;l.connect(lg);lg.connect(bp.frequency);w.connect(bp);bp.connect(wg);wg.connect(this.am);w.start();l.start();this.src.push(w,l);
  this.nx=t+1.2;this.ni=0;this.fx=t+3}
 henti(){if(!this.live)return;this.live=false;const t=this.c.currentTime;this.am.gain.cancelScheduledValues(t);this.am.gain.setTargetAtTime(0,t,.25);for(const s of this.src)s.stop(t+1.5)}
 // dipanggil setiap bingkai; menjadual peti muzik dan bunyi rawak
 detik(gila){if(!this.live)return;const t=this.c.currentTime;
  const N=[[69,0,76,75,72,0,71,0,69,72,68,0,64,0,0,0,69,0,77,76,72,0,70,0,71,68,69,0,57,0,0,0], // kuil
   [64,0,67,0,71,70,0,67,64,0,63,0,59,0,0,0,64,0,67,0,72,71,0,67,66,63,64,0,52,0,0,0],            // hutan
   [62,0,0,65,69,0,68,0,0,65,62,0,0,57,0,0,62,0,0,65,70,0,69,0,0,64,61,0,62,0,0,0],               // laut, irama ombak
   [72,68,0,72,68,0,73,72,68,65,0,0,67,0,0,0,72,68,0,72,68,0,75,73,71,67,0,0,68,0,0,0]][this.dunia]; // sekolah, macam lagu budak
  if(this.nx<t-1)this.nx=t;
  while(this.nx<t+.15){const n=N[this.ni++%N.length];if(n){const f=440*Math.pow(2,(n-69-[0,2,3,5][this.tahap]+(Math.random()-.5)*.35)/12);this.nada(f*2,this.nx,1.3,.045,{wet:.9});this.nada(f*4.02,this.nx,.5,.014,{wet:.7})}this.nx+=[.31,.29,.27,.23][this.tahap]}
  if(t>this.fx){this.fx=t+(2.5+Math.random()*4)*[1,.85,.75,.6][this.tahap];const p=Math.random()*1.6-.8,r=Math.random();
   // bunyi khas level: 2 rantai diseret, 3 lolongan dan tulang, 4 ngauman Raja Hantu
   if(this.dunia&&Math.random()<.5){const q=Math.random();
    if(this.dunia==1)q<.4?this.hantuBurung(p):q<.75?this.cengkerik(p):this.lolong(p);
    else if(this.dunia==2)q<.5?this.ombak(p):q<.8?this.locengKapal(p):this.keriut(p);
    else q<.4?this.ketuk(p):q<.7?this.kapur(p):this.locengSekolah(p);
    if(this.tahap==3&&Math.random()<.35)this.ngaum(.5,p)}
   else if((this.rupa||this.tahap==3)&&Math.random()<.45){if(this.rupa==1)this.rantai(p);else if(this.rupa==2)Math.random()<.5?this.lolong(p):this.tulang(p);else this.ngaum(.55,p)}
   else if(r<.3)for(let i=0;i<3;i++)this.nada(1300+Math.random()*500,t+i*.42,.12,.07,{to:700,wet:1,pan:p});       // titisan air
   else if(r<.5)this.rantai(p);
   else if(r<.68)this.keriut(p);else if(r<.86)this.bisik(p);else this.gelak(gila?.32:.2,p,gila)}}
 rantai(p=0){if(!this.m)return;const t=this.c.currentTime;for(let i=0;i<11;i++)this.nada(1900+Math.random()*2200,t+i*.075+Math.random()*.03,.1,.14,{type:'square',wet:.5,pan:p})}
 tulang(p=0){if(!this.m)return;const t=this.c.currentTime;for(let i=0;i<9;i++)this.nada(620+Math.random()*700,t+i*.09+Math.random()*.03,.05,.16,{type:'triangle',to:420,wet:.4,pan:p})}
 hantuBurung(p=0){if(!this.m)return;const t=this.c.currentTime;for(const[d,l]of[[0,.25],[.42,.14],[.6,.5]])this.nada(390,t+d,l,.2,{to:330,wet:.9,pan:p,at:.05})}
 cengkerik(p=0){if(!this.m)return;const t=this.c.currentTime;for(let k=0;k<4;k++)for(let i=0;i<5;i++)this.nada(4300,t+k*.45+i*.045,.035,.16,{type:'triangle',wet:.3,pan:p})}
 ombak(p=0){if(!this.m)return;this.desis(this.c.currentTime,3,.45,{f:350,to:1100,q:.5,wet:.4,pan:p*.6,at:1.3})}
 locengKapal(p=0){if(!this.m)return;const t=this.c.currentTime;for(const d of[0,.5])for(const[f,v]of[[830,.13],[1246,.07],[2230,.04]])this.nada(f,t+d,1.8,v,{wet:.8,pan:p})}
 ketuk(p=0){if(!this.m)return;const t=this.c.currentTime;for(const d of[0,.32,.64]){this.nada(150,t+d,.12,.5,{to:70,wet:.6,pan:p});this.desis(t+d,.05,.25,{f:900,q:1,wet:.5,pan:p})}}
 kapur(p=0){if(!this.m)return;const t=this.c.currentTime;for(const[d,l]of[[0,.18],[.25,.12],[.42,.3]])this.nada(2300,t+d,l,.1,{type:'sawtooth',to:2750,wet:.4,pan:p,at:.03})}
 locengSekolah(p=0){if(!this.m)return;const t=this.c.currentTime;for(let i=0;i<14;i++)this.nada(i&1?1480:1660,t+i*.06,.12,.06,{type:'triangle',wet:1,pan:p})}
 lolong(p=0){if(!this.m)return;const c=this.c,t=c.currentTime,o=c.createOscillator(),g=c.createGain(),l=c.createOscillator(),k=c.createGain();o.type='triangle';o.frequency.setValueAtTime(260,t);o.frequency.exponentialRampToValueAtTime(520,t+.6);o.frequency.setValueAtTime(520,t+1.2);o.frequency.exponentialRampToValueAtTime(300,t+2.2);l.frequency.value=5.5;k.gain.value=9;l.connect(k);k.connect(o.frequency);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(1,t+.4);g.gain.linearRampToValueAtTime(.8,t+1.3);g.gain.linearRampToValueAtTime(.0001,t+2.3);o.connect(g);g.connect(this.out(.13,1,p));o.start(t);l.start(t);o.stop(t+2.35);l.stop(t+2.35)}
 ngaum(vol=.6,p=0){if(!this.m)return;const c=this.c,t=c.currentTime,o=c.createOscillator(),b=c.createBiquadFilter(),g=c.createGain(),l=c.createOscillator(),k=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(95,t);o.frequency.exponentialRampToValueAtTime(48,t+1.5);l.type='square';l.frequency.value=23;k.gain.value=22;l.connect(k);k.connect(o.frequency);b.type='bandpass';b.Q.value=2;b.frequency.setValueAtTime(350,t);b.frequency.linearRampToValueAtTime(900,t+.5);b.frequency.linearRampToValueAtTime(250,t+1.5);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(1,t+.15);g.gain.linearRampToValueAtTime(.0001,t+1.6);o.connect(b);b.connect(g);g.connect(this.out(vol,.8,p));o.start(t);l.start(t);o.stop(t+1.65);l.stop(t+1.65);this.desis(t,1.4,vol*.5,{f:500,to:180,q:1,wet:.6,at:.2})}
 keriut(p=0){if(!this.m)return;const c=this.c,t=c.currentTime,o=c.createOscillator(),b=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(70,t);for(let i=1;i<9;i++)o.frequency.linearRampToValueAtTime(60+Math.random()*90,t+i*.13);b.type='bandpass';b.Q.value=7;b.frequency.setValueAtTime(700,t);b.frequency.linearRampToValueAtTime(1500,t+1.1);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(1,t+.2);g.gain.linearRampToValueAtTime(.0001,t+1.2);o.connect(b);b.connect(g);g.connect(this.out(.6,.6,p));o.start(t);o.stop(t+1.25)}
 bisik(p=0){if(!this.m)return;const t=this.c.currentTime;for(let i=0;i<6;i++){const a=t+i*.2+Math.random()*.05;this.desis(a,.19,.7,{f:[900,2300,1500,3000,1100,1900][i],to:[1600,1200,2600,1500,2100,800][i],q:4,wet:.8,pan:p,at:.05})}}
 // gelak hantu: suara gergaji melalui formant vokal "a"/"i"
 gelak(vol=.5,p=0,jahat=true){if(!this.m)return;const c=this.c,t=c.currentTime+.02,n=jahat?8:6,f0=jahat?250:390,V=jahat?[760,1180,2600]:[420,2000,2800],out=this.out(vol,.9,p);
  for(let i=0;i<n;i++){const a=t+i*(jahat?.2:.15)+(i>n-3?.05*(i-n+3):0),len=i==n-1?.5:.15,f=f0*(1.18-i*.055)*(1+Math.random()*.05);
   const o=c.createOscillator(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f*1.15,a);o.frequency.exponentialRampToValueAtTime(f*.72,a+len);
   g.gain.setValueAtTime(.0001,a);g.gain.linearRampToValueAtTime(1,a+.025);g.gain.exponentialRampToValueAtTime(.001,a+len);
   V.forEach((q,k)=>{const b=c.createBiquadFilter(),h=c.createGain();b.type='bandpass';b.frequency.value=q;b.Q.value=7;h.gain.value=[2.2,1.4,.6][k];o.connect(b);b.connect(h);h.connect(g)});g.connect(out);o.start(a);o.stop(a+len+.02);
   this.desis(a-.02<t?t:a-.02,.07,vol*.22,{f:1500,q:1,wet:.5,pan:p})}}
 // ---- bunyi permainan
 degup(k){if(!this.m)return;const t=this.c.currentTime,v=.35+.5*k;for(const[d,a]of[[0,1],[.15,.7]]){this.nada(125,t+d,.17,v*a,{to:46});this.nada(210,t+d,.07,v*a*.3,{type:'triangle',to:80})}}
 tapak(i){if(!this.m)return;this.desis(this.c.currentTime,.06,.1,{f:i&1?520:640,q:1.2,pan:i&1?.15:-.15})}
 tekan(){if(!this.m)return;this.nada(520,this.c.currentTime,.09,.16,{type:'triangle',to:700})}
 boost(){if(!this.m)return;const t=this.c.currentTime;this.desis(t,.75,.5,{f:350,to:2600,q:.9,at:.25});this.nada(180,t,.5,.12,{type:'triangle',to:620})}
 soalan(){if(!this.m)return;const t=this.c.currentTime;this.nada(220,t,1.2,.2,{wet:.7});this.nada(311,t,1.2,.12,{wet:.7})}
 betul(s=0){if(!this.m)return;const t=this.c.currentTime,k=Math.pow(2,Math.min(s,5)/12);[659,831,988,1319].forEach((f,i)=>{this.nada(f*k,t+i*.075,.55,.2,{wet:.35});this.nada(f*2*k,t+i*.075,.3,.05,{wet:.3})})}
 langgar(){if(!this.m)return;const t=this.c.currentTime;this.desis(t,.5,1.5,{f:900,to:120,q:.6,type:'lowpass'});this.nada(110,t,.4,.6,{to:38});for(let i=0;i<6;i++)this.desis(t+.08+i*.07,.06,.22,{f:900+Math.random()*1800,q:4,pan:Math.random()-.5});this.nada(233,t+.05,.8,.09,{type:'sawtooth',to:196,wet:.6});this.nada(247,t+.05,.8,.09,{type:'sawtooth',to:207,wet:.6})}
 jatuh(){if(!this.m)return;const t=this.c.currentTime;this.nada(900,t,1.5,.26,{type:'triangle',to:90,wet:.6});this.desis(t,1.4,.3,{f:2500,to:200,q:.8,wet:.4});this.nada(70,t+1.4,.5,.7,{to:32,wet:.5})}
 terkejut(gila){if(!this.m)return;const t=this.c.currentTime;if(gila){for(const f of[620,667,911,1240])this.nada(f,t,1,.11,{type:'sawtooth',to:f*.62,wet:.5});this.desis(t,.8,.4,{f:3200,to:900,q:.8,wet:.4})}else this.nada(200,t,.5,.25,{type:'triangle',to:420,wet:.5})}
 menang(){if(!this.m)return;const t=this.c.currentTime;[523,659,784,1047,784,1047,1319].forEach((f,i)=>{this.nada(f,t+i*.13,i==6?1.4:.35,.2,{type:'triangle',wet:.4});this.nada(f/2,t+i*.13,.4,.12,{type:'triangle'})})}
}
