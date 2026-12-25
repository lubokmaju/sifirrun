{
// ===== Tetapan yang senang diubah =====
const J=(a,b)=>a+(Math.random()*(b-a+1)|0); // nombor rawak a hingga b
const DARAB=[
 // masa = saat menjawab untuk soalan 1–5, 6–10, 11–15
 {label:'Sifir 2–5',sifir:[2,3,4,5],masa:[6,5,5],laju:9.6},
 {label:'Sifir 6–9',sifir:[6,7,8,9],masa:[6,5,5],laju:10.4},
 {label:'Sifir 10–12',sifir:[10,11,12],masa:[7,6,6],laju:11.2},
 {label:'10–99 × 1 digit',dua:[[11,29,2,5],[21,59,3,7],[31,99,4,9]],masa:[10,10,12],laju:12}]; // dua = [a min, a maks, b min, b maks]
// jana(r) memberi [a,b] untuk soalan 1–5 (r=0), 6–10 (r=1), 11–15 (r=2). puluh = satu jawapan salah berkongsi digit akhir
const TAMBAH=[
 {label:'Hasil hingga 20',masa:[6,5,5],laju:9.6,jana:r=>[[J(2,6),J(1,5)],[J(3,9),J(2,9)],[J(6,12),J(4,8)]][r]},
 {label:'2 digit + 1 digit',masa:[7,7,7],laju:10.4,puluh:1,jana:r=>[[J(11,29),J(2,6)],[J(21,69),J(3,9)],[J(31,99),J(5,9)]][r]},
 {label:'2 digit + 2 digit',masa:[9,9,10],laju:11.2,puluh:1,jana:r=>[[J(11,39),J(11,29)],[J(21,69),J(12,49)],[J(35,99),J(25,79)]][r]},
 {label:'3 digit',masa:[12,12,14],laju:12,puluh:1,jana:r=>[[J(101,399),J(11,89)],[J(120,599),J(25,199)],[J(250,699),J(120,299)]][r]}];
const TOLAK=[
 {label:'Dalam 20',masa:[6,6,6],laju:9.6,jana:r=>[[J(6,10),J(1,5)],[J(9,15),J(2,7)],[J(11,20),J(3,9)]][r]},
 {label:'2 digit − 1 digit',masa:[8,8,8],laju:10.4,puluh:1,jana:r=>[[J(15,39),J(2,6)],[J(21,79),J(3,9)],[J(31,99),J(5,9)]][r]},
 {label:'2 digit − 2 digit',masa:[10,10,11],laju:11.2,puluh:1,jana:r=>[[J(30,69),J(11,25)],[J(45,89),J(15,39)],[J(60,99),J(25,58)]][r]},
 {label:'3 digit',masa:[13,13,15],laju:12,puluh:1,jana:r=>[[J(120,399),J(11,89)],[J(200,699),J(25,149)],[J(400,999),J(120,399)]][r]}];
const bagi=(d,q)=>[d*q,d]; // sentiasa habis dibahagi
const BAHAGI=[
 {label:'Bahagi 2–5',masa:[7,6,6],laju:9.6,jana:r=>bagi(J(2,5),[J(2,6),J(3,9),J(6,12)][r])},
 {label:'Bahagi 6–9',masa:[7,7,7],laju:10.4,jana:r=>bagi(J(6,9),[J(2,6),J(3,9),J(6,12)][r])},
 {label:'Bahagi 10–12',masa:[7,7,7],laju:11.2,jana:r=>bagi(J(10,12),[J(2,6),J(3,9),J(6,12)][r])},
 {label:'2–3 digit ÷ 1 digit',masa:[12,12,14],laju:12,puluh:1,jana:r=>bagi(...[[J(2,5),J(11,19)],[J(3,7),J(12,25)],[J(4,9),J(14,49)]][r])}];
const OP=[
 {nama:'Sifir',t:'×',level:DARAB,juara:'Kau raja sifir!'},
 {nama:'Tambah',t:'+',level:TAMBAH,juara:'Kau raja tambah!'},
 {nama:'Tolak',t:'−',level:TOLAK,juara:'Kau raja tolak!'},
 {nama:'Bahagi',t:'÷',level:BAHAGI,juara:'Kau raja bahagi!'}];
const kira=(a,b,op)=>[a*b,a+b,a-b,a/b][op];
// Rupa setiap level: 4 untuk sifir (kuil), kemudian 4 hutan, 4 laut, 4 sekolah. m menukar warna asas level 1 kepada warna level itu
const TEMA=[
 {langit:['#1d0e2a','#7c3f6b'],bulan:['#f3e8d3','#dccbb3'],jauh:['#38203f','#4a2850'],bawah:['#46264e','#1a0d1f'],kabus:[70,38,78],api:['#ff8a2b','#ffe08a','255,140,50'],zarah:'#ffb65c',m:{}},
 {langit:['#07191d','#2f6a63'],bulan:['#cfe6d2','#a9c9b4'],jauh:['#133238','#1b4447'],bawah:['#1d4a4a','#08171a'],kabus:[30,68,68],api:['#3fd6b0','#d8fff0','70,230,190'],zarah:'#8ff0d0',
  m:{'#8a6a74':'#5f7a76','#785964':'#506a67','#553a48':'#2c4344','#a5868a':'#86a39b','#7d5c68':'#54706c','#4c3342':'#22383a','#6a4b59':'#3d5754','#a07f7c':'#7f9a90','#7b5a62':'#56706a','#6b4c58':'#3c5552','#3a2230':'#16282a'}},
 {langit:['#120f26','#5a5a86'],bulan:['#f0e2a8','#d3c17f'],jauh:['#242442','#2e2d50'],bawah:['#2b3a3a','#101a1a'],kabus:[64,64,98],api:['#8be05a','#efffc4','150,240,100'],zarah:'#c6f59a',
  m:{'#8a6a74':'#76748a','#785964':'#666479','#553a48':'#3c3a50','#a5868a':'#9997ad','#7d5c68':'#6f6d84','#4c3342':'#34324a','#6a4b59':'#4e4c63','#a07f7c':'#9290a6','#7b5a62':'#6a6880','#6b4c58':'#4a485f','#3a2230':'#222034'}},
 {langit:['#1a0508','#9c2a1c'],bulan:['#ff9c5a','#e2743c'],jauh:['#3a0d10','#2a090d'],bawah:['#ff8a2b','#8e1c10'],kabus:[120,34,24],api:['#ff4a2b','#ffd45e','255,80,40'],zarah:'#ff9a4a',
  m:{'#8a6a74':'#5b434a','#785964':'#4a353c','#553a48':'#2d1c22','#a5868a':'#8a5f5c','#7d5c68':'#4d3239','#4c3342':'#281519','#6a4b59':'#331d23','#a07f7c':'#7d5654','#7b5a62':'#593a3c','#6b4c58':'#3a2227','#3a2230':'#1c0c10'}}];
// tema ringkas untuk dunia baru: warna lantai (l) dan batu/bingkai (b) dijadikan peta warna m
const gelap=(h,k)=>'#'+[1,3,5].map(i=>Math.min(255,parseInt(h.substr(i,2),16)*k|0).toString(16).padStart(2,'0')).join('');
const buatTema=(langit,bulan,jauh,bawah,kabus,api,l,b,jin,raja,lain)=>TEMA.push(Object.assign({langit,bulan:[bulan,gelap(bulan,.86)],jauh,bawah,kabus,api,zarah:api[0],jin,raja,
 m:{'#8a6a74':l,'#785964':gelap(l,.86),'#553a48':gelap(b,.62),'#a5868a':gelap(b,1.3),'#7d5c68':b,'#4c3342':gelap(b,.5),'#6a4b59':gelap(b,.8),'#a07f7c':gelap(b,1.25),'#7b5a62':b,'#6b4c58':gelap(b,.75),'#3a2230':gelap(b,.35)}},lain));
// Hutan (tambah): r = warna rumput, p = warna pokok
buatTema(['#06140f','#3d6b3a'],'#f0f3c4',['#0f2a1c','#143524'],['#1d3a22','#0a1710'],[30,58,36],['#7df0c0','#e8fff2','120,240,190'],'#7a6247','#5f6b46',0,7,{r:['#2f5230','#294a2b'],p:'#3a2c22'});
buatTema(['#0a0f1c','#566a86'],'#e6eef6',['#1c2738','#263448'],['#2c3a48','#101722'],[74,90,112],['#b88cff','#f2e6ff','180,130,255'],'#6a6660','#5c6470',0,7,{r:['#34454a','#2d3d42'],p:'#2b2a33'});
buatTema(['#2a0f1c','#d9702e'],'#ffe2a0',['#4a1c1c','#5e2620'],['#6a3418','#241008'],[142,72,38],['#ffb02e','#fff0b0','255,170,50'],'#8a5c3a','#7a5236',4,7,{r:['#7a5a26','#6c4f22'],p:'#40221a'});
buatTema(['#0b0416','#5a1f6e'],'#c8ff8a',['#210b30','#2c1040'],['#2a1238','#0c0514'],[62,24,80],['#a6ff3d','#f1ffd0','160,255,70'],'#5a4a5c','#5c4470',4,7,{r:['#2f3a2a','#283225'],p:'#241630'});
// Laut (tolak): r = warna air
buatTema(['#0a1a2c','#7fa3b3'],'#f4f8f0',['#3a5a6e','#2b4759'],['#46707f','#0e2230'],[112,146,160],['#ffd27a','#fff6d8','255,210,120'],'#8d7355','#6b5a48',0,5,{r:['#2f5a6b','#294f60']});
buatTema(['#05100f','#3f5f4a'],'#dfe8b8',['#14302a','#0f2621'],['#234a3e','#071613'],[44,72,58],['#9dffb0','#efffe8','150,255,170'],'#6f6a4c','#575a42',5,5,{r:['#1d4438','#193b31']});
buatTema(['#0a0a2e','#3b4fb0'],'#ffe9f2',['#1a2060','#141a4e'],['#26348a','#0a0d34'],[44,56,130],['#ff8ac2','#ffe6f2','255,130,190'],'#7d6a86','#5d5684',5,5,{r:['#232f80','#1e2970']});
buatTema(['#240612','#e05a3a'],'#ffd9a0',['#4e1024','#380a1a'],['#8a2430','#22060e'],[136,42,48],['#ffd45e','#fff4c8','255,210,90'],'#75503e','#5e3a34',5,5,{r:['#6a1a2a','#5c1624']});
// Sekolah (bahagi): d = dinding, d2 = separuh bawah dinding, s = siling
buatTema(['#0a1220','#16243a'],'#dfe9f6',['#101a2a','#0c1420'],['#142030','#080d16'],[26,38,58],['#cfe6ff','#ffffff','190,220,255'],'#7f8c98','#56687c',0,6,{d:'#4a6076',d2:'#30445a',s:'#2a3848'});
buatTema(['#04140e','#0f2c20'],'#dfffe8',['#0a2018','#081a13'],['#0e281d','#04100b'],[16,52,38],['#58ffa0','#e8fff0','90,255,160'],'#7d9486','#4c6e60',6,6,{d:'#3f6455',d2:'#274539',s:'#1f352c'});
buatTema(['#1a0f08','#3a2412'],'#ffe6b8',['#241509','#1c1007'],['#2c1a0c','#100803'],[56,34,18],['#ffbe5c','#fff0cc','255,190,90'],'#8a6a48','#74502f',1,6,{d:'#5c3c22',d2:'#3e2614',s:'#33200f'});
buatTema(['#17040a','#3a0c18'],'#ffd0c8',['#24060e','#1c040a'],['#2c0810','#0e0204'],[58,12,24],['#ff5a5a','#ffe0d0','255,90,90'],'#5c4a50','#7a5a34',6,6,{d:'#5a1c2a',d2:'#38101a',s:'#2a0c14'});
TEMA.slice(0,4).forEach((t,i)=>{t.jin=[0,1,2,0][i];t.raja=3});
const NAMA=['Pintu Kuil', 'Lorong Rantai', 'Kubur Lama', 'Takhta Hantu', 'Denai Cendawan', 'Sarang Labah-labah', 'Kebun Labu', 'Pokok Raja', 'Jeti Kabus', 'Kapal Karam', 'Laut Sotong', 'Geladak Kapten', 'Koridor Malam', 'Makmal Sains', 'Perpustakaan Lama', 'Pejabat Pengetua'];
const RAJA=['Raja Hantu','Raja Labu','Kapten Hantu','Pengetua Hantu']; // muncul di Level 4, ikut dunia
let tema=0,T=TEMA[0],dunia=0,tk=0; // dunia: 0 kuil, 1 hutan, 2 laut, 3 sekolah; tk: rupa 0–3 dalam dunia itu
const JUMLAH=15,SIMPANG=5,NYAWA=3; // simpang setiap 5 soalan
// ======================================
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d',{alpha:false}),tenang=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rnd=n=>Math.random()*n|0,pilih=a=>a[rnd(a.length)],kocok=a=>{for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a},had=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),licin=x=>{x=had(x);return x*x*(3-2*x)};
const simpan=Object.assign({av:0,gila:false,senyap:false,terbaik:0,bintang:0,lv:null,pilih:-1,op:0,lain:null,pl:null,beg:[],akhir:-1},(()=>{try{return JSON.parse(localStorage.getItem('lari-sifir'))||{}}catch(e){return{}}})());
const tulis=()=>{try{localStorage.setItem('lari-sifir',JSON.stringify(simpan))}catch(e){}};
// lv = [{t:rekod mata,b:bintang}] setiap level; simpanan versi pertama hanya ada Level 1
// Sifir kekal dalam simpan.lv supaya rekod lama tidak hilang; tambah, tolak dan bahagi dalam simpan.lain
simpan.lv=DARAB.map((_,i)=>Object.assign({t:0,b:0},simpan.lv?simpan.lv[i]:i?null:{t:simpan.terbaik,b:simpan.bintang}));
simpan.lain=[TAMBAH,TOLAK,BAHAGI].map((L,k)=>L.map((_,i)=>Object.assign({t:0,b:0},simpan.lain&&simpan.lain[k]&&simpan.lain[k][i])));
const rek=op=>op?simpan.lain[op-1]:simpan.lv;
const terbuka=(op,i)=>i==0||rek(op)[i-1].b>0; // mesti habiskan level sebelumnya
simpan.pl=OP.map((o,k)=>{const p=simpan.pl?simpan.pl[k]:k?0:simpan.pilih;return o.level[p]&&terbuka(k,p)?p:Math.max(0,o.level.map((_,i)=>terbuka(k,i)).lastIndexOf(true))});
if(!OP[simpan.op])simpan.op=0;
// Dunia rawak setiap kali mula, macam kocok kad: semua 16 keluar dahulu sebelum berulang, dan dua dunia sejenis tidak berturut-turut selagi boleh
function duniaRawak(){let b=(Array.isArray(simpan.beg)?simpan.beg:[]).filter(i=>TEMA[i]);if(!b.length)b=TEMA.map((_,i)=>i);
 const sisa=[0,0,0,0];b.forEach(i=>sisa[i>>2]++);const lain=b.filter(i=>i>>2!=simpan.akhir>>2||simpan.akhir<0),m=Math.max(...lain.map(i=>sisa[i>>2]));
 // utamakan jenis yang paling banyak berbaki supaya giliran tidak tersangkut dengan satu jenis di hujung
 const c=lain.length?lain.filter(i=>sisa[i>>2]>=m-(b.length>8?1:0)):b,t=pilih(c);simpan.beg=b.filter(i=>i!=t);simpan.akhir=t;tulis();return t}
const B=new Bunyi();
let S={mode:'menu'},P=0,jam=0; // S = keadaan larian, P = kedudukan pelari, jam = masa animasi

// ===== Soalan =====
function buatSoalan(i){
 const op=S.op,L=OP[op].level[S.lv],r=i/SIMPANG|0,u=S.ulangan.findIndex(q=>q.bila<=i);
 if(u>=0){const q=S.ulangan.splice(u,1)[0];return isi(q.a,q.b)}
 let a,b,n=0;do{if(L.jana)[a,b]=L.jana(r);else if(L.dua){const d=L.dua[r];a=d[0]+rnd(d[1]-d[0]+1);b=d[2]+rnd(d[3]-d[2]+1)}else{a=pilih(L.sifir);b=[1,3,6][r]+rnd([5,7,7][r])}}while((S.guna.has(a+'x'+b)||L.dua&&a%10==0)&&n++<40);
 return isi(a,b)}
function isi(a,b){const op=S.op,L=OP[op].level[S.lv],j=kira(a,b,op),c=new Set(),isiLagi=v=>{for(const n of kocok(v))if(n>0&&n!=j&&c.size<2)c.add(n)};S.guna.add(a+'x'+b);
 if(L.dua||L.puluh)c.add(j>10?pilih([j-10,j+10]):j+10); // digit akhir sama, jadi tak boleh teka dari digit akhir saja
 isiLagi(op?(op==3?[j+1,j-1,j+2,j-2]:L.puluh?[j+1,j-1,j+2,j-2,j+9,j-9,j+11]:[j+1,j-1,j+2,j-2,j+3]):L.dua?[(a+1)*b,(a-1)*b,a*(b+1),(a/10|0)*b*10+a%10*b%10,j+2,j-2]:[a*(b+1),a*(b-1),(a+1)*b,(a-1)*b,j+1,j-1,j+2,a+b]);
 return{a,b,j,teks:`${a} ${OP[op].t} ${b}`,pil:kocok([j,...c])}}
function soalanBaru(){
 const q=S.q=buatSoalan(S.i);q.simpang=(S.i+1)%SIMPANG==0;q.T=OP[S.op].level[S.lv].masa[S.i/SIMPANG|0];
 S.v=OP[S.op].level[S.lv].laju*(1+S.i*.015);q.jarak=S.v*q.T;q.di=P+q.jarak;q.pilihan=-1;q.buka=0;q.mula=jam;S.fasa='tanya';S.gate=q;
 $('soal').textContent=q.teks+' = ?';$('soal').className=q.teks.length>7?'panjang':'';$('jenis').textContent=q.simpang?'Simpang! Jangan jatuh':'Pilih pintu';$('kad').className=q.simpang?'simpang':'';
 q.pil.forEach((n,k)=>{const b=$('j'+k);b.textContent=n;b.className='';b.disabled=false});$('kad').hidden=$('jawab').hidden=false;$('no').textContent=`Soalan ${S.i+1}/${JUMLAH}`;B.soalan()}
function jawab(k){const q=S.q;if(S.mode!='lari'||S.fasa!='tanya'||q.pilihan>=0)return;q.pilihan=k;q.baki=had((q.di-P)/q.jarak);if(q.di-P>46)q.di=P+45.5; // pintu masih di luar pandangan, jadi boleh didekatkan
 q.pecut=Math.max(S.v*2.2,(q.di-P)/.8);q.tekan=jam;B.tekan();B.boost(); // boost: sampai ke pintu dalam kira-kira 1 saat
 for(let i=0;i<3;i++){$('j'+i).className=i==k?'p':'l';$('j'+i).disabled=true}}
function tanda(t,kelas='',lama=1.4){const e=$('tanda');e.innerHTML=t;e.className='on '+kelas;S.tandaHabis=jam+lama}
function lukisNyawa(baru){$('nyawa').innerHTML=Array.from({length:NYAWA},(_,i)=>`<svg viewBox="0 0 24 24" class="${i<S.nyawa?'':'x'+(baru&&i==S.nyawa?' baru':'')}"><path d="M12 21C5 15 2 12 2 8a5.3 5.3 0 0 1 10-2.5A5.3 5.3 0 0 1 22 8c0 4-3 7-10 13z"/></svg>`).join('');$('nyawa').setAttribute('aria-label',`Nyawa ${S.nyawa}`)}
function selesai(){ // pelari sampai ke pintu atau simpang
 const q=S.q,ok=q.pil[q.pilihan]===q.j,fakta=`${q.teks} = ${q.j}`;S.fasa='rehat';q.ok=ok;q.siap=true;
 q.pil.forEach((n,k)=>{$('j'+k).className=n==q.j?'b':k==q.pilihan?'s':'l';$('j'+k).disabled=true});$('soal').textContent=fakta;
 if(ok){S.rentak++;S.betul++;const m=10+Math.round(q.baki*10)+(S.rentak>=3?5:0);S.mata+=m;$('mata').textContent=S.mata+' mata';tanda(`Betul! +${m}${S.rentak>=3?`<small>${S.rentak} betul berturut-turut</small>`:''}`,'ok',1.1);B.betul(S.rentak-1);S.next=P+(q.simpang?14:8);S.cepat=q.simpang?P+11:0;S.riang=jam+.8}
 else{S.rentak=0;S.salah.set(q.teks,q.j);const kata=q.pilihan<0?'Lambat!':'Salah!';
  if(q.simpang){S.fasa='jatuh';S.t=0;q.runtuh=q.pilihan<0?[0,0,0]:[9,9,9];if(q.pilihan>=0)q.runtuh[q.pilihan]=0;tanda(`${kata}<small>${fakta}</small>`,'',9)}
  else{S.nyawa--;lukisNyawa(true);S.goncang=.5;S.henti=.75;q.pecah=jam;B.langgar();tanda(`${kata} Nyawa −1<small>${fakta}</small>`,'',2);S.next=P+13;
   if(S.i+3<JUMLAH)S.ulangan.push({a:q.a,b:q.b,bila:S.i+3}); // soalan yang salah datang semula
   if(simpan.gila){S.kejut=jam;B.terkejut(true)}setTimeout(()=>S.mode=='lari'&&B.gelak(.5,-.5,simpan.gila),450);
   if(S.nyawa<=0){S.fasa='tangkap';S.t=0}}}}

// ===== Aliran =====
function mula(){const op=simpan.op,lv=simpan.pl[op];B.mula();B.bangun();B.henti();pakaiTema(duniaRawak());B.tahap=lv;B.dunia=dunia;B.rupa=tk;B.suasana();P=0;jam=0;
 S={mode:'lari',op,lv,fasa:'kira',t:0,k:4,i:-1,nyawa:NYAWA,mata:0,rentak:0,betul:0,ulangan:[],guna:new Set(),salah:new Map(),v:OP[op].level[lv].laju,gate:null,degup:0,tapak:0,x:0,goncang:0,henti:0,y:0};
 $('menu').hidden=$('tutup').hidden=true;$('hud').hidden=false;$('kad').hidden=$('jawab').hidden=true;$('no').textContent='Level '+(lv+1);$('mata').textContent='0 mata';$('tanda').className='';lukisNyawa()}
function menu(){S={mode:'menu',v:4,x:0};B.henti();$('hud').hidden=$('tutup').hidden=true;$('menu').hidden=false;lukisMenu()}
function papan(jenis){S.mode=jenis;$('hud').hidden=true;$('tutup').hidden=false;const c=$('potret'),k=c.getContext('2d');k.clearRect(0,0,400,300);
 const gagal=jenis=='tamat',menang=jenis=='menang',n=S.lv+1,O=OP[S.op],LEVEL=O.level,rk=rek(S.op),habis=menang&&n==LEVEL.length;
 if(gagal){lukisHantu(k,235,195,150,1,1,1,S.lv==3?T.raja:T.jin);lukisAvatar(k,115,288,170,simpan.av,0,false)}else lukisAvatar(k,200,288,220,simpan.av,1,false,menang);
 let info='';
 if(jenis!='jeda'){info=`<div class="kira3"><div><b>${S.mata}</b>mata</div><div><b>${S.betul}/${JUMLAH}</b>betul</div><div><b>${rk[S.lv].t}</b>rekod</div></div>`;
  if(S.salah.size)info+=`<p style="margin-top:12px">Ingat yang ini:</p><ul>${[...S.salah].map(([f,j])=>`<li>${f} = ${j}</li>`).join('')}</ul>`}
 if(menang)info=`<div role="img" aria-label="${S.nyawa} daripada 3 bintang">${[1,2,3].map(n=>`<svg class="bin ${n<=S.nyawa?'y':''}" viewBox="0 0 24 24"><path d="m12 2 3 7 7.5.6-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.700-5L9 9z"/></svg>`).join('')}</div>`+info;
 $('tajuk').textContent=habis?O.juara:menang?'Kau terlepas!':jenis=='jeda'?'Rehat jap':S.sebab=='jatuh'?'Kau jatuh!':'Hantu dapat kau!';
 $('pesan').textContent=habis?`${RAJA[dunia]} tewas! Bintang ${O.nama}: ${rk.reduce((a,l)=>a+l.b,0)}/12`:menang?`Level ${n} tamat. Level ${n+1} terbuka: ${LEVEL[n].label}.`:jenis=='jeda'?'Hantu pun tengah tunggu.':`Ulang Level ${n} dari soalan pertama.`;
 $('info').innerHTML=info;$('aksi').innerHTML=`<button id="a1" class="besar">${jenis=='jeda'?'Sambung lari':habis?'Main lagi':menang?`Lari ke Level ${n+1}`:'Cuba lagi'}</button>${menang&&!habis?`<button id="a3">Ulang Level ${n}</button>`:''}<button id="a2">Balik ke menu</button>`;
 $('a1').onclick=jenis=='jeda'?sambung:menang&&!habis?()=>{simpan.pl[S.op]=n;tulis();mula()}:mula;if($('a3'))$('a3').onclick=mula;$('a2').onclick=menu;$('a1').focus({preventScroll:true})}
const jeda=()=>{if(S.mode!='lari')return;papan('jeda');B.tidur()};
function sambung(){S.mode='lari';$('tutup').hidden=true;$('hud').hidden=false;B.bangun()}
function tamat(menang,sebab){const r=rek(S.op)[S.lv];r.t=Math.max(r.t,S.mata);if(menang)r.b=Math.max(r.b,S.nyawa);tulis();S.sebab=sebab;B.henti();if(menang)B.menang();else B.gelak(.6,0,simpan.gila);papan(menang?'menang':'tamat')}

function kemas(dt){jam+=dt;
 if(S.mode!='lari'){if(S.mode=='menu')P+=S.v*dt;return}
 if(S.tandaHabis&&jam>S.tandaHabis){$('tanda').className='';S.tandaHabis=0}
 B.detik(simpan.gila);let v=S.v;const q=S.q;
 if(S.fasa=='kira'){v*=.45;S.t+=dt;const k=3-(S.t/.75|0);if(k!=S.k){S.k=k;if(k>0){tanda(`${k}<small>${NAMA[tema]}<br>${OP[S.op].nama} Level ${S.lv+1}: ${OP[S.op].level[S.lv].label}</small>`,'kira',.8);B.degup(.6)}else{S.fasa='rehat';S.next=P+4;tanda('Lari!<small>Tekan jawapan yang betul</small>','kira',1.2);S.lv==3?B.ngaum(.8):B.gelak(.4,.4,simpan.gila)}}}
 if(S.fasa=='tanya'){const r=had((q.di-P)/q.jarak);
  if(q.pilihan>=0)v+=(q.pecut-v)*licin((jam-q.tekan)/.3);
  document.querySelector('#masa i').style.transform=`scaleX(${q.pilihan>=0?q.baki:r})`;
  if(q.pilihan>=0&&q.pil[q.pilihan]==q.j&&!q.simpang&&q.di-P<Math.max(7,v*.3))q.buka=Math.min(1,q.buka+dt*5);
  if(P>=q.di-.35)selesai()}
 else if(S.cepat&&P<S.cepat)v*=1.8; // terus laju merentas jambatan
 else if(S.fasa=='rehat'&&P>=S.next){if(++S.i>=JUMLAH)return tamat(true);soalanBaru()}
 else if(S.fasa=='rehat'&&S.q&&P>S.next-3)$('kad').hidden=$('jawab').hidden=true;
 if(S.fasa=='jatuh'){S.t+=dt;q.runtuh=q.runtuh.map(r=>r>5?r:r+dt);if(S.t>.28){if(!S.jerit){S.jerit=1;B.jatuh()}const d=S.t-.28;S.y=-d*d*9;v*=Math.max(0,1-d*2)}else v*=.8;if(S.t>1.9)return tamat(false,'jatuh')}
 if(S.fasa=='tangkap'){S.t+=dt;if(S.t>1.5)return tamat(false,'nyawa')}
 if(S.henti>0){S.henti-=dt;v=0}if(S.goncang>0)S.goncang-=dt;P=S.fasa=='tanya'?Math.min(P+v*dt,S.q.di-.34):P+v*dt;S.kini=v;
 // lorong: ikut jawapan, balik ke tengah selepas simpang
 let tx=0;if(S.gate&&S.gate.pilihan>=0){const G=S.gate,lepas=P-G.di;if(lepas<(G.simpang?11.5:3))tx=(G.pilihan-1)*1.75}S.x+=(tx-S.x)*Math.min(1,dt*7);
 // degup jantung makin laju bila pintu dekat
 S.degup-=dt;if(S.degup<=0&&S.fasa!='jatuh'){const k=S.fasa=='tanya'?had(1-(q.di-P)/q.jarak):.1,b=(NYAWA-S.nyawa)*.12;B.degup(had(k+b));S.degup=1.05-.62*had(k+b)}
 const lg=Math.floor(jam*(v>S.v?17:12)/Math.PI);if(v>0&&!S.y&&lg!=S.tapak){S.tapak=lg;B.tapak(lg)}}

// ===== Lukisan 3D ringkas =====
const pz=6.7,L=2.6,LEBAR=11,warna=new Map();
const cam=(h,z)=>{const k=h+(z*2|0);let c=warna.get(k);if(c)return c;const n=parseInt((T.m[h]||h).slice(1),16),FOG=T.kabus,f=had((z-4)/42,0,.96);c=`rgb(${[n>>16,n>>8&255,n&255].map((v,i)=>v*(1-f)+FOG[i]*f|0)})`;warna.set(k,c);return c};
const hash=n=>{const x=Math.sin(n*127.1)*43758.5;return x-Math.floor(x)};
let W=0,H=0,D=0,skala=1.75,latar,tepi,F,hy,cx,cy,camX=0;
const pakaiTema=i=>{if(i==tema&&latar)return;tema=i;T=TEMA[i];dunia=i>>2;tk=i&3;warna.clear();if(latar)saiz()};
const helai=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);return c};
function saiz(){W=innerWidth;H=innerHeight;D=Math.min(skala,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;F=Math.min(W*.98,H*1.05);hy=H*(W<H?.42:.37);
 latar=helai((W+80)*D,H*D);let c=latar.getContext('2d');c.scale(D,D);const w=W+80;
 let s=c.createLinearGradient(0,0,0,hy);s.addColorStop(0,T.langit[0]);s.addColorStop(1,T.langit[1]);c.fillStyle=s;c.fillRect(0,0,w,H);
 c.fillStyle='#e6d6e0';for(let i=0;i<70;i++){c.globalAlpha=.2+hash(i+.5)*.5;c.fillRect(hash(i)*w,hash(i+99)*hy*.7,1.6,1.6)}c.globalAlpha=1;
 const mr=Math.min(W,H)*.12,mx=w*.77,my=hy*.52;c.fillStyle=T.bulan[0]+'20';c.beginPath();c.arc(mx,my,mr*1.5,0,7);c.fill();c.fillStyle=T.bulan[0];c.beginPath();c.arc(mx,my,mr,0,7);c.fill();c.fillStyle=T.bulan[1];for(const[a,b,r]of[[-.3,-.2,.2],[.3,.25,.26],[.1,-.5,.12]]){c.beginPath();c.arc(mx+a*mr,my+b*mr,r*mr,0,7);c.fill()}
 c.fillStyle=T.jauh[0]+'99';for(const[y,h]of[[.62,.05],[.8,.07]]){c.beginPath();c.ellipse(w*.8,hy*y,w*.24,hy*h,0,0,7);c.ellipse(w*.12,hy*(y-.2),w*.2,hy*h*.8,0,0,7);c.fill()}
 if(dunia<2){c.fillStyle=T.jauh[0];for(let i=0;i<26;i++){const x=i/25*w,h=hy*(.05+hash(i)*.13);c.beginPath();c.moveTo(x-w*.04,hy+2);c.quadraticCurveTo(x,hy-h*1.6,x+w*.04,hy+2);c.fill()}}
 const b=F*.055,o=w/2;c.fillStyle=T.jauh[1];
 if(tema==0){for(let i=0;i<6;i++)c.fillRect(o-b*(6-i),hy-b*(i*1.1+1),b*(12-2*i),b*1.3);c.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<6;i++)c.fillRect(o+b*(6-i)*.45,hy-b*(i*1.1+1),b*(6-i)*.55,b*1.3);c.fillStyle='#1b0f20';c.beginPath();c.moveTo(o-b*.8,hy);c.lineTo(o-b*.8,hy-b*1.6);c.quadraticCurveTo(o,hy-b*2.8,o+b*.8,hy-b*1.6);c.lineTo(o+b*.8,hy);c.fill()}
 else latarJauh(c,o,b,w);
 s=c.createLinearGradient(0,hy,0,H);s.addColorStop(0,T.bawah[0]);s.addColorStop(.5,T.bawah[1]);c.fillStyle=s;c.fillRect(0,hy,w,H);
 tepi=helai(W/4,H/4);c=tepi.getContext('2d');c.scale(.25,.25);s=c.createRadialGradient(W/2,H*.5,Math.min(W,H)*.3,W/2,H*.5,Math.max(W,H)*.72);s.addColorStop(0,'rgba(15,5,18,0)');s.addColorStop(1,'rgba(15,5,18,.8)');c.fillStyle=s;c.fillRect(0,0,W,H)}
