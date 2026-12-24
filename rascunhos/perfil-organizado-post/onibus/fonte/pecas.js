const O='#2A0B0F',C={bor:'#5E2229',ros:'#D79A8F',cre:'#F6EBDA',mos:'#E9A93C',sal:'#8FA98A',azu:'#8FB4BF',tij:'#C9583F',esc:'#2A0B0F',pap:'#FFFAF0',cin:'#B9ADA1'};
const cl=x=>x<0?0:x>1?1:x,s=(t,a,b)=>cl((t-a)/(b-a)),o3=x=>1-(1-x)**3,io=x=>x<.5?4*x**3:1-(-2*x+2)**3/2,mola=x=>x<=0?0:x>=1?1:1-Math.exp(-6.5*x)*Math.cos(10*x),mix=(a,b,k)=>a+(b-a)*k,sin=Math.sin,rd=i=>{const x=sin(i*127.1+3.7)*43758.5;return x-Math.floor(x)};
const g=(tr,h,ex='')=>`<g transform="${tr}" ${ex}>${h}</g>`,T=(x,y,e=1,r=0)=>`translate(${x} ${y}) scale(${e}) rotate(${r})`;
const R=(x,y,w,h,f,r=0,sw=7,ex='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${sw?`stroke="${O}" stroke-width="${sw}"`:''} ${ex}/>`;
const E=(x,y,rx,ry,f,sw=7,ex='')=>`<ellipse cx="${x}" cy="${y}" rx="${Math.max(0,rx)}" ry="${Math.max(0,ry)}" fill="${f}" ${sw?`stroke="${O}" stroke-width="${sw}"`:''} ${ex}/>`;
const P=(d,f='none',sw=7,c=O,ex='')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
const X=(x,y,t,z,f=O,ex='',fam='Inter',w=700)=>`<text x="${x}" y="${y}" font-family="${fam}" font-size="${z}" font-weight="${w}" fill="${f}" text-anchor="middle" ${ex}>${t}</text>`;
const membro=(d,f,w=40)=>P(d,'none',w+13,O)+P(d,'none',w,f);
// ---- gente. origem nos pes; altura ~560
const rosto=(o)=>{const m=o.olho||'ok',b=o.boca||'sorri',pis=o.pisca?.08:1;let h='';const ex=[-38,38];
 ex.forEach((x,i)=>{h+=m=='feliz'?P(`M${x-17} -432q17 -22 34 0`,'none',9):m=='cansada'?P(`M${x-18} -438h36`,'none',9)+E(x,-430,10,8,O,0)+P(`M${x-14} -408q14 9 28 0`,'none',5,'#8d5a4a'):m=='susto'?E(x,-436,22,26,'#fff',6)+E(x+(o.olha||0)*8,-434,8,9,O,0):E(x+(o.olha||0)*7,-436,12,16*pis,O,0)+(pis>.5?E(x+4+(o.olha||0)*7,-442,4,5,'#fff',0):'');
 const y=m=='susto'?-486:-474,k=i?-1:1,t=o.sob||0;h+=P(`M${x-19} ${y+k*t*-9}L${x+19} ${y+k*t*9}`,'none',9,o.cabC||O)});
 h+=P('M-7 -412q7 8 14 0','none',5,O)+E(-66,-404,18,11,'#d9604f',0,'opacity=".28"')+E(66,-404,18,11,'#d9604f',0,'opacity=".28"');
 h+={sorri:P('M-26 -388q26 26 52 0','none',8),aberta:P('M-32 -392h64q-3 40 -32 40t-32 -40z','#8f2a2a',7)+P('M-26 -388h52v9h-52z','#fff',0,'none'),reta:P('M-20 -380h40','none',8),triste:P('M-24 -374q24 -22 48 0','none',8),o:E(0,-376,15,19,'#8f2a2a',7),fala:E(0,-378,25,6+16*(o.f||0),'#8f2a2a',7),torta:P('M-24 -378q14 -12 24 0t24 -4','none',8)}[b];return h};
function gente(o){const {pele='#B87850',cab='curto',cabC='#2b1a18',blu=C.ros,cal='#4b5a6b',bE=[-95,-190,-100,-110],bD=[95,-190,100,-110],passo=0,semPernas}=o;let h='';
 const a=sin(passo)*34;if(!semPernas)h+=membro(`M-34 -160L${-34+a} -22`,cal,44)+membro(`M34 -160L${34-a} -22`,cal,44)+E(-28+a,-10,38,17,'#3a2422')+E(42-a,-10,38,17,'#3a2422');
 if(cab=='cacho')h+=[[-92,-470,58],[-112,-405,54],[-98,-340,46],[92,-470,58],[112,-405,54],[98,-340,46],[-46,-520,60],[46,-520,60],[0,-535,60]].map(q=>E(q[0],q[1],q[2],q[2],cabC)).join('')+[[-92,-470,52],[-100,-405,50],[-86,-345,42],[92,-470,52],[100,-405,50],[86,-345,42],[-46,-514,54],[46,-514,54],[0,-520,60]].map(q=>E(q[0],q[1],q[2],q[2],cabC,0)).join('');
 if(cab=='longo')h+=P('M-112 -430Q-135 -240 -90 -230H90Q135 -240 112 -430Z',cabC);
 const atras=o.atras?'':'';h+=P('M-66 -318Q0 -345 66 -318Q98 -290 92 -150Q0 -128 -92 -150Q-98 -290 -66 -318Z',blu);
 if(o.colete)h+=P('M-62 -316L-34 -322L-20 -142Q-60 -140 -90 -150Q-96 -286 -62 -316Z',C.bor)+P('M62 -316L34 -322L20 -142Q60 -140 90 -150Q96 -286 62 -316Z',C.bor)+R(32,-262,34,24,C.mos,4,5);
 if(o.listra)h+=P('M-88 -240Q0 -222 88 -240M-91 -200Q0 -180 91 -200','none',12,o.listra);
 h+=P('M-24 -345h48v30q-24 18 -48 0z',pele);
 h+=E(-104,-425,17,22,pele)+E(104,-425,17,22,pele)+P('M-104 -430C-108 -530 108 -530 104 -430C104 -350 60 -332 0 -332S-104 -350 -104 -430Z',pele);
 if(cab=='curto')h+=P('M-108 -440C-118 -548 118 -552 108 -440Q86 -492 30 -488Q-50 -484 -80 -492Q-100 -470 -108 -440Z',cabC);
 if(cab=='longo')h+=P('M-112 -420C-124 -552 124 -552 112 -420Q92 -486 10 -496Q-70 -480 -112 -420Z',cabC);
 if(cab=='coque')h+=E(0,-546,42,38,cabC)+P('M-108 -436C-118 -546 118 -546 108 -436Q70 -500 0 -500T-108 -436Z',cabC);
 if(cab=='careca')h+=P('M-106 -455q-20 40 0 60M106 -455q20 40 0 60','none',26,cabC);
 if(cab=='cacho')h+=P('M-107 -452Q-60 -505 0 -505T107 -452L112 -484Q60 -545 0 -545T-112 -484Z',C.mos)+E(92,-500,20,20,C.mos);
 if(cab=='bone'||o.bone)h+=P('M-104 -462C-104 -560 104 -560 104 -462Z',o.bone||C.sal)+P('M60 -464H150Q150 -446 104 -446H-104Q-112 -464 -104 -464Z',o.bone||C.sal);
 h+=rosto(o);if(o.bigode)h+=P('M-44 -388Q-20 -412 0 -396Q20 -412 44 -388Q20 -378 0 -386Q-20 -378 -44 -388Z',cabC,6);if(o.oculos)h+=E(-38,-436,30,28,'none',6)+E(38,-436,30,28,'none',6)+P('M-8 -438h16','none',6);
 [[-1,bE],[1,bD]].forEach(([k,b])=>{if(!b)return;const d=`M${k*76} -290Q${b[0]} ${b[1]} ${b[2]} ${b[3]}`;h+=membro(d,o.mang||blu,36)+E(b[2],b[3],23,23,pele)});return h+(o.frente||'')}
const BIA={pele:'#8C5437',cab:'cacho',cabC:'#2b1512',blu:C.cre,colete:1,cal:'#6d7f8c'},SR={pele:'#E0AB86',cab:'careca',cabC:'#cfc8c0',bigode:1,oculos:1,blu:C.sal,cal:'#7a5a48'};
const POVO=[{pele:'#E8B48F',cab:'longo',cabC:'#8b3d22',blu:C.mos},{pele:'#6F4330',cab:'curto',cabC:'#1f1210',blu:C.azu},{pele:'#C68A60',cab:'coque',cabC:'#2b1a18',blu:C.ros,listra:'#fff'},{pele:'#F0C6A4',cab:'bone',bone:C.tij,blu:C.sal},{pele:'#8C5437',cab:'longo',cabC:'#1f1210',blu:C.tij},{pele:'#D79E77',cab:'curto',cabC:'#6b3b20',blu:'#c9b6d6',oculos:1},{pele:'#B87850',cab:'coque',cabC:'#c9c1b9',blu:C.bor}];
const tchau=(t,i=0)=>{const a=sin(t*13+i*2)*34;return{bD:[128,-320,118+a,-478],bE:i%3==1?[-128,-320,-118+a,-478]:[-105,-200,-92,-120],olho:'feliz',boca:'aberta'}};
const coracao=(x,y,e,f=C.tij,r=0)=>g(T(x,y,e,r),P('M0 30C-60 -10 -40 -52 -14 -44Q-3 -40 0 -28Q3 -40 14 -44C40 -52 60 -10 0 30Z',f,6));
// ---- onibus de lado, frente para a direita. origem no chao, no centro. largura 940
function onibus(o={}){const {cor=C.mos,giro=0,placa='?',gentes=[],bia={olho:'ok'},porta=0,pula=0,noite=0,faixa=C.cre,som}=o;let h='';const by=-pula;
 let b=P('M-460 -90V-400Q-460 -455 -405 -455H380Q440 -455 455 -390L470 -240V-90Z',cor)+P('M-457 -190H468V-150H-457Z',faixa,6);
 const vid=noite?'#F2C96B':'#D5E6E6';
 [-420,-255,-90,75].forEach((x,i)=>{const id='v'+i;b+=R(x,-410,145,165,vid,16)+(gentes[i]?`<clipPath id="${id}"><rect x="${x+3}" y="-407" width="139" height="159" rx="14"/></clipPath><g clip-path="url(#${id})">${g(T(x+72,-30,.62),gente({...gentes[i],semPernas:1}))}</g>`+R(x,-410,145,165,'none',16):P(`M${x+22} -290l50 -92M${x+50} -278l36 -66`,'none',7,'#fff','opacity=".6"'))});
 b+=`<clipPath id="pb"><path d="M345 -407H385Q412 -405 420 -380L436 -250H345Z"/></clipPath>`+P('M342 -410H385Q415 -408 423 -380L440 -246H342Z',vid)+`<g clip-path="url(#pb)">${g(T(382,-40,.6),gente({...BIA,semPernas:1,...bia}))}</g>`+P('M342 -410H385Q415 -408 423 -380L440 -246H342Z','none');
 b+=R(238,-410,92,318,'#5b4a45',8)+(porta<1?R(238,-410,46*(1-porta)+4,318,vid,6)+R(284+46*porta-4,-410,46*(1-porta)+4,318,vid,6):'')+(porta>.5&&o.dentro?`<clipPath id="pt"><rect x="241" y="-407" width="86" height="312"/></clipPath><g clip-path="url(#pt)">${o.dentro}</g>`:'');
 b+=R(-150,-548,420,92,O,18)+R(-136,-535,392,66,'#F9E7B8',10,0)+X(60,-484,placa,placa.length>10?36:52,O,'letter-spacing="2"','Inter',800);
 b+=E(452,-130,17,20,'#FFF3C4',6)+R(-472,-108,948,30,'#7b6a62',10);if(som)b+=[-400,-270].map((x,i)=>R(x-46,-568,92,112,O,12)+E(x,-512,32+som*6,32+som*6,C.ros,6)+E(x,-512,11,11,O,0)).join('');
 h+=g(`translate(0 ${by})`,b);[-290,130].forEach(x=>{h+=P(`M${x-88} -78A88 88 0 0 1 ${x+88} -78Z`,O,0)+E(x,-66,64,64,'#3d2e2c',8)+E(x,-66,30,30,C.cin,6)+g(`translate(${x} -66) rotate(${giro})`,P('M0 -26V26M-26 0H26','none',5))});return h}
// ---- onibus de frente. origem no chao. largura 640
function frente(o={}){const {cor=C.mos,placa='?',bia={},pula=0,z=120}=o;let b=E(0,-6,350,26,'rgba(42,11,15,.22)',0)+R(-262,-90,96,88,'#3d2e2c',18)+R(166,-90,96,88,'#3d2e2c',18);
 let c=P('M-310 -70V-690Q-310 -780 -220 -780H220Q310 -780 310 -690V-70Z',cor)+R(-262,-742,524,150,O,22)+R(-244,-726,488,118,'#F9E7B8',12,0)+(o.placaH||X(0,-625,placa,z,O,'letter-spacing="4"','Inter',800));
 c+=R(-270,-570,540,310,'#D5E6E6',34)+`<clipPath id="pf"><rect x="-266" y="-566" width="532" height="302" rx="31"/></clipPath><g clip-path="url(#pf)">${P('M-240 -300L-90 -560M-190 -290L-60 -520','none',14,'#fff','opacity=".5"')}${o.vazio?'':g(T(0,-24,.98),gente({...BIA,semPernas:1,...bia}))}${P('M-100 -250A104 82 0 0 1 100 -250','none',26,O)}${P('M-100 -250A104 82 0 0 1 100 -250','none',12,'#6b5a55')}</g>`+R(-270,-570,540,310,'none',34);
 c+=P('M-310 -540h-44v96h30M310 -540h44v96h-30','none',14)+R(-376,-470,48,100,O,14)+R(328,-470,48,100,O,14)+E(-210,-165,46,46,'#FFF3C4')+E(210,-165,46,46,'#FFF3C4')+R(-110,-205,220,70,C.cre,12)+X(0,-156,o.chapa||'BIA 2027',40)+R(-330,-108,660,44,'#7b6a62',14);
 return b+g(`translate(0 ${-pula})`,c)}
// ---- cenarios
const W=1080,H=1920;
const ceu=(a,b)=>`<defs><linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect x="-300" y="-200" width="1700" height="2400" fill="url(#ceu)"/>`;
const nuvem=(x,y,e)=>g(T(x,y,e),P('M-110 30Q-150 30 -140 -5Q-125 -40 -85 -28Q-70 -80 -10 -70Q30 -100 65 -50Q120 -60 125 -10Q140 30 95 30Z','#FFFAF0',6));
const casa=(x,y,w,h,f,t)=>R(x,y-h,w,h,f)+P(`M${x-24} ${y-h}L${x+w/2} ${y-h-100}L${x+w+24} ${y-h}Z`,t)+R(x+w*.16,y-h+50,w*.26,82,'#D5E6E6',8)+R(x+w*.58,y-h+50,w*.26,82,'#D5E6E6',8)+R(x+w*.38,y-130,w*.24,130,O==t?C.cre:'#7a4a3a',6);
const arv=(x,y,e=1,f=C.sal)=>g(T(x,y,e),R(-16,-150,32,150,'#7a4a3a',4)+E(0,-230,96,108,f)+P('M-40 -250q18 -36 50 -40','none',8,'#fff','opacity=".35"'));
const rua=(y,dx=0,c1='#F2C9B4',c2='#FBEBD6')=>ceu(c1,c2)+nuvem(220-dx*.05,330,1)+nuvem(850-dx*.05,480,.8)+[-2,-1,0,1,2,3,4,5,6,7].map(i=>{const x=i*330-((dx*.45)%660)-40;return casa(x,y-60,250,250+rd((i+20)%2+3)*110,[C.ros,'#EBD3A6','#B9CBBE','#D9B7A6'][(i+20)%2+0],[C.bor,C.tij][(i+20)%2])}).join('')+[-1,0,1,2,3].map(i=>arv(i*660-((dx*.45)%660)+262,y-50,.95)).join('')+R(-300,y-60,1700,90,'#E6D6C0',0)+R(-300,y+28,1700,900,'#8b7b78',0)+[-1,0,1,2,3,4,5,6].map(i=>R(i*260-(dx%260),y+250,150,18,C.cre,6,0)).join('');
const noite=(y,dx=0)=>ceu('#2b1a3a','#6b3a4a')+[...Array(26)].map((_,i)=>E(rd(i)*1080,rd(i+50)*760+60,3+rd(i+9)*4,3+rd(i+9)*4,'#FBEBD6',0)).join('')+E(830,330,88,88,'#FBEBD6')+E(862,306,70,70,'#3a2140',0)+[-1,0,1,2,3,4,5].map(i=>{const x=i*330-((dx*.45)%660);return casa(x,y-60,250,250+rd((i+20)%2+3)*110,['#5b3a4c','#4b3850'][(i+20)%2],'#2A0B0F').replaceAll('#D5E6E6',(i+20)%2?'#4b3f55':'#F2C96B')}).join('')+R(-300,y-60,1700,90,'#54404c',0)+R(-300,y+28,1700,900,'#3a2d38',0)+[-1,0,1,2,3,4,5].map(i=>R(i*260-(dx%260),y+250,150,18,'#8b7b78',6,0)).join('');
const raios=(a,b,t)=>`<rect x="-300" y="-200" width="1700" height="2400" fill="${a}"/>`+g(`translate(540 860) rotate(${t*8})`,[...Array(14)].map((_,i)=>g(`rotate(${i*360/14})`,`<path d="M0 0L-170 -1700H170Z" fill="${b}"/>`)).join(''));
const parede=(a,b)=>`<rect x="-300" y="-200" width="1700" height="2400" fill="${a}"/>`+[...Array(14)].map((_,i)=>`<rect x="${i*120-200}" y="-200" width="60" height="2400" fill="${b}"/>`).join('');
const balao=(x,y,w,h,txt,o={})=>g(T(x,y,o.e??1),P(`M${-w/2+40} ${-h/2}H${w/2-40}Q${w/2} ${-h/2} ${w/2} ${-h/2+40}V${h/2-40}Q${w/2} ${h/2} ${w/2-40} ${h/2}H${(o.px??0)+34}L${(o.px??0)+(o.lx??-20)} ${h/2+62}L${(o.px??0)-26} ${h/2}H${-w/2+40}Q${-w/2} ${h/2} ${-w/2} ${h/2-40}V${-h/2+40}Q${-w/2} ${-h/2} ${-w/2+40} ${-h/2}Z`,'#FFFDF8')+txt);
const pino=(x,y,e,f=C.tij)=>g(T(x,y,e),E(0,4,26,9,'rgba(42,11,15,.25)',0)+P('M0 0C-14 -40 -48 -60 -48 -98A48 48 0 0 1 48 -98C48 -60 14 -40 0 0Z',f)+E(0,-98,18,18,C.pap,6));
const bandeira=(x,y,e,t=0)=>g(T(x,y,e),P('M0 0V-190','none',12)+P(`M4 -190Q50 ${-215+sin(t*6)*8} 92 -186T160 -190V-100Q120 ${-84+sin(t*6)*8} 88 -100T4 -100Z`,C.tij));
