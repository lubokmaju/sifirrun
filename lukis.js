// Lukisan watak dan hantu
const AVATAR=[['Kiub','Budak kampung berani','#e8b48a','#2f7fc4','#33324a','#3b2416'],['Bayang','Ninja senyap','#30303f','#30303f','#1d1d28','#30303f'],['Bolt','Robot lampu suluh','#aab7bd','#d8812c','#6d7b82','#aab7bd'],['Oyen','Kucing garang','#ee8f35','#ee8f35','#d47522','#ee8f35'],['Melur','Srikandi pemburu hantu','#c98f63','#b52b56','#5b2a63','#1c1218']];
// x,y = tapak kaki, s = tinggi, ph = fasa larian, back = nampak dari belakang
function lukisAvatar(c,x,y,s,k,ph,back,riang){const [,,skin,top,leg,hair]=AVATAR[k],u=s/30;c.save();c.translate(x,y);c.scale(u,u);
 const R=(X,Y,w,h,f)=>{c.fillStyle=f;c.fillRect(X,Y,w,h);c.fillStyle='rgba(0,0,0,.2)';c.fillRect(X+w*.76,Y,w*.24,h)},P=(X,Y,w,h,f)=>{c.fillStyle=f;c.fillRect(X,Y,w,h)};
 const a=Math.sin(ph)*3.2,l=Math.max(0,-a),r=Math.max(0,a),arm=k==4||k==0?skin:top;
 if(k==3&&back){c.save();c.translate(0,-9);c.rotate(.5+Math.sin(ph)*.3);R(-1,-10,2,10,skin);P(-1,-10,2,3,'#fff');c.restore()}
 R(-4.5,-8,4,8-r,leg);R(.5,-8,4,8-l,leg);P(-4.5,-2-r,4,2,'#191019');P(.5,-2-l,4,2,'#191019');
 if(riang){R(-8.2,-26+a*.3,3.4,8.5,arm);R(4.8,-26-a*.3,3.4,8.5,arm)}else{R(-8.2,-17.5+a*.6,3.4,8.5,arm);R(4.8,-17.5-a*.6,3.4,8.5,arm)}
 R(-4.8,-18,9.6,10.5,top);
 if(k==1)P(-4.8,-10,9.6,1.6,'#d92d2a');if(k==2)P(-2,-15,4,4,back?'#6d7b82':'#fff2a8');if(k==4)P(-4.8,-11,9.6,1.6,'#f2c14e');
 if(k==0&&back){R(-3.6,-17,7.2,7.5,'#c9402f');P(-3.6,-13,7.2,1,'#8d2418')}
 R(-6.5,-30,13,12,skin);
 if(k==0){P(-6.5,-30,13,back?9:3.4,hair);if(!back)P(-6.5,-27,2,3,hair)}
 if(k==1){P(-6.5,-26,13,2,'#d92d2a');if(!back)P(-5,-26,10,3.4,'#e8b48a');else{P(-1,-25,2,6+a*.3,'#d92d2a');P(1.5,-25,2,4.5-a*.3,'#b01f20')}}
 if(k==2){P(-.6,-34,1.2,4,'#6d7b82');P(-1.6,-35.5,3.2,2.4,'#ff4a3a');if(back)P(-4,-27,8,5,'#6d7b82')}
 if(k==3){for(const e of[-1,1]){c.fillStyle=skin;c.beginPath();c.moveTo(e*6.5,-30);c.lineTo(e*5.8,-34.5);c.lineTo(e*2,-30);c.fill()}for(const q of[-3.5,-.6,2.3])P(q,-30,1.3,back?6:3,'#b85c14')}
 if(k==4){P(-6.5,-30,13,back?12:3,hair);if(back)R(-2,-19,4,9,hair);P(2.5,-32,5,3.4,'#fff');P(4.2,-31,1.6,1.4,'#f2c14e');if(!back)P(-6.5,-27,1.6,8,hair)}
 if(!back){const ey=k==1?-25.3:-25,ec=k==2?'#6ff0ff':'#fff';for(const e of[-4,1.4]){P(e,ey,2.6,2.2,ec);P(e+.9,ey+.4,1.2,1.6,'#160d18')}
  if(k==3){P(-1,-22,2,1.2,'#7a2d18');P(-2.5,-20.6,5,.8,'#7a2d18')}else if(k!=1)P(-2,-20.8,4,riang?1.6:1,k==2?'#33414a':'#7a2d2d')}
 c.restore()}
