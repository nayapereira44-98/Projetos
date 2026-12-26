const RO='#E8B7AE',NO='#16283f',VD='#A9CF93',AO='#1F77B6';
// texto com quebra de linha. devolve o y de baixo
function par(s,a,y,l,z,cor=CH,o={}){const f=o.f||HK,pe=o.pe||(f===SF?400:600),al=o.al||'left',en=z*(o.en||(f===SF?.98:1.28));x.font=`${pe} ${z}px ${f}`;x.letterSpacing=f===SF?(-.02*z)+'px':'0px';const r=[];for(const b of s.split('\n')){let c='';for(const p of b.split(' ')){const q=c?c+' '+p:p;if(x.measureText(q).width>l&&c){r.push(c);c=p}else c=q}r.push(c)}
  if(!o.mede)r.forEach((c,i)=>tx(c,a,y+en*(i+.5),z,cor,f,pe,al));x.letterSpacing='0px';return y+en*r.length}
const tit=(s,y,z,cor,l=920,a=80)=>par(s,a,y,l,z,cor,{f:SF});
const num=(n,a,b,cor,ct=CH,r=52)=>{cir(a,b,r,cor,8);tx(String(n),a,b+4,r*1.15,ct,HK,800)};
const entra=(t,a,f,dy=60)=>{const e=out(p(t,a,.45));if(e<=0)return;x.save();x.globalAlpha=e;x.translate(0,(1-e)*dy);f();x.restore()};
const raios=(cor,cx=540,cy=1100,n=14,g=0)=>{x.save();x.translate(cx,cy);x.rotate(g);x.fillStyle=cor;for(let i=0;i<n;i++){x.beginPath();x.moveTo(0,0);x.arc(0,0,2100,i*2*PI/n,(i+.5)*2*PI/n);x.closePath();x.fill()}x.restore()};
const parede=(a,b)=>{fundo(a);x.fillStyle=b;for(let i=0;i<7;i++)x.fillRect(i*180-30,0,80,H)};
const chao=(y,a,b)=>{x.fillStyle=a;x.fillRect(-20,y,W+40,H);x.fillStyle=b;x.fillRect(-20,y,W+40,24)};
const ficticio=(y,cor=CH)=>tx('Exemplo fictício',80,y,38,cor,HK,600,'left');
const foto2=(cx,cy,l,h,g,rot,f)=>G(cx,cy,1,g,()=>{ret(-l/2-26,-h/2-26,l+52,h+146,14,'#fff');x.save();x.beginPath();x.rect(-l/2,-h/2,l,h);x.clip();f();x.restore();ret(-l/2,-h/2,l,h,2,0,7);tx(rot,0,h/2+58,50,CH,HK,700)});
const fone=(cx,cy,e,g,f)=>G(cx,cy,e,g,()=>{ret(-310,-430,620,900,80,CH,0);ret(-282,-402,564,844,56,SE,0);f()});
const janela=(a,b,l,h,ceu,sol)=>{ret(a,b,l,h,18,ceu);if(sol)cir(a+l*.72,b+h*.28,l*.14,AM,0);x.beginPath();x.moveTo(a+l/2,b);x.lineTo(a+l/2,b+h);x.moveTo(a,b+h/2);x.lineTo(a+l,b+h/2);pinta(0,12)};
const casa=(a,b,cor)=>{x.beginPath();x.moveTo(a-26,b);x.lineTo(a-8,b+20);x.lineTo(a+28,b-22);pinta(0,13,cor)};
const S={};
const FE=[[-92,-520],[-190,-430],[-150,-330]],FD=[[92,-520],[215,-500],[180,-640]];
// ---------- 28/12
S['28-12_1']=t=>{parede('#F6E7B8','#F0DB9C');chao(1700,BO,'#5c2329');tit('Antes do ano virar, anote três coisas',290,152,CH);
  G(620,1690,1.1,0,()=>{ana(t,{m:'sorri',ox:-.6,oy:-.7,g:-.05,e:[[-92,-520],[-240,-430],[-150,-400]],d:[[92,-520],[235,-420],[120,-690]]})});
  G(345,1295,1,-.12,()=>{ret(-150,-190,300,380,20,'#fff');ret(-150,-190,300,60,20,LA);[0,1,2].forEach(i=>{cir(-98,-68+i*84,20,AM,6);x.beginPath();x.moveTo(-56,-68+i*84);x.lineTo(100-i*24,-68+i*84);pinta(0,8)})})};
