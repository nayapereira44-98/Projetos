const W=1080,H=1920,cv=document.getElementById('c');cv.width=W;cv.height=H;const x=cv.getContext('2d');
const BO='#45171B',CH='#2A0B0F',SE='#EFE7D8',LA='#B3261E',AZ='#1F77B6',CL='#8FD0EC',VE='#D9EFC9',PE='#C98A64',AM='#F2B23E',PA='#F6E7B8';
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),p=(t,a,d)=>cl((t-a)/d),out=v=>1-Math.pow(1-v,4),io=v=>v<.5?4*v**3:1-4*(1-v)**3,mix=(a,b,v)=>a+(b-a)*v,mola=v=>v<=0?0:v>=1?1:1-Math.exp(-6.5*v)*Math.cos(11*v);
const SF='"Instrument Serif"',HK='"Hanken Grotesk"',PI=Math.PI;
const G=(cx,cy,s,g,f,sy)=>{x.save();x.translate(cx,cy);x.rotate(g||0);x.scale(s,sy??s);f();x.restore()};
const pinta=(cor,l=10,tr=CH)=>{x.lineJoin=x.lineCap='round';if(cor){x.fillStyle=cor;x.fill()}if(l){x.lineWidth=l;x.strokeStyle=tr;x.stroke()}};
const ret=(a,b,c,d,r,cor,l=10)=>{x.beginPath();x.roundRect(a,b,c,d,r);pinta(cor,l)},cir=(a,b,r,cor,l=10)=>{x.beginPath();x.arc(a,b,r,0,7);pinta(cor,l)};
const membro=(pts,g,cor)=>{for(const [l,c] of[[g+20,CH],[g,cor]]){x.beginPath();x.moveTo(...pts[0]);x.quadraticCurveTo(...pts[1],...pts[2]);x.lineCap='round';x.lineWidth=l;x.strokeStyle=c;x.stroke()}};
const tx=(s,a,b,z,cor=CH,f=HK,peso=600,al='center')=>{x.font=`${peso} ${z}px ${f}`;x.textAlign=al;x.textBaseline='middle';x.fillStyle=cor;x.letterSpacing=f===SF?(-.02*z)+'px':'0px';x.fillText(s,a,b);x.letterSpacing='0px'};
const fundo=c=>{x.fillStyle=c;x.fillRect(-20,-20,W+40,H+40)};
const pisca=t=>{const q=t%2.7;return q<.16?Math.sin(q/.16*PI):0};
function olhos(d,y,r,t,o={}){if(pisca(t+(o.f||0))+(o.sono||0)>.8){for(const s of[-1,1]){x.beginPath();x.moveTo(s*d-r*.85,y);x.quadraticCurveTo(s*d,y+r*.6,s*d+r*.85,y);pinta(0,9)}return}for(const s of[-1,1]){x.save();x.translate(s*d,y);x.scale(1,Math.max(.08,1-pisca(t+(o.f||0))-(o.sono||0)));cir(0,0,r,'#fff',8);x.beginPath();x.arc((o.ox||0)*r*.4,(o.oy||0)*r*.4,r*.52,0,7);pinta(CH,0);x.beginPath();x.arc((o.ox||0)*r*.4+r*.16,(o.oy||0)*r*.4-r*.2,r*.15,0,7);pinta('#fff',0);x.restore()}}
function boca(y,m,l=30){x.beginPath();if(m==='o'){x.ellipse(0,y,15,20,0,0,7);pinta(CH,0);return}if(m==='ri'){x.moveTo(-l,y-8);x.quadraticCurveTo(0,y+l*1.35,l,y-8);x.closePath();pinta('#7d1f24',8);return}
  if(m==='reta'){x.moveTo(-l,y);x.lineTo(l,y)}else if(m==='sorri'){x.moveTo(-l,y-5);x.quadraticCurveTo(0,y+24,l,y-5)}else{x.moveTo(-l,y+8);x.bezierCurveTo(-l*.4,y-18,l*.3,y+22,l,y-4)}pinta(0,9)}
