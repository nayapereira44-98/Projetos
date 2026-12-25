const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),o0=(process.argv[2]!='todos'&&process.argv[2]||'')?.split(',').map(Number),only=o0[0]||o0.length>1?o0:0;const V=process.argv[3]||'gemma',N={gemma:735,larissa:840}[V];
const w=async(k,n)=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+__dirname+'/animacao.html?v='+V);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
if(only){for(const t of only){await p.evaluate(t=>render(t),t);await p.screenshot({path:`t${t}.jpg`,type:'jpeg',quality:85})}return}
for(let i=k;i<N;i+=n){await p.evaluate(t=>render(t),i/30);await p.screenshot({path:`f-${V}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:94})}};
if(only)await w();else await Promise.all([0,1,2,3].map(k=>w(k,4)));await b.close()})()