S['28-12_2']=t=>{fundo(BO);G(540,920,1,-.012,()=>{ret(-460,-640,920,1270,36,'#FFFDF6');x.strokeStyle='#CFE0EA';x.lineWidth=5;for(let y=-395;y<600;y+=92){x.beginPath();x.moveTo(-455,y);x.lineTo(455,y);x.stroke()}for(let i=0;i<9;i++)ret(-410+i*96,-680,24,84,12,SE,7);
  tx('O que 2026 me ensinou',-390,-500,86,LA,SF,400,'left');
  [['O que mais vendeu',AM],['O que deu mais trabalho do que dinheiro',RO],['A pergunta que mais ouvi',CL]].forEach(([s,c],i)=>{const a=1+i*2.5,y=-310+i*300;const e=mola(p(t,a,.5));if(e>0)G(-335,y+58,e,0,()=>num(i+1,0,0,c));par(digita(s,t,a+.25,s.length*.045),-245,y,650,72,CH,{pe:700,en:1.27})})});
  };S['28-12_2'].d=9.5;
S['28-12_3']=t=>{fundo('#2E90CF');tit('Não lembra o que mais perguntaram?',290,128,SE);
  fone(540,1100,.86,-.03,()=>{ret(-240,-340,480,104,52,'#fff',8);cir(-182,-292,20,0,8);x.beginPath();x.moveTo(-167,-277);x.lineTo(-150,-260);pinta(0,9);tx('quanto',-125,-286,50,CH,HK,600,'left');
   [['Quanto custa o bolo?',VE],['Quanto tempo demora?','#fff'],['Quanto é a entrega?',VE],['Quanto custa o kit?','#fff']].forEach(([s,c],i)=>{ret(-240,-200+i*126,480,104,26,c,7);x.save();tx(s,-212,-146+i*126,38,CH,HK,600,'left');x.restore()})});
  G(540,1440,1,0,()=>{ret(-470,-120,940,262,34,PA);par('Busque no WhatsApp por “quanto”, “entrega” e “tem”. O que mais aparecer já é tema de post.',-420,-88,850,52,CH,{pe:700,en:1.27})})};
// ---------- 29/12
S['29-12_1']=t=>{fundo('#8FD0EC');tit('Vai parar no feriado? Avise antes que perguntem',290,138,CH);chao(1600,BO,'#5c2329');
  ret(250,790,580,830,16,LA);ret(310,850,460,430,12,'#BFE3F5');cir(765,1370,24,AM);
  x.beginPath();x.moveTo(540,880);x.lineTo(380,985);x.moveTo(540,880);x.lineTo(700,985);pinta(0,8);cir(540,878,12,CH,0);
  G(540,1090,1,-.03,()=>{ret(-215,-110,430,220,20,'#FFFDF6');tx('Volto dia 4',0,2,96,CH,SF,400)});ret(200,1590,680,44,10,'#8a4a3a')};
S['29-12_2']=t=>{fundo(VE);tit('Três lugares para deixar o aviso',290,130,CH);
  [['Bio do Instagram','A data da volta na primeira linha.',RO],['WhatsApp Business','Ligue a mensagem de ausência.',VD],['Perfil no Google','Ajuste o horário do feriado.',CL]].forEach(([a,b,c],i)=>{const y=600+i*318;ret(80,y,920,284,36,c);num(i+1,176,y+142,'#fff');tx(a,264,y+92,66,CH,HK,800,'left');par(b,264,y+136,690,50,CH,{en:1.2})})};