// buka = bukaan mulut 0..1, jenis: 0 hantu kuil, 1 rambut panjang, 2 tengkorak berjubah, 3 Raja Hantu, 4 kepala labu, 5 lanun, 6 cikgu, 7 Raja Labu
const KAIN=[['#f1f5e4','#cfdcc9','170,200,190'],['#eef5ee','#a4c9bd','110,165,155'],['#8d7cab','#5a4c76','60,48,84'],['#ffcfae','#d9483a','140,20,24'],['#6b7a3a','#3f4d24','40,54,24'],['#e4f6f2','#8fc4cc','60,120,140'],['#f3edf7','#b9a9cf','110,90,140'],['#7a4a9a','#4a2468','44,16,66']];
function mahkota(c){c.fillStyle='#f2b632';c.beginPath();c.moveTo(-.36,-.86);c.lineTo(-.44,-1.28);c.lineTo(-.21,-1.06);c.lineTo(0,-1.38);c.lineTo(.21,-1.06);c.lineTo(.44,-1.28);c.lineTo(.36,-.86);c.quadraticCurveTo(0,-.98,-.36,-.86);c.fill();c.fillStyle='#d92d2a';for(const[a,b]of[[-.2,-.99],[0,-1.04],[.2,-.99]]){c.beginPath();c.arc(a,b,.04,0,7);c.fill()}}
// biji labu berukir, dipakai oleh hantu labu dan hiasan hutan
function lukisLabu(c,x,y,r,nyala='#ffd45e'){c.save();c.translate(x,y);c.scale(r,r);for(const[a,w,f]of[[-.55,.5,'#c9581a'],[.55,.5,'#a84512'],[-.28,.52,'#e8772a'],[.28,.52,'#cf6420'],[0,.46,'#f28a35']]){c.fillStyle=f;c.beginPath();c.ellipse(a,0,w,.8,0,0,7);c.fill()}c.fillStyle='#4f6b2a';c.fillRect(-.1,-1.08,.22,.34);
 c.fillStyle=nyala;for(const e of[-1,1]){c.beginPath();c.moveTo(e*.62,-.38);c.lineTo(e*.16,-.1);c.lineTo(e*.6,-.02);c.fill()}c.beginPath();c.moveTo(-.66,.16);c.lineTo(-.4,.26);c.lineTo(-.28,.16);c.lineTo(-.1,.28);c.lineTo(.1,.17);c.lineTo(.28,.28);c.lineTo(.42,.17);c.lineTo(.66,.16);c.quadraticCurveTo(.4,.62,.1,.56);c.lineTo(0,.44);c.lineTo(-.12,.57);c.quadraticCurveTo(-.45,.6,-.66,.16);c.fill();c.restore()}
