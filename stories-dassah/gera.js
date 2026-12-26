// node gera.js fixas | node gera.js provas tela t1,t2 | node gera.js video tela
const {chromium}=require('playwright'),fs=require('fs');const [,,m,k,ts]=process.argv;(async()=>{const b=await chromium.launch();
const nova=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERRO',e.message));await p.goto('file://'+__dirname+'/stories.html');await p.evaluate(()=>pronto);return p};
const foto=async(p,k,t,q=.95)=>Buffer.from((await p.evaluate(([k,t,q])=>{quadro(k,t);return cv.toDataURL('image/jpeg',q)},[k,t,q])).split(',')[1],'base64');
const p=await nova();if(m==='fixas'){fs.mkdirSync('saida',{recursive:true});fs.mkdirSync('cap',{recursive:true});for(const [k,d] of await p.evaluate(()=>Object.keys(S).map(k=>[k,S[k].d||0])))fs.writeFileSync(`${d?'cap':'saida'}/${k}.jpg`,await foto(p,k,d||9))}
else if(m==='provas')for(const t of ts.split(','))fs.writeFileSync(`pr-${k}-${(+t).toFixed(1).padStart(4,'0')}.jpg`,await foto(p,k,+t));
else{fs.mkdirSync('f/'+k,{recursive:true});const N=Math.round(30*await p.evaluate(k=>S[k].d,k));for(let i=0;i<N;i++)fs.writeFileSync(`f/${k}/${String(i).padStart(4,'0')}.jpg`,await foto(p,k,i/30))}
await b.close()})()