S['29-12_3']=t=>{fundo('#2F5558');tit('Pode copiar o meu',290,150,SE);
  G(540,830,1,0,()=>{x.beginPath();x.roundRect(-450,-340,900,710,[50,50,10,50]);pinta(VE,12);par('Oi! A gente fez uma pausa e volta no dia 4 de janeiro.\nPode deixar o seu pedido aqui, com nome e data.\nA resposta chega assim que a gente voltar.',-390,-300,800,70,CH,{en:1.3})});
  G(250,1400,.88,-.05,()=>cabeca(1,{m:'ri',ox:.6,oy:-.7}));balao('Tire um print e troque a data',690,1400,1,{z:42,cor:PA})};
// ---------- 30/12
S['30-12_1']=t=>{fundo(LA);raios('#C8483C',560,1080);tit('10% de desconto não custa 10%',290,164,'#fff');
  G(540,1230,1.5,-.08,()=>cabeca(1,{m:'aflita',s:1,suor:1,ox:.5,oy:-.4}));G(860,900,.95,.14,()=>{x.beginPath();x.moveTo(-170,0);x.lineTo(-90,-90);x.lineTo(170,-90);x.lineTo(170,90);x.lineTo(-90,90);x.closePath();pinta(AM,12);cir(-100,0,16,SE,7);tx('-10%',44,4,104,CH,SF,400)})};
S['30-12_2']=t=>{fundo('#F2D9A6');tit('De onde sai o desconto?',290,120,CH);const d=io(p(t,4.6,1)),sb=mix(30,20,d),e=out(p(t,1,.7)),k=9.2,X=150,L=430,by=1400;
  const hC=70*k*out(p(t,.9,.6)),hS=sb*k*out(p(t,1.9,.5)),hD=10*k*d;
  G(830,by,.86,0,()=>bolo(0,-22));
  ret(X,by-hC,L,hC+2,8,CL,10);if(hC>200){tx('Custo',X+L/2,by-hC/2-40,56,CH,HK,700);tx('R$ 70',X+L/2,by-hC/2+42,100,CH,SF,400)}
  if(hS>5){ret(X,by-hC-hS,L,hS,8,VD,10);if(hS>150){tx(`Sua parte: R$ ${Math.round(sb)}`,X+L/2,by-hC-hS/2+2,48,CH,HK,800)}}
  if(hD>4){x.save();x.globalAlpha=1-.0*d;ret(X,by-70*k-30*k,L,hD,8,LA,10);if(d>.9)tx('Desconto: R$ 10',X+L/2,by-100*k+hD/2+2,46,'#fff',HK,800);x.restore()}
  G(830,960,mola(p(t,.6,.5)),.05,()=>{const v=t>4.7;ret(-130,-80,260,160,20,v?LA:AM);tx(v?'R$ 90':'R$ 100',0,4,v?100:92,v?'#fff':CH,SF,400)});
  entra(t,6.6,()=>{tx('Sua parte caiu um terço.',80,1480,66,LA,HK,800,'left')});if(t<6.6)entra(t,2.6,()=>tx('Um bolo de R$ 100 deixa R$ 30.',80,1480,54,CH,HK,700,'left'));
  ficticio(1556)};S['30-12_2'].d=10.5;
S['30-12_3']=t=>{fundo(AO);tit('Para ganhar os mesmos R$ 60',290,136,'#fff');
  ret(80,600,920,330,36,SE);bolo(230,865,.66);bolo(450,865,.66);par('2 bolos sem desconto',620,694,350,56,CH,{pe:800,en:1.2});
  ret(80,965,920,330,36,RO);bolo(190,1230,.5);bolo(375,1230,.5);bolo(560,1230,.5);par('3 bolos com 10% a menos',690,1026,290,56,CH,{pe:800,en:1.2});
  par('Antes de dar desconto, faça essa conta com o seu preço e o seu custo.',80,1325,920,56,'#fff',{pe:700,en:1.2});ficticio(1562,'#fff')};
