const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const D=__dirname,OUT=path.join(D,'..');const z=t=>`<div class="zone" style="top:${t}px">`;
const QUIZ='<div class="stk" style="top:1200px;text-align:left"><div class="qq" style="text-align:center;margin-bottom:12px">Glow by tomorrow?</div>'+['A · RF Microneedling','B · Hydrogen Pure Glow','C · ElastiStrom &amp; RF'].map((o,i)=>`<div style="border:2px solid ${i==1?'#4cc36b':'#e6e6e6'};background:${i==1?'#eafaee':'#fff'};border-radius:40px;padding:14px 24px;font-size:27px;font-weight:600;color:#222;margin-top:10px">${o}</div>`).join('')+'</div>';
const jobs=[['s1','story1_0930_quiz_glow.png',z(1300)+'↓ QUIZ ↓</div>'],['s1','podglad_story1_quiz.png',QUIZ],
 ['s2','story2_1300_efekty_elastistrom_1.png',z(1500)+'↓ LINK ↓</div><div class="zone" style="top:1580px;font-size:19px;color:rgba(239,230,218,.6)">or send “LIFT” in DM · I reply within 1 hour</div>'],
 ['s2b','story2b_1330_efekty_elastistrom_2.png',z(1500)+'↓ LINK ↓</div><div class="zone" style="top:1580px;font-size:19px;color:rgba(239,230,218,.6)">or send “LIFT” in DM · I reply within 1 hour</div>'],
 ['s3','story3_1800_ends_tomorrow.png',z(1470)+'BOOK NOW ↓</div><div class="zone" style="top:1570px;font-size:19px;color:rgba(239,230,218,.6)">or send “BF” / “VOUCHER” in DM</div>']];
(async()=>{const b=await chromium.launch();
for(const [n,out,stk] of jobs){const p=await b.newPage({viewport:{width:1080,height:1920}});
 const tmp=path.join(D,'_'+n+'.html');fs.writeFileSync(tmp,fs.readFileSync(path.join(D,n+'.html'),'utf8').replace('__STK__',stk));
 await p.goto('file://'+tmp,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
 await p.screenshot({path:path.join(OUT,out)});fs.unlinkSync(tmp);await p.close();}
await b.close();console.log('ok')})();