// siluet jauh level 2 (gerbang berantai), 3 (bukit kubur), 4 (takhta)
function latarJauh(c,o,b,w){
 if(dunia==1){for(const[n,h,f]of[[26,3.2,T.jauh[1]],[17,4.6,T.jauh[0]]]){c.fillStyle=f;for(let i=0;i<=n;i++){const x=w*i/n+(hash(i+n)-.5)*b,k=b*h*(.7+hash(i*3+n)*.6);for(let j=0;j<3;j++){const y=hy-k*j*.28,q=b*(1.1-j*.28);c.beginPath();c.moveTo(x-q,y+2);c.lineTo(x,y-k*.5);c.lineTo(x+q,y+2);c.fill()}}}
  // pokok gergasi bermuka di hujung denai
  c.fillStyle=gelap(T.p,.8);c.beginPath();c.moveTo(o-b*3,hy+2);c.quadraticCurveTo(o-b*1.5,hy-b*1.5,o-b*1.6,hy-b*6);c.lineTo(o+b*1.6,hy-b*6);c.quadraticCurveTo(o+b*1.5,hy-b*1.5,o+b*3,hy+2);c.fill();c.strokeStyle=c.fillStyle;for(const e of[-1,1])for(const[y,h]of[[5.6,7],[4.2,5]])pokokCondong(c,o+e*b*1.2,hy-b*y,b*h,e);
  c.fillStyle='#0a0610';c.beginPath();c.moveTo(o-b*.9,hy);c.quadraticCurveTo(o,hy-b*3.4,o+b*.9,hy);c.fill();c.fillStyle=T.api[0];for(const e of[-1,1]){c.beginPath();c.moveTo(o+e*b*1.15,hy-b*4.3);c.lineTo(o+e*b*.3,hy-b*3.6);c.lineTo(o+e*b*1.05,hy-b*3.4);c.fill()}}
 if(dunia==2){c.fillStyle=T.bulan[0]+'30';for(let i=0;i<9;i++){const y=hy+(i+.5)*(H-hy)*.05;c.fillRect(w*.77-b*(2.4-i*.15)*(.6+hash(i)*.6),y,b*(4.8-i*.3)*(.6+hash(i)*.5),2)}
  const kapal=(x,k,e)=>{c.save();c.translate(x,hy+2);c.scale(k*e,k);c.fillStyle=T.jauh[1];c.beginPath();c.moveTo(-3.4,-1.5);c.lineTo(3,-1.1);c.lineTo(4.4,-1.9);c.quadraticCurveTo(3.6,0,2.2,0);c.lineTo(-2.7,0);c.quadraticCurveTo(-3.6,-.6,-3.4,-1.5);c.fill();for(const[m,h]of[[-1.9,5.2],[.1,6.4],[1.9,4.8]]){c.fillRect(m-.08,-h,.16,h);for(let j=0;j<2;j++){const y=-h+.4+j*(h-1.8)*.48,q=.85+j*.2,l=(h-1.8)*.42;c.beginPath();c.moveTo(m-q,y);c.lineTo(m+q,y);c.quadraticCurveTo(m+q*1.35,y+l*.5,m+q*.9,y+l);c.lineTo(m+q*.35,y+l*.72);c.lineTo(m-q*.1,y+l*1.04);c.lineTo(m-q*.5,y+l*.75);c.lineTo(m-q*.95,y+l);c.fill()}}c.fillStyle=T.api[0];for(let i=0;i<4;i++)c.fillRect(-2+i*1.1,-.85,.25,.22);c.restore()};
  kapal(w*.16,b*.85,1);kapal(w*.86,b*.6,-1);if(tk!=3)kapal(o,b*1.15,1)}
 if(dunia==3){c.fillStyle=T.jauh[0];c.fillRect(0,0,w,H);c.fillStyle=T.jauh[1];c.fillRect(o-b*3,hy-b*3,b*6,b*3)}
 if(tema==1){for(const e of[-1,1]){c.fillRect(o+e*b*4.2-b*1.3,hy-b*7,b*2.6,b*7.1);c.beginPath();c.moveTo(o+e*b*4.2-b*1.6,hy-b*7);c.lineTo(o+e*b*4.2,hy-b*9.4);c.lineTo(o+e*b*4.2+b*1.6,hy-b*7);c.fill()}
  c.fillRect(o-b*3,hy-b*5,b*6,b*5.1);c.fillStyle='#081618';c.beginPath();c.moveTo(o-b*1.7,hy);c.lineTo(o-b*1.7,hy-b*2.4);c.quadraticCurveTo(o,hy-b*4.8,o+b*1.7,hy-b*2.4);c.lineTo(o+b*1.7,hy);c.fill();
  c.strokeStyle='#0c2023';c.lineWidth=b*.16;for(let i=-3;i<4;i++){c.beginPath();c.moveTo(o+i*b*.5,hy-b*3.6);c.lineTo(o+i*b*.5,hy);c.stroke()}}
 if(tema==2){c.beginPath();c.moveTo(0,hy+2);c.bezierCurveTo(w*.3,hy-b*1,w*.38,hy-b*4,o,hy-b*4);c.bezierCurveTo(w*.62,hy-b*4,w*.7,hy-b*1,w,hy+2);c.fill();
  c.fillRect(o-b*1.8,hy-b*6.2,b*3.6,b*2.6);c.beginPath();c.moveTo(o-b*2.3,hy-b*6.2);c.lineTo(o,hy-b*8);c.lineTo(o+b*2.3,hy-b*6.2);c.fill();c.fillStyle='#8be05a';c.fillRect(o-b*.35,hy-b*5.2,b*.7,b*1.5);
  c.strokeStyle=T.jauh[0];for(const[x,h,e]of[[.13,5,1],[.3,3.6,-1],[.69,4,1],[.9,5.6,-1]])pokok(c,w*x,hy,b*h,e);c.fillStyle='#1b1a34';for(let i=0;i<16;i++){const x=w*(i+.3+hash(i)*.5)/16,h=b*(.5+hash(i+5)*.5);if(Math.abs(x-o)>b*2){c.beginPath();c.moveTo(x,hy);c.lineTo(x,hy-h);c.arc(x+b*.25,hy-h,b*.25,Math.PI,0);c.lineTo(x+b*.5,hy);c.fill()}}}
 if(tema==3){for(let i=0;i<9;i++){const x=w*i/8,h=b*(3+hash(i+2)*4);c.fillStyle=T.jauh[0];c.beginPath();c.moveTo(x-b*2.6,hy+2);c.lineTo(x-b*.3,hy-h);c.lineTo(x+b*.4,hy-h*.9);c.lineTo(x+b*2.6,hy+2);c.fill()}
  c.fillStyle=T.jauh[1];c.beginPath();c.moveTo(o-b*3.6,hy+2);c.lineTo(o-b*3.9,hy-b*5);c.lineTo(o-b*3.2,hy-b*7.6);c.lineTo(o-b*2.4,hy-b*5.8);c.lineTo(o-b*1.3,hy-b*8.6);c.lineTo(o,hy-b*6.4);c.lineTo(o+b*1.3,hy-b*8.6);c.lineTo(o+b*2.4,hy-b*5.8);c.lineTo(o+b*3.2,hy-b*7.6);c.lineTo(o+b*3.9,hy-b*5);c.lineTo(o+b*3.6,hy+2);c.fill()}}