// ---------- 31/12
const fogo=(cx,cy,r,c,n=12)=>{for(let i=0;i<n;i++){const g=i*2*PI/n;x.beginPath();x.moveTo(cx+Math.cos(g)*r*.4,cy+Math.sin(g)*r*.4);x.lineTo(cx+Math.cos(g)*r,cy+Math.sin(g)*r);pinta(0,12,c);cir(cx+Math.cos(g)*r*1.25,cy+Math.sin(g)*r*1.25,8,c,0)}};
S['31-12_1']=t=>{fundo(NO);fogo(150,1240,95,AM);fogo(900,850,130,RO);fogo(910,1240,85,CL,10);tit('Três hábitos para deixar em 2026',290,156,SE);chao(1700,'#0c1626','#24405f');
  G(520,1690,1.1,0,()=>ana(1,{m:'ri',ox:.5,oy:-.7,e:[[-92,-520],[-230,-600],[-225,-740]],d:[[92,-520],[215,-430],[120,-350]]}))};
const lista3=(it,y0,h,c,ic)=>it.forEach((s,i)=>{const y=y0+i*(h+34);ret(80,y,920,h,34,c[i]);ic(170,y+h/2);const b=par(s,260,0,690,58,CH,{pe:700,en:1.22,mede:1});par(s,260,y+(h-b)/2,690,58,CH,{pe:700,en:1.22})});
S['31-12_2']=t=>{fundo(BO);tit('Fica em 2026',290,164,SE);lista3(['Só dizer o preço para quem chama no direct','Postar sem explicar como compra','Responder cliente às 11\u00a0da\u00a0noite'],540,280,[RO,RO,RO],(a,b)=>{x.beginPath();x.moveTo(a-32,b-32);x.lineTo(a+32,b+32);x.moveTo(a+32,b-32);x.lineTo(a-32,b+32);pinta(0,18,LA)})};
S['31-12_3']=t=>{fundo(PA);tit('Vai para 2027',290,164,CH);lista3(['Preço, ou “a partir de”, já na legenda','Um jeito de comprar escrito em cada post','Horário de atendimento na bio'],540,280,[VE,CL,AM],(a,b)=>{x.save();x.translate(a,b);x.scale(1.4,1.4);casa(0,4,CH);x.restore()})};
// ---------- 01/01
const loja=n=>{x.fillStyle='#E3C4B6';x.fillRect(-300,-300,600,600);x.fillStyle=BO;x.fillRect(-300,130,600,200);ret(-160,-90,320,20,6,'#8a4a3a',7);ret(-130,-150,44,60,8,VE,7);if(n){ret(-66,-166,44,76,8,CL,7);ret(0,-146,56,56,8,PA,7);ret(80,-160,44,70,8,RO,7);bolo(-85,125,.42);bolo(85,125,.42)}else bolo(0,125,.36)};
S['01-01_1']=t=>{fundo('#8FD0EC');raios('#A3DAF1',540,1150,16,.1);tit('Hoje, tire uma foto do seu negócio',290,146,CH);chao(1700,'#2F5558','#3d6b6e');
  G(500,1690,1.06,0,()=>{ana(1,{m:'ri',ox:.6,oy:-.1,e:[[-92,-520],[-190,-430],[-150,-330]],d:[[92,-520],[235,-470],[215,-650]]});tel(222,-700,1.1,.1)})};
S['01-01_2']=t=>{fundo(RO);tit('Em dezembro, tire a mesma foto',290,132,CH);foto2(300,850,370,390,-.05,'1º de janeiro',()=>loja(0));foto2(775,905,370,390,.05,'Dezembro',()=>loja(1));
  par('Lado a lado, elas contam o seu ano sem precisar de legenda.',80,1290,920,64,CH,{pe:700,en:1.24})};
S['01-01_3']=t=>{fundo('#2F5558');tit('Para as duas combinarem',290,136,SE);
  [['O mesmo lugar',AM],['A mesma distância',RO],['O mesmo horário',CL]].forEach(([s,c],i)=>{const y=610+i*196;ret(80,y,920,164,82,c);num(i+1,166,y+82,'#fff',CH,48);tx(s,256,y+86,68,CH,HK,800,'left')});
  par('Agora crie um lembrete no celular para dezembro. O texto pode ser só “foto”.',80,1255,900,60,SE,{pe:600,en:1.28})};