function cabeca(t,o={}){ // Ana, centro da cabeça em 0,0
  cir(6,-138,62,'#3a1a14');x.beginPath();x.ellipse(0,-6,142,140,0,0,7);pinta('#3a1a14');cir(-128,18,24,PE);cir(128,18,24,PE);x.beginPath();x.ellipse(0,14,122,118,0,0,7);pinta(PE);
  x.beginPath();x.moveTo(-124,-6);x.bezierCurveTo(-116,-104,-40,-128,8,-120);x.bezierCurveTo(80,-124,124,-70,124,-6);x.bezierCurveTo(98,-44,50,-62,20,-76);x.bezierCurveTo(-20,-46,-80,-34,-124,-6);pinta('#3a1a14');
  olhos(48,18,30,t,o);const s=o.s||0;for(const k of[-1,1]){x.beginPath();x.moveTo(k*26,-30+s*-12);x.lineTo(k*72,-30+s*12);pinta(0,9)}
  x.beginPath();x.moveTo(-4,40);x.quadraticCurveTo(8,52,-6,56);pinta(0,7);boca(84,o.m||'sorri');
  if(o.suor){x.beginPath();x.moveTo(104,-60);x.quadraticCurveTo(130,-22,106,-18);x.quadraticCurveTo(82,-22,104,-60);pinta(CL,7)}}
function ana(t,o={}){ // pés em 0,0
  const e=o.e||[[-92,-520],[-190,-430],[-150,-330]],d=o.d||[[92,-520],[190,-430],[150,-330]];
  membro([[-48,-290],[-52,-150],[-54,-26]],58,AZ);membro([[48,-290],[52,-150],[54,-26]],58,AZ);
  for(const k of[-1,1]){x.beginPath();x.ellipse(k*66,-8,52,26,0,0,7);pinta(SE)}
  ret(-26,-620,52,70,20,PE);x.beginPath();x.moveTo(-104,-540);x.quadraticCurveTo(-96,-572,-50,-576);x.lineTo(50,-576);x.quadraticCurveTo(96,-572,104,-540);x.lineTo(96,-280);x.quadraticCurveTo(0,-256,-96,-280);x.closePath();pinta(LA);
  G(0,-700+Math.sin(t*2)*4,1,o.g||0,()=>cabeca(t,o));if(o.atras)o.atras();membro(e,42,LA);membro(d,42,LA);cir(...e[2],30,PE);cir(...d[2],30,PE)}
function balao(s,cx,cy,e,o={}){if(e<=0.01)return;G(cx,cy,e,o.g||0,()=>{const z=o.z||50;x.font=`600 ${z}px ${HK}`;const l=x.measureText(s).width+z*1.6,h=z*2.1,r=h*.42;x.beginPath();x.roundRect(-l/2,-h/2,l,h,o.dir?[r,r,8,r]:[r,r,r,8]);pinta(o.cor||'#fff');tx(s,0,3,z)})}
function cozinha(t,c1,c2,noite,liso){fundo(c1);x.fillStyle=c2;for(let i=0;i<7;i++)x.fillRect(i*180-30,0,80,1330);
  if(!liso){ret(110,340,270,290,24,noite?'#123a5e':'#BFE3F5');if(!noite)cir(300,430,38,AM,0);x.beginPath();x.moveTo(245,340);x.lineTo(245,630);x.moveTo(110,485);x.lineTo(380,485);pinta(0,10);
  ret(700,560,300,26,8,'#8a4a3a',8);ret(730,470,70,90,12,VE,8);ret(820,440,60,120,12,'#BFE3F5',8);ret(900,490,76,70,12,PA,8)}
  x.fillStyle=BO;x.fillRect(-20,1330,W+40,700);x.fillStyle='#5c2329';x.fillRect(-20,1330,W+40,26)}
function bolo(cx,cy,e=1,g=0){if(e<=0)return;G(cx,cy,e,g,()=>{x.beginPath();x.ellipse(0,8,190,26,0,0,7);pinta('#fff');ret(-140,-120,280,126,22,'#8a4a3a');ret(-96,-214,192,104,20,'#8a4a3a');
  for(const [l,y,n] of[[140,-120,5],[96,-214,4]]){x.beginPath();x.moveTo(-l,y+14);x.quadraticCurveTo(-l,y-14,-l+26,y-14);x.lineTo(l-26,y-14);x.quadraticCurveTo(l,y-14,l,y+14);const q=2*l/n;for(let i=0;i<n;i++)x.quadraticCurveTo(l-q*(i+.5),y+[78,48][i%2],l-q*(i+1),y+14);x.closePath();pinta('#F3B9B4')}
  x.beginPath();x.moveTo(4,-262);x.quadraticCurveTo(12,-300,40,-304);pinta(0,8);cir(0,-246,26,LA)})}
function tel(cx,cy,e,g,f){if(e<=0)return;G(cx,cy,e,g,()=>{ret(-46,-80,92,160,18,CH,0);ret(-36,-66,72,132,8,SE,0);if(f)f()})}function digita(s,t,a,d){return s.slice(0,Math.floor(s.length*p(t,a,d)))}
