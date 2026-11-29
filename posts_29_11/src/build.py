from lib import *
CSS2=''
S={}
S['s1']=story('''<div style="position:absolute;top:150px;left:0;right:0;text-align:center"><div class="pill">GOOD MORNING FROM ELYSIUM ☕</div>
<div class="H goldtext ds" style="font-size:96px;margin-top:34px">Glow by<br><em>tomorrow?</em></div>
<div class="txt" style="margin:30px 110px 0">Quick quiz: which treatment gives you an <b>instant glow</b> for the party?</div></div>''', blurbg('party_woman.jpg','center 20%',.36))
S['s2']=story('''<div style="position:absolute;top:150px;left:0;right:0;text-align:center"><div class="pill">PLAN YOUR GLOW-UP ✨</div>
<div class="H goldtext ds" style="font-size:92px;margin-top:30px">Fully booked?<br><em>No problem</em></div></div>
<div class="glass" style="position:absolute;left:100px;right:100px;top:640px;padding:44px 50px;text-align:center">
<div class="txt" style="font-size:32px">Book by <b>tomorrow, 30.11</b><br>lock in <b>Black Friday prices</b><br>and come in <b>December or January</b></div>
<div style="height:1px;background:linear-gradient(90deg,transparent,#d8ad74,transparent);margin:30px 0"></div>
<div class="txt" style="font-size:28px">January slots are opening now 🗓️<br>🎁 Gift vouchers valid for <b>6 months</b></div></div>''', blurbg('gabinet.jpg','center',.32))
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