// ---------- 02/01
S['02-01_1']=t=>{fundo(VE);raios('#C6E5B1',540,1200);tit('“Quanto custa?”',300,176,CH);par('O que você responde?',84,500,900,76,CH,{pe:700});chao(1700,VD,'#8fba78');
  G(540,1690,1.08,0,()=>{ana(1,{m:'reta',s:.7,ox:.7,oy:.2,d:FD});tel(190,-690,1.1,.12)})};
const msg=(s,y,eu,e,cor,g=0)=>{x.font=`600 54px ${HK}`;const l=eu?730:860;let b=par(s,0,0,l-90,54,CH,{en:1.25,mede:1});const u=Math.min(l,Math.max(...s.split('\n').map(q=>x.measureText(q).width))+90);const h=b+62;if(e>0)G(eu?1000:80,y,e,0,()=>{x.beginPath();x.roundRect(eu?-u:0,0,u,h,eu?[40,40,8,40]:[40,40,40,8]);pinta(cor,9);par(s,(eu?-u:0)+45,31,l-90,54,CH,{en:1.25})});return y+h};
S['02-01_2']=t=>{fundo('#F2D9A6');tit('Mesma pergunta,\noutra conversa',290,128,CH);const m=a=>mola(p(t,a,.45));
  msg('Oi! Quanto custa o bolo?',590,0,m(.7),'#fff');
  if(t<4.4){msg('R$ 180.',750,1,m(2)*(1-p(t,4.1,.25)),RO);if(t>2.9&&t<4.1)entra(t,2.9,()=>tx('Visto. E a conversa acabou.',1000,935,48,LA,HK,700,'right'),20)}
  else{const b=msg('O bolo para 20 pessoas sai por R$ 180, com entrega. Para que dia você precisa?',750,1,m(4.5),VD);msg('Sábado! Dá tempo?',b+38,0,m(7),'#fff');if(t>8.2)entra(t,8.2,()=>par('A pergunta no fim mantém a conversa.',80,b+215,900,62,LA,{pe:800,en:1.2}))}
  ficticio(1566)};S['02-01_2'].d=11.5;
S['02-01_3']=t=>{fundo(BO);tit('Monte a sua resposta',290,122,SE);
  [['O que está incluído','“O bolo para 20 pessoas…”',AM],['O preço','“…sai por R$ 180, com entrega.”',RO],['Uma pergunta','“Para que dia você precisa?”',CL]].forEach(([a,b,c],i)=>{const y=490+i*262;ret(80,y,920,218,34,c);tx(a,134,y+78,68,CH,HK,800,'left');tx(b,134,y+150,48,CH,HK,500,'left');});
  for(const y of[730,992]){cir(540,y,34,'#fff',8);tx('+',540,y+2,58,CH,HK,800)}ficticio(1550,SE);
  par('Salve nas respostas rápidas do WhatsApp Business e use sempre que perguntarem.',80,1300,920,56,SE,{pe:600,en:1.28})};
// ---------- 03/01
S['03-01_1']=t=>{parede('#E3C4B6','#D9B5A5');tit('A foto do produto melhora antes do clique',290,148,CH);chao(1700,BO,'#5c2329');
  G(690,1690,1.0,0,()=>{ana(1,{m:'sorri',ox:-.7,oy:.6,e:[[-92,-520],[-250,-480],[-200,-570]],d:[[92,-520],[190,-430],[150,-330]]});tel(-212,-610,1.05,-.1)});bolo(250,1690,1.02)};
