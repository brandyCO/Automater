const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [url,out,fps,dur,only]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('console',m=>console.log('PAGE',m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(url);await p.waitForFunction(()=>window.ready===true,null,{timeout:60000});
const N=Math.round(fps*dur);const list=only?only.split(',').map(Number):[...Array(N).keys()];
for(const i of list){const d=await p.evaluate(t=>frame(t),i/fps);fs.writeFileSync(`${out}/f${String(i).padStart(4,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'))}
await b.close()})();