function pokokCondong(c,x,y,h,e){c.lineCap='round';const d=(x,y,l,a,n)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;c.lineWidth=Math.max(1,l*.2);c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();if(n){d(X,Y,l*.68,a-.5,n-1);d(X,Y,l*.6,a+.55,n-1)}};d(x,y,h*.4,-1.57+e*1,3)}
function pokok(c,x,y,h,e){c.lineCap='round';const d=(x,y,l,a,n)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;c.lineWidth=Math.max(1,l*.16);c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();if(n){d(X,Y,l*.66,a-.55*e,n-1);d(X,Y,l*.55,a+.65*e,n-1)}};d(x,y,h*.45,-1.57+.08*e,3)}
const X=(x,z)=>cx+(x-camX)*F/z,Y=(y,z)=>hy+cy+(3.1-y)*F/z;
const Q=(f,...p)=>{g.fillStyle=f;g.beginPath();for(let i=0;i<p.length;i+=3){const x=X(p[i],p[i+2]),y=Y(p[i+1],p[i+2]);i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath();g.fill()};
const muka=(f,x1,x2,y1,y2,z)=>{g.fillStyle=f;const a=X(x1,z),b=Y(y2,z);g.fillRect(a,b,X(x2,z)-a+.5,Y(y1,z)-b+.5)};
function pintu(G,z){if(z<1.6||z>52)return;const al=z<pz?had((z-3.2)/(pz-3.2))**2:1;g.globalAlpha=al;const lepas=G.pecah?jam-G.pecah:0;
 for(let i=0;i<3;i++){const x=(i-1)*1.75,w=.8,h=2.35;
  const buka=G.pilihan==i?G.buka:0,remuk=G.pecah&&(G.pilihan<0?i==1:i==G.pilihan);
  if(remuk){for(let k=0;k<12;k++){const a=hash(k+i)*6.3,r=lepas*(2+hash(k)*3),bx=x+Math.cos(a)*r*.6,by=1.2+Math.sin(a)*r+1.5*lepas-6*lepas*lepas;if(by>-4)muka(cam(k%2?'#6d4a3a':'#8b8794',z),bx-.16,bx+.16,by-.13,by+.13,z)}}
  else for(const e of[-1,1]){const ww=(w-.15)*(1-buka*.85),a=x+e*(w-.15),b=a-e*ww,x1=Math.min(a,b),x2=Math.max(a,b);muka(cam(e<0?'#6d4636':'#5a382d',z),x1,x2,0,h,z);if(z<34){for(const y of[.45,1.7])muka(cam('#2c2230',z),x1,x2,y,y+.14,z);if(z<20&&buka<.5)muka(cam('#d6a64a',z),x-e*-.1-.04,x-e*-.1+.04,1,1.2,z)}}
  muka(cam('#a07f7c',z),x-w-.05,x-w+.15,0,h,z);muka(cam('#7b5a62',z),x+w-.15,x+w+.05,0,h,z);muka(cam('#a5868a',z),x-w-.08,x+w+.08,h,h+.75,z);muka(cam('#6b4c58',z),x-w-.08,x+w+.08,h,h+.07,z);
  nombor(G.pil[i],x,h+.4,z)}
 g.globalAlpha=1}
function nombor(n,x,y,z){const s=F/z*.62;if(s<7)return;g.font=`800 ${s}px "Baloo 2",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1b0f20';g.fillText(n,X(x,z),Y(y,z)+s*.06)}
function titi(G,z,za,zb){ // tiga jambatan kayu di simpang
 const n=11,l=LEBAR/n;for(let k=n-1;k>=0;k--){const a=Math.max(z+k*l,za),b=Math.min(z+k*l+l*.86,zb);if(b<=a)continue;
  for(let i=0;i<3;i++){const r=G.runtuh?G.runtuh[i]:9,t=r>5?0:Math.max(0,r-.05-k*.045),y=-t*t*11;if(y<-14)continue;const x=(i-1)*1.75+(t?Math.sin(k*5)*t*.5:0);Q(cam(k&1?'#8c6148':'#7a5340',a),x-.62,y,a,x+.62,y,a,x+.62,y+(t?Math.sin(k)*t*.7:0),b,x-.62,y,b);muka(cam('#4b3029',a),x-.62,x+.62,y-.12,y,a)}}
 for(let i=0;i<3;i++){const x=(i-1)*1.75;for(const e of[-.72,.72]){if(G.runtuh&&G.runtuh[i]<5&&G.runtuh[i]>.1)continue;const a=Math.max(z,za);if(a<zb)Q(cam('#c9a878',a),x+e,.7,a,x+e,.63,a,x+e,.63,zb,x+e,.7,zb);if(z>2.2)muka(cam('#6b4c58',z),x+e-.07,x+e+.07,0,.9,z)}
  if(z>2.6){g.globalAlpha=z<pz?had((z-3)/(pz-3)):1;muka(cam('#7a5340',z),x-.05,x+.05,1.5,2,z);muka(cam('#f3e8d3',z),x-.62,x+.62,1.95,2.75,z);nombor(G.pil[i],x,2.35,z);g.globalAlpha=1}}}
// lorong: dinding rapat, kepala gerbang dan rantai tergantung
function dinding(z,zz,id){for(const e of[-1,1]){const h=2.5+(id%2)*.25;Q(cam(id&1?'#3b5654':'#33504e',z),e*4.1,-3,z,e*4.1,h,z,e*4.1,h,zz,e*4.1,-3,zz);if(z<30){Q(cam('#22383a',z),e*4.1,1,z,e*4.1,1.08,z,e*4.1,1.08,zz,e*4.1,1,zz);if(hash(id*3+e)>.72){for(const k of[.8,1.35])muka('#e8372f',e*4.05-.06,e*4.05+.06,1.9,2,z+k)}}}}
function rantai(z,id){if(z<3.4)return;muka(cam('#7d5c68',z),-4.3,4.3,4.6,5.2,z);muka(cam('#a5868a',z),-4.3,4.3,5.2,5.35,z);const u=F/z;g.strokeStyle=cam('#a9b8b4',z);g.lineWidth=Math.max(1,u*.045);
 for(let i=0;i<4;i++){const x=[-3.1,-1.2,1.3,3][i],n=3+Math.floor(hash(id+i)*5),a=tenang?0:Math.sin(jam*1.7+i+id)*.12;for(let k=0;k<n;k++){const y=4.6-k*.24;g.beginPath();g.ellipse(X(x+a*k*.24,z),Y(y-.12,z),u*(k&1?.03:.075),u*.14,0,0,7);g.stroke()}if(i%2)muka(cam('#a9b8b4',z),x+a*n*.24-.16,x+a*n*.24+.16,4.6-n*.24-.2,4.6-n*.24,z)}}
// kubur: batu nisan, pokok mati dan tangan keluar dari tanah
function kubur(e,z,id){const r=hash(id*2+e),x=e*(4.1+r*2.2);if(id%4==1){g.strokeStyle=cam('#2a2838',z);pokok(g,X(e*(5.6+r*2),z),Y(0,z),F/z*4.2,e);return}
 const w=.45,h=.9+r*.6,m=X(x,z),u=F/z;g.fillStyle=cam('#55536a',z);g.fillRect(X(x-w+.12,z),Y(h,z),u*w*2,u*h);g.fillStyle=cam(id&1?'#8a889e':'#7b7990',z);g.beginPath();g.moveTo(X(x-w,z),Y(0,z));g.lineTo(X(x-w,z),Y(h-w,z));g.arc(m,Y(h-w,z),u*w,Math.PI,0);g.lineTo(X(x+w,z),Y(0,z));g.fill();
 g.fillStyle=cam('#4e4c63',z);if(z<26){for(const k of[.62,.45])g.fillRect(X(x-.24,z),Y(h*k,z),u*.48,u*.06)}
 if(r>.55&&z<24){const t=x-e*.95,k=.25+.2*Math.sin(jam*2.4+id);muka(cam('#d8dcc0',z),t-.09,t+.09,0,k+.2,z);for(let i=0;i<4;i++)muka(cam('#d8dcc0',z),t-.18+i*.1,t-.11+i*.1,k+.15,k+.42+(i%3?.08:0),z)}}
function obor(e,z,id){const x=e*3.6,w=.42,h=id%2?3.9:3.1;Q(cam('#4c3342',z),x-e*w,-3,z,x-e*w,h,z,x-e*w,h,z+.8,x-e*w,-3,z+.8);muka(cam('#7d5c68',z),x-w,x+w,-3,h,z);muka(cam('#a5868a',z),x-w-.12,x+w+.12,h,h+.3,z);if(tema==3)for(const k of[-.36,0,.36])Q(cam('#a5868a',z),x+k-.17,h+.3,z,x+k,h+(k?1:1.6),z,x+k+.17,h+.3,z);
 if(z<30){muka(cam('#6a4b59',z),x-w,x+w,.7,.78,z);if(hash(id+e)>.6){muka(cam('#4c3342',z),x-.25,x+.25,2.65,3,z);muka('#e8372f',x-.17,x-.07,2.78,2.88,z);muka('#e8372f',x+.07,x+.17,2.78,2.88,z)}}
 nyala(x,1.9,z,id*e)}
function nyala(x,y,z,id){const fx=X(x,z),fy=Y(y,z),r=F/z*.32,fl=1+.16*Math.sin(jam*13+id);g.fillStyle=`rgba(${T.api[2]},.15)`;g.beginPath();g.arc(fx,fy,r*2.6*fl,0,7);g.fill();g.fillStyle=T.api[0];g.beginPath();g.moveTo(fx-r*.5,fy+r*.3);g.quadraticCurveTo(fx-r*.6,fy-r*.4,fx,fy-r*1.3*fl);g.quadraticCurveTo(fx+r*.6,fy-r*.4,fx+r*.5,fy+r*.3);g.fill();g.fillStyle=T.api[1];g.beginPath();g.ellipse(fx,fy,r*.24,r*.42,0,0,7);g.fill();g.fillStyle=cam('#3a2230',z);g.fillRect(fx-r*.6,fy+r*.3,r*1.2,r*.3)}
// ---- hutan: pokok bermuka, cendawan bercahaya, labu dan labah-labah
function hutan(e,z,id){const r=hash(id*2+e);
 if(id%3==0){const x=e*(4.3+r*.5),p=T.p,u=F/z;Q(cam(p,z),x-.95,-.1,z,x-.5,.7,z,x-.42,7,z,x+.42,7,z,x+.5,.7,z,x+.95,-.1,z);Q(cam(gelap(p,.68),z),x+.18,.4,z,x+.15,7,z,x+.42,7,z,x+.5,.7,z,x+.95,-.1,z);
  g.strokeStyle=cam(p,z);g.lineCap='round';g.lineWidth=u*.22;g.beginPath();g.moveTo(X(x,z),Y(3.7,z));g.quadraticCurveTo(X(x-e*1.1,z),Y(4,z),X(x-e*1.7,z),Y(5+r*.5,z));g.stroke();g.lineWidth=u*.1;g.beginPath();g.moveTo(X(x-e*1.1,z),Y(4.25,z));g.lineTo(X(x-e*1.9,z),Y(4+r*.4,z));g.stroke();
  g.fillStyle=cam(T.r[1],z);for(const[a,b,k]of[[0,6.8,1.9],[-1.3,6.4,1.3],[1.4,6.5,1.4]]){g.beginPath();g.arc(X(x+a*-e,z),Y(b,z),u*k,0,7);g.fill()}
  if(z<34&&r>.35){g.fillStyle=T.api[0];for(const k of[-1,1])Q(T.api[0],x+k*.32,2.75,z,x+k*.07,2.5,z,x+k*.3,2.42,z);g.beginPath();g.ellipse(X(x,z),Y(1.95,z),u*.17,u*(.1+.07*Math.sin(jam*2+id)),0,0,7);g.fill()}
  if(tk==1&&z<30&&e<0){g.strokeStyle=cam('#d8e2ea',z);g.lineWidth=Math.max(.7,u*.016);const X0=x+.4,Y0=5.2;g.beginPath();for(let i=0;i<5;i++){const a=-1.5+i*.36;g.moveTo(X(X0,z),Y(Y0,z));g.lineTo(X(X0+Math.cos(a)*2.4,z),Y(Y0+Math.sin(a)*2.4,z))}for(const q of[.8,1.5,2.2])for(let i=0;i<5;i++){const a=-1.5+i*.36;g[i?'lineTo':'moveTo'](X(X0+Math.cos(a)*q,z),Y(Y0+Math.sin(a)*q,z))}g.stroke()}
  return}
 const x=e*(3.8+r*1.5),u=F/z;if(tk>=2?r>.25:r>.85){if(z<30){g.fillStyle=`rgba(${T.api[2]},.13)`;g.beginPath();g.arc(X(x,z),Y(.4,z),u*1,0,7);g.fill()}lukisLabu(g,X(x,z),Y(.36,z),u*(.4+r*.16),tk==3?T.api[0]:undefined);return}
 for(const[a,h,k]of[[0,.75+r*.5,.42],[.5,.45,.26],[-.42,.35,.2]]){const X1=X(x+a,z),Y1=Y(h,z);muka(cam('#d9d2b8',z),x+a-k*.22,x+a+k*.22,-.02,h,z);if(z<30){g.fillStyle=`rgba(${T.api[2]},.12)`;g.beginPath();g.arc(X1,Y1,u*k*2.2,0,7);g.fill()}g.fillStyle=cam(T.api[0],z*.5);g.beginPath();g.ellipse(X1,Y1,u*k,u*k*.8,0,Math.PI,0);g.fill();g.fillStyle=cam(T.api[1],z);for(const[m,n]of[[-.45,.25],[.1,.5],[.5,.2]]){g.beginPath();g.arc(X1+m*u*k,Y1-n*u*k,u*k*.12,0,7);g.fill()}}}
function labah(z,id){if(z<3.6||z>32)return;const x=(hash(id)-.5)*4.4,y=4.3+(tenang?0:Math.sin(jam*1.3+id)*.45),u=F/z,a=X(x,z),b=Y(y,z),s=u*.26;g.strokeStyle=cam('#d8e2ea',z);g.lineWidth=Math.max(.7,u*.018);g.beginPath();g.moveTo(a,Y(9,z));g.lineTo(a,b);g.stroke();g.strokeStyle=g.fillStyle=cam('#120c18',z);g.lineWidth=Math.max(1,s*.14);g.beginPath();for(const e of[-1,1])for(let i=0;i<4;i++){const k=(i-1.5)*.55,w=Math.sin(jam*5+i*2+id)*.1;g.moveTo(a,b);g.lineTo(a+e*s*1.2,b+s*(k-.55+w));g.lineTo(a+e*s*1.75,b+s*(k+.45+w))}g.stroke();g.beginPath();g.arc(a,b-s*.3,s*.85,0,7);g.arc(a,b+s*.55,s*.5,0,7);g.fill();g.fillStyle='#ff4a3a';for(const e of[-.2,.2]){g.beginPath();g.arc(a+e*s,b+s*.62,s*.13,0,7);g.fill()}}
// ---- laut: tiang jeti, tali, layar koyak dan sesungut sotong
function laut(e,z,id){const u=F/z,r=hash(id*2+e);
 if(id%3==0){const x=e*3.35;for(const k of[0]){const zz=z+L*3;g.strokeStyle=cam('#c9a878',z);g.lineWidth=Math.max(1,u*.06);g.beginPath();g.moveTo(X(x,z),Y(1.25,z));g.quadraticCurveTo(X(x,z+L),Y(.35,z+L),X(x,zz),Y(1.25,zz));g.stroke()}
  muka(cam('#7d5c68',z),x-.2,x+.2,-1.7,1.6,z);muka(cam('#4c3342',z),x+.07,x+.2,-1.7,1.6,z);muka(cam('#a5868a',z),x-.25,x+.25,1.6,1.75,z);muka(cam('#d9cba8',z),x-.22,x+.22,1.1,1.3,z);
  if(id%6==0){muka(cam('#4c3342',z),x-.05,x+.05,1.75,2.9,z);muka(cam('#4c3342',z),x-e*.7,x,2.8,2.9,z);nyala(x-e*.65,2.2,z,id*e)}return}
 if(id%8==(e<0?1:5)){const x=e*(6.6+r*1.5),t=tenang?0:Math.sin(jam*.9+id)*.18;Q(cam('#4c3342',z),x-.2,-1.6,z,x-.13+t,8,z,x+.13+t,8,z,x+.2,-1.6,z);const b=cam(tk==3?'#7a2a2a':'#b9b7a2',z);for(const[y,w,h]of[[6.9,2,2.1],[4.1,2.6,2.4]]){muka(cam('#4c3342',z),x+t-w,x+t+w,y,y+.14,z);Q(b,x+t-w*.9,y,z,x+t+w*.9,y,z,x+t+w*.98,y-h*.6,z,x+t+w*.8,y-h,z,x+t+w*.45,y-h*.7,z,x+t+w*.15,y-h*1.05,z,x+t-w*.2,y-h*.65,z,x+t-w*.5,y-h*.95,z,x+t-w*.85,y-h*.75,z)}return}
 if(tk>=1&&id%4==2&&z<36&&r>(tk==2?.1:.5)){const x=e*(4.7+r*1.4),n=13,w=[0,'#4f8a70','#c25a94','#a83a4a'][tk];let a=0,px=x,py=-1.7;for(let i=0;i<n;i++){const k=1-i/n,q=u*(.36*k+.05);g.fillStyle=cam(w,z);g.beginPath();g.arc(X(px,z),Y(py,z),q,0,7);g.fill();if(i>2&&z<22){g.fillStyle=cam('#ffd6e6',z);g.beginPath();g.arc(X(px-e*.17*k,z),Y(py,z),q*.3,0,7);g.fill()}a+=e*-.17*(i>5?1.5:.4)+(tenang?0:Math.sin(jam*1.6+i*.5+id)*.09);px+=Math.sin(a)*.4;py+=Math.cos(a)*.4}}}
// ---- sekolah: dinding, siling, loker, balang makmal, rak buku dan potret
const DW=(f,e,a,b,y1,y2)=>{a=Math.max(a,2.1);if(b>a)Q(f,e*4.1,y1,a,e*4.1,y2,a,e*4.1,y2,b,e*4.1,y1,b)};
function kelas(z0,id){const z=Math.max(z0,2.1),zz=z0+L;Q(cam(id&1?T.s:gelap(T.s,.88),z),-4.1,5.4,z,4.1,5.4,z,4.1,5.4,zz,-4.1,5.4,zz);
 if(id%4==0&&z0>2.2){const mati=hash(id+Math.floor(jam*3))>.86&&!tenang;Q(mati?cam('#555c66',z):cam(T.api[1],z*.5),-.9,5.36,z0+.5,.9,5.36,z0+.5,.9,5.36,z0+2,-.9,5.36,z0+2)}
 for(const e of[-1,1]){const h=hash(id*2+e),c=(f,k=1)=>cam(k==1?f:gelap(f,k),z);DW(c(T.d,id&1?1:.94),e,z,zz,-3,5.4);DW(c(T.d2),e,z,zz,-3,1.4);DW(c(T.d2,.7),e,z,zz,1.4,1.5);if(z0>32)continue;const dekat=z0<24;
  if((id+(e>0?2:0))%4==0&&tk!=2){DW(c(T.d2,.6),e,z0+.3,z0+2.3,1.7,4.6);DW(c('#9fc4e8',tk==0?1:.6),e,z0+.45,z0+2.15,1.85,4.45);if(dekat&&h>.45){DW('#0c1018',e,z0+.8,z0+1.8,1.85,3.3+.1*Math.sin(jam+id));DW('#e8372f',e,z0+1,z0+1.2,2.8,2.95);DW('#e8372f',e,z0+1.4,z0+1.6,2.8,2.95)}DW(c(T.d2,.6),e,z0+1.25,z0+1.35,1.85,4.45);DW(c(T.d2,.6),e,z0+.45,z0+2.15,3.1,3.2);continue}
  if(tk==0)for(let i=0;i<3;i++){const a=z0+i*L/3;DW(c(['#5d86a8','#4f7596','#a05a4a'][(id+i+(h>.8?1:0))%3?((id*i)&1):2]),e,a+.04,a+L/3-.04,0,2.9);if(dekat){for(const y of[2.35,2.5,2.65])DW(c('#22303f'),e,a+.25,a+.65,y,y+.06);DW(c('#d9dfe6'),e,a+.62,a+.7,1.3,1.6)}}
  if(tk==1)for(const y of[1.7,2.9,4.1]){DW(c('#6a5236'),e,z,zz,y-.12,y);if(dekat)for(let i=0;i<3;i++){const a=z0+.25+i*.8,k=hash(id*7+i+y),f=['#58ffa0','#ff6ad0','#ffd45e','#5cc8ff'][k*4|0];DW(cam('#c8e6dc',z),e,a+.14,a+.32,y,y+.75);DW(cam(f,z*.5),e,a,a+.46,y+.03,y+.2+k*.25)}}
  if(tk==2){DW(c('#2a180c'),e,z,zz,0,5.1);for(let y=.2;y<4.8;y+=.95){if(z0<20)for(let i=0;i<5;i++){const k=hash(id*5+i*3+y*7+e);if(k>.1)DW(c(['#8a2e2a','#2f5a4a','#b0843a','#3a4a7a','#6a3a5a'][k*5|0]),e,z0+i*L/5+.05,z0+(i+1)*L/5-.05,y,y+.5+k*.28)}else DW(c('#7a4a32'),e,z,zz,y,y+.62);DW(c('#8a5f38'),e,z,zz,y-.1,y)}if(dekat&&h>.75){DW('#ffd45e',e,z0+1,z0+1.15,2.3,2.45);DW('#ffd45e',e,z0+1.35,z0+1.5,2.3,2.45)}}
  if(tk==3){DW(c('#8a2436'),e,z0+.02,z0+.4,1.5,5.4);DW(c('#6a1828'),e,z0+.4,z0+.6,1.5,5.4);if(id&1){DW(c('#d9a83a'),e,z0+.75,z0+2.35,2,4.3);DW(c('#1a0c10'),e,z0+.9,z0+2.2,2.2,4.1);if(dekat){DW(c('#cbb8a0'),e,z0+1.25,z0+1.85,2.9,3.7);DW(c('#3a2230'),e,z0+1.1,z0+2,2.2,2.9);const p=Math.sin(jam*.8+id)*.06;for(const a of[1.36,1.62])DW('#ff3a2a',e,z0+a+p,z0+a+.13+p,3.3,3.42)}}}}}
function lukis(){
 const main=S.mode!='menu',px=S.x||0,gc=(S.goncang>0&&!tenang)?S.goncang*16:0;
 g.setTransform(D,0,0,D,0,0);camX=px*.4;cx=W/2+Math.sin(jam*61)*gc;cy=(tenang?0:Math.sin(jam*12)*H*.0022)+Math.cos(jam*53)*gc;
 g.drawImage(latar,-40-camX*9,0,W+80,H);
 // Raja Hantu di takhta, makin besar bila makin hampir tamat
 const bos=(x,y,s)=>{const k=S.mode!='menu'&&S.fasa=='tanya'?had(1-(S.q.di-P)/S.q.jarak):.2;S.raja=(S.raja||0)+((main?Math.max(0,S.i):6)-(S.raja||0))*.02;lukisHantu(g,x,y,s*(.15+.0055*S.raja)/.15,jam*.8,.96,.3+.7*k,T.raja)};
 const adaRaja=main&&S.lv==3;
 if(adaRaja&&dunia<3){const h=Math.min(H,W*1.5);bos(W/2-camX*9,hy+h*(dunia==2?-.01:.03),h*.15)}
 if(tema==3){for(let i=0;i<9;i++){const t=(jam*.5+hash(i)*5)%1,x=W*hash(i+20),y=hy+(H-hy)*(.15+hash(i+30)*.8);g.fillStyle='#ffd45e';g.globalAlpha=1-t;g.beginPath();g.ellipse(x,y,t*F*.05,t*F*.018,0,0,7);g.fill()}g.globalAlpha=1}
 // mata kuil berkelip
 if(tema==0&&!adaRaja&&jam%4.3>.18){const b=F*.055;g.fillStyle='#e8372f';g.fillRect(W/2-camX*9-b*.75,hy-b*4,b*.4,b*.3);g.fillRect(W/2-camX*9+b*.35,hy-b*4,b*.4,b*.3)}
 for(let i=0;i<(dunia==3?0:adaRaja?2:5);i++){const t=(jam*.09+hash(i)*3)%1.6-.3;lukisKelawar(g,W*(i%2?t:1-t),hy*(.25+hash(i+7)*.5)+Math.sin(jam*2+i*2)*14,F*.018+hash(i+3)*F*.02,jam+i)}
 const G=main?S.gate:null,gz=G?G.di-P+pz:999,sp=G&&G.simpang,A=sp?gz:999,Z=A+LEBAR;let dah=!G;
 const benda=()=>{dah=true;if(!sp)pintu(G,gz)};
 const jalan=(z,zz,id)=>{if(tema==2||dunia==1)for(const e of[-1,1])Q(cam(dunia?T.r[id&1]:id&1?'#2f4038':'#293931',z),e*3.05,0,z,e*30,0,z,e*30,0,zz,e*3.05,0,zz);
  if(dunia==1){Q(cam(id&1?'#8a6a74':'#785964',z),-2.7,0,z,2.7,0,z,2.7,0,zz,-2.7,0,zz);if(z<26&&zz-z>1)for(let k=0;k<4;k++){const a=-2.4+hash(id*4+k)*4.4,b=z+hash(id+k*9)*1.8;Q(cam('#a5868a',z),a,0,b,a+.34,0,b,a+.42,0,b+.3,a+.06,0,b+.34)}}
  else if(dunia==2){for(let k=2;k>=0;k--){const a=Math.max(z,zz-(3-k)*L/3),b=zz-(2-k)*L/3;if(b>a){Q(cam((id*3+k)%2?'#8a6a74':'#785964',a),-2.7,0,a,2.7,0,a,2.7,0,b,-2.7,0,b);if(a<24)Q(cam('#4c3342',a),-2.7,0,a,2.7,0,a,2.7,0,a+.07,-2.7,0,a+.07)}}}
  else for(let k=0;k<3;k++){const a=-2.7+k*1.8;Q(cam((id+k)&1?'#8a6a74':'#785964',z),a,0,z,a+1.8,0,z,a+1.8,0,zz,a,0,zz)}
  if(tema==15)Q(cam(id&1?'#a02438':'#94203a',z),-2,.01,z,2,.01,z,2,.01,zz,-2,.01,zz);
  const r=hash(id);if(dunia!=1&&r>.6&&z<26&&zz-z>1){const a=-2.4+r*4;Q(cam('#4c3342',z),a,0,z+.3,a+.12,0,z+.3,a+.5,0,z+1.3,a+.42,0,z+1.3)}
  for(const e of[-1,1]){Q(cam('#553a48',z),e*2.7,0,z,e*2.7,.35,z,e*2.7,.35,zz,e*2.7,0,zz);Q(cam('#a5868a',z),e*2.7,.35,z,e*3.05,.35,z,e*3.05,.35,zz,e*2.7,.35,zz)}};
 const JH=T.jin;let hantuDah=false;
 for(let i=20;i>=-2;i--){const id=Math.floor(P/L)+i,z0=id*L-P+pz-2.6,z=Math.max(z0,2.1),z2=z0+L;if(z2<2.15)continue;
  if(!dah&&gz>z2)benda();
  if(tema==1)dinding(z,z2,id);
  if(dunia==2){const o=tenang?0:Math.sin(jam*1.5+id*1.7)*.12;Q(cam(T.r[id&1],z),-34,-1.7+o,z,34,-1.7+o,z,34,-1.7-o,z2,-34,-1.7-o,z2);if(z<30&&z0>2.2)for(let k=0;k<4;k++){const x=(hash(id*4+k)-.5)*26+Math.sin(jam*.7+k)*.6;Q(cam(gelap(T.r[0],1.6),z),x,-1.66,z0+1,x+1.3,-1.66,z0+1,x+.9,-1.66,z0+1.16,x+.3,-1.66,z0+1.16)}}
  if(dunia==3){kelas(z0,id);if(adaRaja&&i==12)bos(X(0,z0),Y(1.9,z0),F/z0*4.2)}
  if(z2>Z)jalan(Math.max(z,Z),z2,id);
  if(sp&&!hantuDah&&z<=Z&&A<54){hantuDah=true;titi(G,A,Math.max(A,2.1),Z);muka(cam('#4c3342',Z),0,0,0,0,Z)}
  if(z<A){const zz=Math.min(z2,A);jalan(z,zz,id);if(zz==A&&A>2.2)muka(cam('#4c3342',A),-3.05,3.05,-1.4,0,A)}
  if(tema==2&&z0>2.6&&(z0<A||z0>Z)&&id%3)for(const e of[-1,1])kubur(e,z0,id);
  if(dunia==1&&z0>2.6&&(z0<A||z0>Z||id%3==0))for(const e of[-1,1])hutan(e,z0,id);
  if((tema==5||tema==7)&&id%5==3)labah(z0,id);
  if(dunia==2&&z0>2.6)for(const e of[-1,1])laut(e,z0,id);
  if(!dunia&&id%(tema==2?6:3)==0&&z0>2.6)for(const e of[-1,1])obor(e,z0,id);
  if(tema==1&&id%6==3)rantai(z0,id);
  if(id%9==4&&z0>4&&z0<34)lukisHantu(g,X((id%2?1:-1)*((tema==1||dunia==3?3.3:5.6)+Math.sin(jam+id)*.7),z0),Y(1.6,z0),F/z0*1.5,jam+id,had((34-z0)/14)*.75,.4+.4*Math.sin(jam*3+id),JH);
 }
 if(!dah&&gz>=pz)benda();
 // hantu yang mengejar: makin kurang nyawa, makin rapat
 if(main){const hl=NYAWA-S.nyawa,q=S.q,k=S.fasa=='tanya'&&q.pilihan<0?had(1-(q.di-P)/q.jarak):0,tg=S.fasa=='tangkap'?licin(S.t/1.1):0;S.dekat=(S.dekat||0)+((hl*.22+k*.25)-(S.dekat||0))*.06;const d=S.dekat,hh=Math.min(H,W*1.5);
  lukisHantu(g,W*(W<620?.02:.09)+W*.12*d+(W/2-W*.1)*tg,H*(.62-.06*d),hh*(.2+.12*d+.25*tg),jam,.9,.3+.7*Math.max(k,tg),JH);lukisHantu(g,W*(W<620?1:.93)-W*.08*d-W*.25*tg,H*.52,hh*(.12+.08*d+.15*tg),jam+2,.7,.3+.7*k,JH)}
 // pelari
 if(main){const s=F/pz*1.75,x=X(px,pz),jt=S.y||0,y=Y(jt,pz),diam=S.henti>0||S.fasa=='tangkap',lp=S.riang>jam&&!tenang?Math.sin((S.riang-jam)/.8*Math.PI)*s*.35:0;
  if(jt>-.1){g.fillStyle='rgba(15,5,18,.45)';g.beginPath();g.ellipse(x,Y(0,pz),s*.3,s*.07,0,0,7);g.fill()}
  if(jt>-9){g.save();g.translate(x,y-lp-(diam?0:Math.abs(Math.sin(jam*9))*s*.05));g.rotate(jt?-jt*.35:diam?-.3:(S.tx||0));lukisAvatar(g,0,0,s,simpan.av,diam?0:jam*(S.kini>S.v?17:12),true,lp>0||jt<0);g.restore()}
  if(S.henti>0){for(let i=0;i<5;i++){const a=jam*5+i*1.257;g.fillStyle='#ffd45e';g.beginPath();g.arc(x+Math.cos(a)*s*.32,y-s*1.12+Math.sin(a)*s*.08,s*.035,0,7);g.fill()}}}
 if(G&&!sp&&gz<pz)pintu(G,gz);
 // garisan angin masa boost
 if(main&&!tenang&&S.mode=='lari'&&S.kini>S.v*1.5){const k=had(S.kini/S.v-1.5),R=Math.hypot(W,H)*.55;g.strokeStyle='#fff';g.lineCap='round';for(let i=0;i<22;i++){const a=hash(i)*6.283,t=(hash(i+9)+jam*3)%1,q=R*(.42+t*.6),l=R*(.08+t*.14);g.globalAlpha=.5*k*t;g.lineWidth=1+t*2.5;g.beginPath();g.moveTo(W/2+Math.cos(a)*q,hy+Math.sin(a)*q);g.lineTo(W/2+Math.cos(a)*(q+l),hy+Math.sin(a)*(q+l));g.stroke()}g.globalAlpha=1}
 // kabus dan zarah
 for(let i=0;i<14;i++){const t=(jam*.12+hash(i))%1;g.globalAlpha=.5*Math.sin(t*3.14);g.fillStyle=T.zarah;g.fillRect(W*hash(i+40)+Math.sin(jam+i)*20,H*(1-t*.8),2.5,2.5)}g.globalAlpha=1;
 g.drawImage(tepi,0,0,W,H);
 if(main&&S.nyawa==1&&S.mode=='lari'){g.fillStyle=`rgba(190,20,30,${.1+.07*Math.sin(jam*5)})`;g.fillRect(0,0,W,H)}
 if(S.kejut!=null&&jam-S.kejut<.75&&S.mode=='lari'){const t=(jam-S.kejut)/.75;lukisHantu(g,W/2,H*(.62+.1*t),Math.min(W,H)*(.45+.9*licin(t*2)),jam*3,1-licin((t-.6)/.4),1,S.lv==3?T.raja:T.jin)}
 if(!main){lukisHantu(g,W*.1,H*.6,Math.min(H,W*1.5)*.24,jam,.85,.5,JH);lukisHantu(g,W*.93,H*.42,Math.min(H,W*1.5)*.15,jam+2,.7,.3,JH)}}
let akhir=0,lambat=0,ukur=0;
function bingkai(n){const dt=Math.min(.05,(n-akhir)/1000||0);
 if(akhir&&n-akhir<200){lambat+=n-akhir;if(++ukur==60){if(lambat/60>27&&skala>.8){skala=Math.max(.8,Math.min(skala,devicePixelRatio||1)*.75);saiz()}lambat=ukur=0}}
 akhir=n;if(S.mode!='jeda')kemas(dt);lukis();requestAnimationFrame(bingkai)}

// ===== Menu =====
const IKON=s=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.200" style="vertical-align:middle"><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9z"/>${s?'<path d="m17 9 5 6m0-6-5 6"/>':'<path d="M16.500 8.500a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/>'}</svg> `;
function lukisMenu(){[...$('av').children].forEach((b,i)=>b.setAttribute('aria-pressed',i==simpan.av));const a=AVATAR[simpan.av];$('nama').textContent=`${a[0]}: ${a[1]}`;
 $('s0').setAttribute('aria-pressed',!simpan.gila);$('s1').setAttribute('aria-pressed',simpan.gila);$('suara').innerHTML=IKON(simpan.senyap)+(simpan.senyap?'Senyap':'Bunyi');
 const op=simpan.op,LEVEL=OP[op].level,rk=rek(op),pl=simpan.pl[op];[...$('op').children].forEach((b,i)=>b.setAttribute('aria-pressed',i==op));
 $('lv').innerHTML=LEVEL.map((l,i)=>`<button id="l${i}" ${terbuka(op,i)?'':'disabled'} aria-pressed="${i==pl}"><b>Level ${i+1}</b>${l.label}<br>${rk[i].b?`${rk[i].b}/3 bintang`:terbuka(op,i)?'Belum tamat':'Terkunci'}</button>`).join('');
 LEVEL.forEach((_,i)=>$('l'+i).onclick=()=>{simpan.pl[op]=i;tulis();lukisMenu();B.mula();B.tekan();$('l'+i).focus({preventScroll:true})});$('mula').textContent=`Mula ${OP[op].nama} Level ${pl+1}`}
$('op').innerHTML=OP.map(o=>`<button><b>${o.t}</b>${o.nama}</button>`).join('');[...$('op').children].forEach((b,i)=>b.onclick=()=>{simpan.op=i;tulis();lukisMenu();B.mula();B.tekan()});
$('av').innerHTML=AVATAR.map(a=>`<button aria-label="${a[0]}, ${a[1]}"><canvas width="172" height="200"></canvas></button>`).join('');
[...$('av').children].forEach((b,i)=>{lukisAvatar(b.firstChild.getContext('2d'),86,192,152,i,0,false);b.onclick=()=>{simpan.av=i;tulis();lukisMenu();B.mula();B.tekan()}});
$('s0').onclick=()=>{simpan.gila=false;tulis();lukisMenu();B.mula();B.gelak(.45,0,false)};$('s1').onclick=()=>{simpan.gila=true;tulis();lukisMenu();B.mula();B.gelak(.6,0,true)};
$('suara').onclick=()=>{simpan.senyap=!simpan.senyap;B.mula();B.senyap(simpan.senyap);tulis();lukisMenu();B.tekan()};
$('mula').onclick=mula;$('jeda').onclick=jeda;for(let i=0;i<3;i++)$('j'+i).addEventListener('pointerdown',e=>{e.preventDefault();jawab(i)}),$('j'+i).onclick=()=>jawab(i);
addEventListener('keydown',e=>{if(e.repeat)return;const k={1:0,2:1,3:2,ArrowLeft:0,ArrowDown:1,ArrowUp:1,ArrowRight:2}[e.key];if(S.mode=='lari'){if(k!=null){e.preventDefault();jawab(k)}else if(e.key=='Escape'||e.key=='p')jeda()}else if(S.mode=='jeda'&&e.key=='Escape')sambung()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){jeda();B.tidur()}else if(S.mode!='jeda')B.bangun()});
addEventListener('resize',saiz);
B.senyap(simpan.senyap);tema=rnd(16);T=TEMA[tema];dunia=tema>>2;tk=tema&3;saiz();menu();requestAnimationFrame(bingkai);
document.fonts&&document.fonts.load('800 20px "Baloo 2"').catch(()=>{});
// ===== Web app: install ke skrin utama dan main tanpa internet =====
if('serviceWorker'in navigator&&document.querySelector('link[rel=manifest]'))navigator.serviceWorker.register('sw.js').catch(()=>{});
let ajak=null;const pasang=$('pasang');if(pasang){addEventListener('beforeinstallprompt',e=>{e.preventDefault();ajak=e;pasang.hidden=false});pasang.onclick=async()=>{if(!ajak)return;ajak.prompt();await ajak.userChoice;ajak=null;pasang.hidden=true};addEventListener('appinstalled',()=>pasang.hidden=true)}
// Butang Back Android: jeda dahulu, jangan terus keluar
if(matchMedia('(display-mode:fullscreen),(display-mode:standalone)').matches){history.pushState(1,'');addEventListener('popstate',()=>{if(S.mode=='menu')return history.back();if(S.mode=='lari')jeda();else menu();history.pushState(1,'')})}
}