S['03-01_2']=t=>{const a1=1.2,a2=3.8,a3=7,ap=io(p(t,a1+.5,.4)),v=io(p(t,a2+.3,1.1)),luz=v;
  const mm=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(a),B=h(b);return`rgb(${A.map((q,i)=>Math.round(mix(q,B[i],k)))})`};
  const c1=mm(mm('#D9A441','#6f5a62',0).replace(/rgb\((.*)\)/,(_,q)=>'#'+q.split(',').map(n=>(+n).toString(16).padStart(2,'0')).join('')),'#7d6a72',ap*(1-luz));
  fundo(luz>0?mm('#7d6a72','#EBCFC4',luz):c1);
  if(luz>0){x.save();x.globalAlpha=.5*luz;x.fillStyle='#FFF6D8';x.beginPath();x.moveTo(640,660);x.lineTo(980,660);x.lineTo(900,1400);x.lineTo(280,1400);x.closePath();x.fill();x.restore()}
  janela(640,640,340,440,'#BFE3F5',1);
  // lâmpada
  x.beginPath();x.moveTo(250,560);x.lineTo(250,650);pinta(0,10);if(ap<1){x.save();x.globalAlpha=.45*(1-ap);x.fillStyle='#FFE27a';x.beginPath();x.moveTo(170,740);x.lineTo(330,740);x.lineTo(520,1400);x.lineTo(-20,1400);x.closePath();x.fill();x.restore()}
  x.beginPath();x.moveTo(200,650);x.lineTo(300,650);x.lineTo(345,735);x.lineTo(155,735);x.closePath();pinta(LA);cir(250,745,30,ap<.5?'#FFE27a':'#9b8b86',8);
  chao(1380,BO,'#5c2329');const cx=mix(260,700,v);x.save();x.filter=`brightness(${mix(ap<1?mix(.8,.55,ap):.55,1,luz)}) saturate(${mix(.8,1,luz)})`;bolo(cx,1370,1.02);x.restore();
  if(t>a3-.3){const e=mola(p(t,a3-.3,.5));G(270,1180,e*1.5,-.08,()=>{ret(-105,-165,210,330,34,CH,0);cir(-40,-98,42,'#0d3c62',8);x.beginPath();x.arc(-40,-98,20,0,7);pinta(CL,0);if(t<a3+2){const q=Math.sin(Math.max(0,Math.min(t,a3+1.9)-a3)*10)*22;G(-20+q,-92,.8,.2,()=>ret(-52,-44,104,88,16,AM,8))}else G(-40,-98,.62*mola(p(t,a3+2,.4)),0,()=>fogo(0,0,118,'#fff',8))})}
  x.fillStyle=BO;x.fillRect(0,0,W,540);x.fillStyle=CH;x.fillRect(0,530,W,12);const s=[['1','Apague a luz do teto',a1],['2','Leve o produto para perto da janela',a2],['3','Limpe a lente do celular',a3]],q=s.filter(z=>t>=z[2]).pop();
  if(!q)entra(t,.1,()=>tit('Três passos para a foto',290,128,SE));else entra(t,q[2],()=>{num(q[0],136,390,AM,CH,56);const h=par(q[1],0,0,770,100,SE,{f:SF,mede:1});par(q[1],226,386-h/2,770,100,SE,{f:SF})})
  };S['03-01_2'].d=11;
S['03-01_3']=t=>{fundo('#2E90CF');tit('Faça o teste com um produto seu',290,136,'#fff');
  foto2(300,860,380,400,-.04,'Luz do teto',()=>{x.fillStyle='#C08A35';x.fillRect(-300,-300,600,600);x.fillStyle='#3a1a10';x.fillRect(-300,120,600,200);bolo(0,130,.72);x.fillStyle='#7a4a0059';x.fillRect(-300,-300,600,600)});
  foto2(780,860,380,400,.04,'Janela',()=>{x.fillStyle='#F7E9E2';x.fillRect(-300,-300,600,600);x.fillStyle='#8a4a3a';x.fillRect(-300,120,600,200);x.fillStyle='#fff9';x.beginPath();x.moveTo(60,-300);x.lineTo(300,-300);x.lineTo(60,130);x.lineTo(-190,130);x.closePath();x.fill();bolo(0,130,.72)});
  par('Mesmo produto, mesmo celular. Tire uma foto na mesa de sempre e outra perto da janela. Compare as duas e fique com a melhor.',80,1240,920,58,'#fff',{pe:700,en:1.28})};
function quadro(k,t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;S[k](t)}
window.pronto=Promise.all(['400 50px "Instrument Serif"','500 50px "Hanken Grotesk"','600 50px "Hanken Grotesk"','700 50px "Hanken Grotesk"','800 50px "Hanken Grotesk"'].map(f=>document.fonts.load(f,'São ç $')));