function lukisHantu(c,x,y,s,t,al,buka=.3,jenis=0){const kn=KAIN[jenis];if(al<=0)return;c.save();c.translate(x,y+Math.sin(t*2+s)*s*.05);c.scale(s,s);c.globalAlpha=al;const q=c.createLinearGradient(0,-1,0,.6);q.addColorStop(0,kn[0]);q.addColorStop(.45,kn[1]);q.addColorStop(1,`rgba(${kn[2]},0)`);
 if(jenis==1){c.fillStyle='#120b16';c.beginPath();c.moveTo(0,-1.08);c.bezierCurveTo(-.62,-1.08,-.6,-.3,-.56,.42);c.lineTo(-.3,.3);c.lineTo(.3,.3);c.lineTo(.56,.42);c.bezierCurveTo(.6,-.3,.62,-1.08,0,-1.08);c.fill()}
 c.fillStyle=q;
 for(const e of[-1,1]){c.beginPath();c.moveTo(e*.3,-.35);c.quadraticCurveTo(e*.62,-.42-.1*Math.sin(t*3+e),e*.66,-.68-.08*Math.sin(t*3+e));c.quadraticCurveTo(e*.78,-.3,e*.34,-.02);c.fill()}
 c.beginPath();c.moveTo(-.42,.6);c.bezierCurveTo(-.5,-.3,-.45,-1,0,-1);c.bezierCurveTo(.45,-1,.5,-.3,.42,.6);for(let i=0;i<4;i++)c.quadraticCurveTo(.32-i*.21,.35+.1*Math.sin(t*4+i),.21-i*.21,.6);c.fill();
 if(jenis==4||jenis==7){lukisLabu(c,0,-.55+.02*buka,.46+.05*buka);if(jenis==7){c.translate(0,-.12);mahkota(c)}c.restore();return}
 if(jenis==2){c.fillStyle='#2c2340';c.beginPath();c.ellipse(0,-.5,.33,.4,0,0,7);c.fill();c.fillStyle='#efe6cf';c.beginPath();c.ellipse(0,-.58,.27,.27,0,0,7);c.fill();c.fillRect(-.16,-.4,.32,.17);c.fillRect(-.14,-.2+.1*buka,.28,.08);c.fillStyle='#2c2340';for(const e of[-.09,-.01,.07])c.fillRect(e,-.3,.02,.07);c.beginPath();c.moveTo(0,-.5);c.lineTo(-.04,-.41);c.lineTo(.04,-.41);c.fill()}
 c.fillStyle='#1b0f20';for(const e of[-.17,.17]){c.beginPath();c.ellipse(e*(jenis==2?.7:1),-.6,.1,jenis==2?.1:.14,e*1.2,0,7);c.fill()}if(jenis!=2){c.beginPath();c.ellipse(0,-.2,.12+.06*buka,.05+.2*buka,0,0,7);c.fill();
 c.fillStyle='#f1f5e4';for(const e of[-.07,.05]){c.beginPath();c.moveTo(e-.03,-.25-.2*buka);c.lineTo(e+.05,-.25-.2*buka);c.lineTo(e+.01,-.13-.18*buka);c.fill()}}
 c.fillStyle=jenis==3?'#ffd45e':jenis==2?'#7dff9a':'#e8372f';for(const e of[-.17,.17]){c.beginPath();c.arc(e*(jenis==2?.7:1),-.57,jenis==3?.05:.035,0,7);c.fill()}
 if(jenis==1){c.fillStyle='#120b16';for(const e of[-1,1]){c.beginPath();c.moveTo(0,-1.06);c.bezierCurveTo(e*.5,-1.04,e*.5,-.5,e*.42,.2);c.lineTo(e*.3,.05);c.lineTo(e*.3,-.55);c.quadraticCurveTo(e*.22,-.86,0,-.9);c.fill()}}
 if(jenis==3){mahkota(c)}
 if(jenis==5){c.fillStyle='#17131f';c.beginPath();c.moveTo(-.62,-.78);c.quadraticCurveTo(-.4,-.98,-.34,-1.12);c.quadraticCurveTo(0,-1.5,.34,-1.12);c.quadraticCurveTo(.4,-.98,.62,-.78);c.quadraticCurveTo(0,-1,-.62,-.78);c.fill();c.strokeStyle='#d9b24a';c.lineWidth=.035;c.beginPath();c.moveTo(-.6,-.78);c.quadraticCurveTo(0,-1,.6,-.78);c.stroke();c.fillStyle='#f1f5e4';c.beginPath();c.arc(0,-1.12,.09,0,7);c.fill();c.fillRect(-.05,-1.06,.1,.08);c.fillStyle='#17131f';c.fillRect(-.055,-1.14,.04,.04);c.fillRect(.015,-1.14,.04,.04);
  c.beginPath();c.ellipse(.17,-.6,.14,.13,0,0,7);c.fill();c.strokeStyle='#17131f';c.lineWidth=.03;c.beginPath();c.moveTo(-.38,-.8);c.lineTo(.42,-.52);c.stroke()}
 if(jenis==6){c.strokeStyle='#d9b24a';c.lineWidth=.035;for(const e of[-.17,.17]){c.beginPath();c.arc(e,-.6,.16,0,7);c.stroke()}c.fillStyle='#221a33';c.fillRect(-.27,-1.02,.54,.16);c.beginPath();c.moveTo(0,-1.3);c.lineTo(.62,-1.1);c.lineTo(0,-.92);c.lineTo(-.62,-1.1);c.fill();c.strokeStyle='#e8372f';c.beginPath();c.moveTo(0,-1.1);c.lineTo(.46,-1.04);c.lineTo(.46,-.78);c.stroke();c.fillStyle='#e8372f';c.fillRect(.41,-.8,.1,.12)}
 c.restore()}
function lukisKelawar(c,x,y,s,t){const f=Math.sin(t*16)*.5;c.fillStyle='#160a1b';c.beginPath();c.moveTo(x,y+s*.25);for(const e of[-1,1]){c.quadraticCurveTo(x+e*s*.5,y+s*.1,x+e*s,y-f*s);c.quadraticCurveTo(x+e*s*.5,y-s*.35-f*s*.4,x,y-s*.12);if(e<0)c.lineTo(x,y+s*.25)}c.fill();c.fillRect(x-s*.12,y-s*.32,s*.08,s*.2);c.fillRect(x+s*.04,y-s*.32,s*.08,s*.2)}
