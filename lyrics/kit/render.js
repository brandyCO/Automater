const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [kit,out,fps,dur,only]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+kit+'/index.html');await p.evaluate(()=>document.fonts.ready);await p.evaluate(async()=>{await document.fonts.load('900 100px K9');await document.fonts.load('500 30px K5');await document.fonts.load('100px RQ')});
const N=Math.round(fps*dur);const list=only?only.split(',').map(Number):[...Array(N).keys()];
for(const i of list){const d=await p.evaluate(t=>frame(t),i/fps);fs.writeFileSync(`${out}/f${String(i).padStart(4,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'))}
await b.close()})();
