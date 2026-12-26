// node r.js voz [segundos,...]  provas | node r.js voz de ate  quadros
const {chromium}=require('playwright'),fs=require('fs'),http=require('http');const [,,v,a,z]=process.argv;
const srv=http.createServer((q,r)=>{const f='.'+decodeURIComponent(q.url.split('?')[0]);try{const b=fs.readFileSync(f);r.setHeader('content-type',f.endsWith('html')?'text/html':f.endsWith('js')?'text/javascript':'image/jpeg');r.end(b)}catch{r.statusCode=404;r.end()}}).listen(0,async()=>{
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERRO',e.message));p.on('console',m=>console.log(m.text()));
await p.goto(`http://localhost:${srv.address().port}/animacao.html?v=${v}`);await p.evaluate(()=>pronto);
const foto=async t=>Buffer.from((await p.evaluate(t=>{quadro(t);return document.getElementById('c').toDataURL('image/jpeg',.95)},t)).split(',')[1],'base64');
if(z===undefined){console.log('D',await p.evaluate(()=>D),JSON.stringify(await p.evaluate(()=>T)));for(const t of (a||'0').split(','))fs.writeFileSync(`t-${v}-${(+t).toFixed(2).padStart(5,'0')}.jpg`,await foto(+t))}
else{fs.mkdirSync('f-'+v,{recursive:true});for(let i=+a;i<+z;i++)fs.writeFileSync(`f-${v}/${String(i).padStart(4,'0')}.jpg`,await foto(i/30))}
await b.close();srv.close()});
