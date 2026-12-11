const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const out=process.argv[2];
const jobs=[['ilona_post_4x5.png',1080,1350,'26%','44%','70%','118px','150px','64px','200px'],
            ['ilona_story_9x16.png',1080,1920,'36%','44%','70%','280px','170px','120px','256px']];
for(const [f,w,h,py,g0,g1,bb,ns,lt,tt] of jobs){
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
 await p.goto('file://'+process.argv[3]);
 await p.evaluate(v=>{const s=document.documentElement.style;for(const k in v)s.setProperty(k,v[k])},{'--w':w+'px','--h':h+'px','--py':py,'--g0':g0,'--g1':g1,'--bb':bb,'--ns':ns,'--lt':lt,'--tt':tt});
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
 await p.screenshot({path:out+'/'+f});}
await b.close();})();
