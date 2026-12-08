// usage: node render.js <html> <out.png> <scale> <height>
const {chromium}=require('playwright');const path=require('path');
(async()=>{const [f='ad.html',out='out.png',sc='1',h='1350']=process.argv.slice(2);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:+h},deviceScaleFactor:+sc});
await p.goto('file://'+path.resolve(__dirname,f),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:out});await b.close();})();
