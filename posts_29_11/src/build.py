from lib import *
CSS2=''
S={}
S['s1']=story('''<div style="position:absolute;top:150px;left:0;right:0;text-align:center"><div class="pill">GOOD MORNING FROM ELYSIUM ☕</div>
<div class="H goldtext ds" style="font-size:96px;margin-top:34px">Glow by<br><em>tomorrow?</em></div>
<div class="txt" style="margin:30px 110px 0">Quick quiz: which treatment gives you an <b>instant glow</b> for the party?</div></div>''', blurbg('party_woman.jpg','center 20%',.36))
S['s2']=story('''<div style="position:absolute;top:130px;left:0;right:0;text-align:center"><div class="k">ELASTISTROM &amp; RF CONTOUR</div>
<div class="H goldtext ds" style="font-size:86px;margin-top:16px">Softer lines,<br><em>lifted contour</em></div></div>
<div style="position:absolute;left:60px;right:60px;top:440px">
<div class="pairs" style="height:620px"><div class="ph2"><img src="d_b.jpg"><div class="tag pill tg">BEFORE</div></div><div class="ph2"><img src="d_a.jpg"><div class="tag pill tg">AFTER</div></div></div>
<div class="txt" style="text-align:center;margin-top:24px">Needle-free RF + microcurrent gloves</div>
<div class="fine2" style="text-align:center;margin-top:10px">Real client · shared with permission · results vary</div></div>
<div style="position:absolute;left:0;right:0;top:1330px;text-align:center"><div class="txt"><b>£130</b> <s style="opacity:.6">£210</s> · book by <b>tomorrow, 30.11</b><br>come in December or January ✨</div></div>''', blurbg('gabinet.jpg','center',.25))
S['s2b']=story('''<div style="position:absolute;top:130px;left:0;right:0;text-align:center"><div class="k">ELASTISTROM &amp; RF CONTOUR</div>
<div class="H goldtext ds" style="font-size:86px;margin-top:16px">Fresher,<br><em>firmer skin</em></div></div>
<div style="position:absolute;left:60px;right:60px;top:440px">
<div class="pairs" style="height:620px"><div class="ph2"><img src="e_b.jpg"><div class="tag pill tg">BEFORE</div></div><div class="ph2"><img src="e_a.jpg"><div class="tag pill tg">AFTER</div></div></div>
<div class="txt" style="text-align:center;margin-top:24px">More defined contour · no needles</div>
<div class="fine2" style="text-align:center;margin-top:10px">Real client · shared with permission · results vary</div></div>
<div style="position:absolute;left:0;right:0;top:1330px;text-align:center"><div class="txt"><b>£130</b> <s style="opacity:.6">£210</s> · book by <b>tomorrow, 30.11</b><br>come in December or January ✨</div></div>''', blurbg('gabinet.jpg','center',.25))
S['s3']=story('''<div style="position:absolute;top:150px;left:0;right:0;text-align:center"><div class="pill">BLACK FRIDAY · FINAL HOURS</div>
<div class="H goldtext ds" style="font-size:118px;margin-top:30px">Ends<br><em>tomorrow</em></div>
<div style="font-size:30px;letter-spacing:.3em;color:#fbf3e6;font-weight:700;margin-top:18px">MONDAY 30.11 · MIDNIGHT</div></div>
<div class="glass" style="position:absolute;left:90px;right:90px;top:820px;padding:30px 44px">
<div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid rgba(216,173,116,.25)"><b style="font-size:29px;color:#fbf3e6">RF Microneedling</b><span class="goldtext" style="font-family:'Playfair Display',serif;font-weight:800;font-size:50px">£110</span></div>
<div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid rgba(216,173,116,.25)"><b style="font-size:29px;color:#fbf3e6">ElastiStrom &amp; RF Contour</b><span class="goldtext" style="font-family:'Playfair Display',serif;font-weight:800;font-size:50px">£130</span></div>
<div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid rgba(216,173,116,.25)"><b style="font-size:29px;color:#fbf3e6">PorCerAmid</b><span class="goldtext" style="font-family:'Playfair Display',serif;font-weight:800;font-size:50px">£55</span></div>
<div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid rgba(216,173,116,.25)"><b style="font-size:29px;color:#fbf3e6">Hydrogen Pure Glow</b><span class="goldtext" style="font-family:'Playfair Display',serif;font-weight:800;font-size:50px">£55</span></div>
<div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0"><b style="font-size:29px;color:#fbf3e6">Glow before Christmas</b><span class="goldtext" style="font-family:'Playfair Display',serif;font-weight:800;font-size:50px">£75</span></div></div>
<div style="position:absolute;left:0;right:0;top:1360px;text-align:center" class="txt">Use any time until <b>31.01</b> · vouchers valid <b>6 months</b></div>''', blurbg('rf_blue.jpg','center 30%',.32))
for k,v in S.items(): open(k+'.html','w').write(v)
