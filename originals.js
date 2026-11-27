/* Scholr — animated, narrated originals (carried over from v1).
   Each has a concept diagram (VIZ), a narration read by the device voice,
   and real academic sources. */
window.ORIGINALS = [
{
  id:"o-b2b", topic:"Business", fmt:"Myth-busting", color:["#fe2c55","#7a1030"], viz:"barCompare",
  vizData:{labels:["Emotional bond","Spec sheet"],vals:[7,1],unit:"× more likely to buy",caption:"Likelihood of choosing a vendor"},
  creator:"Scholr Original",
  hook:"“B2B buyers are rational.” Wrong.",
  narration:"Everyone says business buyers are coldly rational. The data says otherwise. In a study of 3,000 B2B purchasers, the brands buyers felt an emotional connection to were 7 times more likely to be chosen. Why? Because a procurement manager who picks a no-name vendor and gets burned looks incompetent. Picking the famous brand is emotionally safe. Nobody gets fired for buying the trusted name. So in B2B, your brand isn't decoration — it's risk insurance for the person signing off.",
  takeaway:"In B2B, a strong brand lowers the buyer's perceived personal risk. You're not selling to a company — you're selling to a person who's afraid of looking wrong.",
  sources:[
    {au:"Google & CEB / Motista", ti:"From Promotion to Emotion: Connecting B2B Customers to Brands", jr:"CEB Marketing Leadership Council, 2013"},
    {au:"Kotler, P. & Pfoertsch, W.", ti:"B2B Brand Management", jr:"Springer, 2006"}]
},
{
  id:"o-loyalty", topic:"Business", fmt:"Hot take", color:["#25f4ee","#0a4d52"], viz:"doubleJeopardy",
  creator:"Scholr Original",
  hook:"Loyalty programs don't grow your brand.",
  narration:"Here's a hot take backed by decades of data. Loyalty programs feel like growth, but they mostly reward people who'd buy anyway. Andrew Ehrenberg's research found brands grow almost entirely by acquiring new and light buyers — not by squeezing more from loyalists. It's called the Double Jeopardy Law: smaller brands have fewer customers AND those customers are slightly less loyal. You don't escape it with a points card. You escape it by being mentally and physically available to more people. Reach beats retention.",
  takeaway:"Brands grow by increasing market penetration (reaching more buyers), not by deepening loyalty among existing ones. Prioritise reach and mental availability.",
  sources:[
    {au:"Sharp, B.", ti:"How Brands Grow: What Marketers Don't Know", jr:"Oxford University Press, 2010"},
    {au:"Ehrenberg, A.", ti:"Repeat-Buying: Facts, Theory and Applications", jr:"1988"}]
},
{
  id:"o-cirque", topic:"Business", fmt:"Storytime", color:["#f5c518","#5c4400"], viz:"strategyCanvas",
  creator:"Scholr Original",
  hook:"How Cirque du Soleil beat its competition without competing.",
  narration:"In the 1980s the circus industry was dying. Animal rights pressure was rising, star performers had all the leverage, and kids wanted video games. So how did Cirque du Soleil grow revenue faster than Ringling Bros ever did? They stopped competing. They cut the most expensive things customers didn't actually care about — animals, star performers, three rings — and added theatre, story, and artistic music. They created a new market between circus and Broadway. Economists Kim and Mauborgne call this a Blue Ocean: instead of fighting for share in a bloody red ocean, you make the competition irrelevant.",
  takeaway:"Value innovation: simultaneously cut costly factors the market over-serves AND raise/create new ones, opening uncontested market space rather than fighting for share.",
  sources:[{au:"Kim, W.C. & Mauborgne, R.", ti:"Blue Ocean Strategy", jr:"Harvard Business Review Press, 2004 / 2015"}]
},
{
  id:"o-endowment", topic:"Business", fmt:"Fun fact", color:["#a25cff","#3a1a66"], viz:"priceTags",
  creator:"Scholr Original",
  hook:"Why you won't sell your $6 mug for $6.",
  narration:"Give someone a coffee mug, then ask what they'd sell it for. On average: about five to six dollars. Ask a different group what they'd PAY for the same mug: around two to three dollars. Same mug, double the price — just because one group owns it. Kahneman, Knetsch and Thaler called this the endowment effect: we value things more the moment they're ours. This is why free trials convert, why 'your cart' feels like loss, and why return policies boost sales. Ownership, even imagined, rewires the price.",
  takeaway:"Trigger ownership early (trials, personalisation, 'your' framing). People will pay more to keep something than to acquire it — loss aversion in action.",
  sources:[{au:"Kahneman, D., Knetsch, J. & Thaler, R.", ti:"Experimental Tests of the Endowment Effect and the Coase Theorem", jr:"Journal of Political Economy, 1990"}]
},
{
  id:"o-peakend", topic:"Business", fmt:"Hot take", color:["#ff7849","#5c2410"], viz:"peakEnd",
  creator:"Scholr Original",
  hook:"Customers remember two moments. Not the whole experience.",
  narration:"Customers don't average their whole experience — they remember the most intense moment and the ending. Kahneman calls it the peak-end rule. In one study, a longer colonoscopy that ended gently was remembered as LESS painful than a shorter one that ended at peak pain. More total pain, better memory. For business, this is huge: a flight, a support call, a checkout — people judge it by its peak and its final seconds. So engineer a peak, and never end on hold music.",
  takeaway:"Invest disproportionately in the emotional peak and the ending of any customer journey. Memory ≠ average of the experience.",
  sources:[
    {au:"Redelmeier, D. & Kahneman, D.", ti:"Patients' memories of painful medical treatments", jr:"Pain, 1996"},
    {au:"Kahneman, D.", ti:"Thinking, Fast and Slow", jr:"2011"}]
},
{
  id:"o-brandassets", topic:"Business", fmt:"Fun fact", color:["#ef4444","#4d0f0f"], viz:"recallSpeed",
  creator:"Scholr Original",
  hook:"The biggest brand isn't best. It's easiest to remember.",
  narration:"Here's the uncomfortable truth from brand science. Market leaders rarely win because they're objectively better. They win on mental availability — being the first brand your brain coughs up the moment a need pops up. Byron Sharp calls these 'distinctive assets': the colour, the jingle, the logo shape that make you findable in a split second. Coca-Cola red, the Nike swoosh, the McDonald's arches. They're not decoration — they're memory shortcuts. Build assets the brain can grab instantly, and you win the three-second decision before reason even shows up.",
  takeaway:"Win the buying moment by being easy to recall and recognise. Invest in consistent distinctive assets (colour, logo, sound) — mental availability drives choice.",
  sources:[{au:"Romaniuk, J. & Sharp, B.", ti:"Building Distinctive Brand Assets", jr:"Oxford University Press, 2016"}]
},
{
  id:"o-dk", topic:"Psychology", fmt:"Myth-busting", color:["#34d399","#0d4d3a"], viz:"dkCurve",
  creator:"Scholr Original",
  hook:"You've been using Dunning-Kruger wrong.",
  narration:"Everyone quotes Dunning-Kruger to call someone dumb-but-confident. But that's not really what the 1999 study showed. The actual finding is subtler: people who are bad at a task can't recognise their own incompetence — because the skills to do the task and the skills to judge it are the same. And experts often UNDER-rate themselves, assuming things are easy for everyone. It's not 'idiots are confident.' It's that self-assessment is hard for all of us at the edges of our skill.",
  takeaway:"Incompetence hides itself because evaluating skill requires the same skill. Seek external feedback — your self-rating is least reliable where you're weakest.",
  sources:[{au:"Kruger, J. & Dunning, D.", ti:"Unskilled and Unaware of It", jr:"Journal of Personality and Social Psychology, 1999"}]
},
{
  id:"o-spacing", topic:"Psychology", fmt:"Fun fact", color:["#60a5fa","#13355c"], viz:"forgetting",
  creator:"Scholr Original",
  hook:"Cramming is the worst way to learn. Here's the proof.",
  narration:"In the 1880s Hermann Ebbinghaus memorised nonsense syllables and tested himself over time. He discovered the forgetting curve: we lose most new information within days — unless we review it at spaced intervals. Reviewing on day one, then day three, then day seven beats cramming the same hours in one night, every time. It's called the spacing effect, and it's one of the most replicated findings in psychology. So don't study harder the night before. Study a little, spaced out, and let forgetting work for you.",
  takeaway:"Space your reviews over increasing intervals. Retrieval just before you'd forget strengthens memory more than massed practice (cramming).",
  sources:[
    {au:"Ebbinghaus, H.", ti:"Memory: A Contribution to Experimental Psychology", jr:"1885"},
    {au:"Cepeda, N. et al.", ti:"Distributed practice in verbal recall tasks", jr:"Psychological Bulletin, 2006"}]
},
{
  id:"o-entangle", topic:"Science", fmt:"Fun fact", color:["#22d3ee","#0a3d4d"], viz:"entangle",
  creator:"Scholr Original",
  hook:"Two particles can be linked across the universe.",
  narration:"Entangle two particles, then send one to the far side of the galaxy. Measure one, and the other's state is instantly defined — no matter the distance. Einstein hated this; he called it 'spooky action at a distance.' For decades it was philosophy. Then experiments confirmed it, and in 2022 the Nobel Prize in Physics went to Aspect, Clauser and Zeilinger for proving it's real. The catch: you can't use it to send a message faster than light. But entanglement is now the backbone of quantum computing and unbreakable encryption.",
  takeaway:"Entanglement correlates particles instantly across distance but can't transmit usable information faster than light. It underpins quantum computing & cryptography.",
  sources:[
    {au:"The Nobel Committee for Physics", ti:"Nobel Prize in Physics 2022 — Aspect, Clauser & Zeilinger", jr:"nobelprize.org, 2022"},
    {au:"Bell, J.S.", ti:"On the Einstein Podolsky Rosen Paradox", jr:"Physics, 1964"}]
},
{
  id:"o-placebo", topic:"Health", fmt:"Myth-busting", color:["#f472b6","#5c1a3d"], viz:"pillBrain",
  creator:"Scholr Original",
  hook:"A sugar pill can work even when you KNOW it's fake.",
  narration:"You'd think placebos only work if you're fooled. Not always. In 'open-label' placebo studies, patients are told straight up: this pill has no active drug. And for conditions like irritable bowel syndrome and chronic pain, many still improve significantly. The ritual of treatment — taking something, the care, the expectation — triggers real changes in the brain's pain and symptom processing. The placebo isn't 'all in your head' in a dismissive sense. It's your brain genuinely altering how your body feels.",
  takeaway:"The therapeutic ritual and expectation produce measurable effects, independent of deception — reshaping how we think about mind-body treatment.",
  sources:[{au:"Kaptchuk, T. et al.", ti:"Placebos without Deception: A Randomized Controlled Trial in IBS", jr:"PLoS ONE, 2010"}]
},
{
  id:"o-alexandria", topic:"History", fmt:"Myth-busting", color:["#fbbf24","#5c3d00"], viz:"decayBars",
  creator:"Scholr Original",
  hook:"The Library of Alexandria didn't burn down in one night.",
  narration:"The movies show it: one great fire, all of human knowledge gone in an evening. The truth is slower and sadder. The Library declined over centuries — through Julius Caesar's accidental fire in 48 BC, shrinking royal funding, the purging of scholars, and political neglect. There was no single apocalyptic blaze. Knowledge didn't vanish in a night; it eroded through budget cuts and indifference. Which is arguably the more haunting lesson: civilizations usually lose their knowledge not to catastrophe, but to neglect.",
  takeaway:"The Library's loss was gradual (funding cuts, fires, political decline over centuries), not one dramatic event.",
  sources:[{au:"Bagnall, R.", ti:"Alexandria: Library of Dreams", jr:"Proceedings of the American Philosophical Society, 2002"}]
},
{
  id:"o-qwerty", topic:"History", fmt:"Fun fact", color:["#94a3b8","#2a3340"], viz:"keyboard",
  creator:"Scholr Original",
  hook:"Your keyboard was NOT designed to slow you down.",
  narration:"You've heard that QWERTY was built to slow typists so old typewriters wouldn't jam. It's a great story — and mostly a myth. Research by Yasuoka and Yasuoka shows QWERTY's layout actually evolved from the needs of telegraph operators transcribing Morse code, and from sales and manufacturing decisions. The layout stuck not because it's optimal, but because once millions learned it, switching cost too much. That's path dependence — history locking in a choice long after the reason is gone.",
  takeaway:"QWERTY persists due to path dependence (switching costs), not the popular 'anti-jamming' myth.",
  sources:[{au:"Yasuoka, K. & Yasuoka, M.", ti:"On the Prehistory of QWERTY", jr:"ZINBUN, Kyoto University, 2011"}]
}
];

/* ============ Diagram engine ============ */
(function(){
function ease(x){return 1-Math.pow(1-Math.max(0,Math.min(1,x)),3);}
function rr(c,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));c.beginPath();
  c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
  c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function txt(c,s,x,y,f,col,a){c.font=f;c.fillStyle=col;c.textAlign=a||'left';c.textBaseline='alphabetic';c.fillText(s,x,y);}
const WT='rgba(255,255,255,.92)',WD='rgba(255,255,255,.55)',GRID='rgba(255,255,255,.14)';
const F=(w,s)=>`${w} ${s}px -apple-system,system-ui,sans-serif`;

const VIZ={
  barCompare(c,W,H,p,t,ac,o){const d=o.vizData,n=d.vals.length,max=Math.max(...d.vals);
    const padB=58,padT=20,bw=Math.min(90,(W-40)/n-24),gap=(W-bw*n)/(n+1),base=H-padB;
    txt(c,d.caption,W/2,padT,F(600,13),WD,'center');
    d.vals.forEach((v,i)=>{const x=gap+i*(bw+gap),h=(v/max)*(base-padT-26)*p,top=base-h;
      c.fillStyle=i===0?ac:'rgba(255,255,255,.28)';rr(c,x,top,bw,h,10);c.fill();
      txt(c,Math.max(1,Math.round(v*p))+'×',x+bw/2,top-8,F(800,22),i===0?'#fff':WD,'center');
      txt(c,d.labels[i],x+bw/2,base+20,F(600,13),WT,'center');});
    txt(c,d.unit,W/2,base+42,F(500,12),WD,'center');},
  doubleJeopardy(c,W,H,p,t,ac){const x0=40,x1=W-16,y0=H-46,y1=24;
    c.strokeStyle=GRID;c.lineWidth=1;c.beginPath();c.moveTo(x0,y1);c.lineTo(x0,y0);c.lineTo(x1,y0);c.stroke();
    txt(c,'↑ Loyalty',2,y1+10,F(600,11),WD);txt(c,'Market share →',x1,y0+30,F(600,11),WD,'right');
    c.strokeStyle='rgba(255,255,255,.3)';c.setLineDash([5,5]);c.beginPath();c.moveTo(x0+10,y0-10);c.lineTo(x1-10,y1+18);c.stroke();c.setLineDash([]);
    [{x:.22,y:.2,r:8,c:'rgba(255,255,255,.55)',l:'Small brand'},{x:.8,y:.78,r:15,c:ac,l:'Big brand'}].forEach((q,i)=>{
      const a=ease(p*1.4-i*.3);if(a<=0)return;const px=x0+q.x*(x1-x0),py=y0-q.y*(y0-y1);
      c.globalAlpha=a;c.fillStyle=q.c;c.beginPath();c.arc(px,py,q.r,0,7);c.fill();
      txt(c,q.l,px,py-q.r-6,F(700,12),'#fff','center');c.globalAlpha=1;});
    txt(c,'More buyers → slightly more loyal. No shortcut.',W/2,H-6,F(500,11),WD,'center');},
  strategyCanvas(c,W,H,p){const fs=['Price','Animals','Stars','3 rings','Theatre','Story'],
    tr=[.8,.9,.85,.8,.15,.1],ci=[.55,.05,.1,.05,.9,.95],x0=22,x1=W-18,y0=H-54,y1=26;
    const sx=i=>x0+i*((x1-x0)/(fs.length-1)),sy=v=>y0-v*(y0-y1);
    c.strokeStyle=GRID;fs.forEach((f,i)=>{c.beginPath();c.moveTo(sx(i),y0);c.lineTo(sx(i),y1);c.stroke();
      c.save();c.translate(sx(i),y0+10);c.rotate(-.5);txt(c,f,0,4,F(600,10),WD,'right');c.restore();});
    const ac=arguments[5];
    function line(a,col,w){const up=p*(a.length-1);c.strokeStyle=col;c.lineWidth=w;c.beginPath();
      for(let i=0;i<a.length&&i<=up+1;i++){i?c.lineTo(sx(i),sy(a[i])):c.moveTo(sx(i),sy(a[i]));}c.stroke();
      for(let i=0;i<a.length&&i<=up;i++){c.fillStyle=col;c.beginPath();c.arc(sx(i),sy(a[i]),4,0,7);c.fill();}}
    line(tr,'rgba(255,255,255,.5)',2);line(ci,ac,3.5);
    txt(c,'— Traditional circus',x0,y1-8,F(600,11),WD);txt(c,'— Cirque du Soleil',x1,y1-8,F(700,11),ac,'right');},
  priceTags(c,W,H,p,t,ac){const cy=H/2;
    function tag(cx,pr,l,col,s){c.save();c.translate(cx,cy);c.scale(s,s);c.fillStyle=col;rr(c,-60,-48,120,96,16);c.fill();
      txt(c,'☕',0,-8,'32px sans-serif','#fff','center');txt(c,'$'+pr,0,32,F(800,26),'#fff','center');c.restore();
      txt(c,l,cx,cy+78,F(700,13),WT,'center');}
    tag(W*.27,6,'Owner will SELL for',ac,ease(p*1.3));tag(W*.73,3,'Buyer will PAY','rgba(255,255,255,.28)',ease(p*1.3-.2));
    txt(c,'Same mug · 2× the price',W/2,28,F(700,14),'#fff','center');
    if(p>.6)txt(c,'↑ ownership inflates value',W/2,H-10,F(500,12),WD,'center');},
  peakEnd(c,W,H,p,t,ac){const x0=30,x1=W-20,y0=H-42,y1=30;
    c.strokeStyle=GRID;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y0);c.stroke();
    txt(c,'Experienced intensity over time',W/2,y1-10,F(600,12),WD,'center');
    const f=x=>.35+.25*Math.sin(x*9)*Math.exp(-Math.pow(x-.2,2)*8)+.8*Math.exp(-Math.pow(x-.55,2)*40)+.12*Math.exp(-Math.pow(x-.9,2)*30);
    const Y=x=>y0-Math.min(1,f(x))*(y0-y1);
    c.strokeStyle=ac;c.lineWidth=3.5;c.beginPath();const N=Math.floor(80*p);
    for(let i=0;i<=N;i++){const x=i/80;i?c.lineTo(x0+x*(x1-x0),Y(x)):c.moveTo(x0,Y(0));}c.stroke();
    if(p>.7){[['PEAK',.55],['END',1]].forEach(m=>{const px=x0+m[1]*(x1-x0)-(m[1]===1?2:0),py=Y(m[1]);
      c.fillStyle='#fff';c.beginPath();c.arc(px,py,6,0,7);c.fill();txt(c,m[0],px,py-12,F(800,12),ac,'center');});
      txt(c,'Memory ≈ average of these two',W/2,H-8,F(600,12),WT,'center');}},
  dkCurve(c,W,H,p,t,ac){const x0=40,x1=W-16,y0=H-42,y1=26;
    c.strokeStyle=GRID;c.beginPath();c.moveTo(x0,y1);c.lineTo(x0,y0);c.lineTo(x1,y0);c.stroke();
    txt(c,'↑ Confidence',2,y1+10,F(600,11),WD);txt(c,'Competence →',x1,y0+28,F(600,11),WD,'right');
    const f=x=>x<.12?.2+(.75/.12)*x:x<.4?.95-(.65/.28)*(x-.12):.3+(.45/.6)*(x-.4);
    c.strokeStyle=ac;c.lineWidth=3.5;c.beginPath();const N=Math.floor(100*p);
    for(let i=0;i<=N;i++){const x=i/100,X=x0+x*(x1-x0),Y=y0-f(x)*(y0-y1);i?c.lineTo(X,Y):c.moveTo(X,Y);}c.stroke();
    if(p>.5)txt(c,'"Mt. Stupid"',x0+.15*(x1-x0),y1+20,F(700,12),'#fff','center');
    if(p>.85)txt(c,'experts under-rate themselves →',x0+.62*(x1-x0),y0-(.6)*(y0-y1),F(500,11),WD,'center');},
  forgetting(c,W,H,p,t,ac){const x0=34,x1=W-16,y0=H-42,y1=28;
    c.strokeStyle=GRID;c.beginPath();c.moveTo(x0,y1);c.lineTo(x0,y0);c.lineTo(x1,y0);c.stroke();
    txt(c,'↑ Memory',2,y1+10,F(600,11),WD);txt(c,'Time →',x1,y0+28,F(600,11),WD,'right');
    c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;c.setLineDash([4,4]);c.beginPath();
    for(let i=0;i<=60;i++){const x=i/60,X=x0+x*(x1-x0),Y=y0-Math.exp(-x*3.4)*(y0-y1);i?c.lineTo(X,Y):c.moveTo(X,Y);}c.stroke();c.setLineDash([]);
    const rv=[0,.3,.6,.85],rt=[3.2,2,1.2,.7];c.strokeStyle=ac;c.lineWidth=3.5;c.beginPath();let s=false;
    for(let i=0;i<=120;i++){const x=i/120;if(x>p)break;let g=0;rv.forEach((r,k)=>{if(x>=r)g=k;});
      const X=x0+x*(x1-x0),Y=y0-Math.exp(-(x-rv[g])*rt[g])*(y0-y1);s?c.lineTo(X,Y):(c.moveTo(X,Y),s=true);}c.stroke();
    rv.slice(1).forEach(r=>{if(p>r){const X=x0+r*(x1-x0);txt(c,'review',X,y1-2,F(700,10),ac,'center');}});
    txt(c,'— spaced    - - cram',W/2,H-8,F(600,12),WD,'center');},
  entangle(c,W,H,p,t,ac){const y=H/2,a1=W*.24,a2=W*.76;
    c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=2;c.beginPath();
    for(let x=a1;x<=a2;x+=4){const yy=y+Math.sin((x-t*120)*.06)*9;x===a1?c.moveTo(x,yy):c.lineTo(x,yy);}c.stroke();
    const px=a1+((Math.sin(t*1.5)+1)/2)*(a2-a1);c.fillStyle=ac;c.beginPath();c.arc(px,y,5,0,7);c.fill();
    const fl=Math.floor(t*.7)%2;
    [[a1,fl===0],[a2,fl!==0]].forEach(([x,up])=>{c.save();c.translate(x,y);c.globalAlpha=ease(p*1.3);
      const g=c.createRadialGradient(0,0,2,0,0,32);g.addColorStop(0,ac);g.addColorStop(1,ac+'00');c.fillStyle=g;
      c.beginPath();c.arc(0,0,32,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(0,0,18,0,7);c.fill();
      txt(c,up?'↑':'↓',0,8,F(800,22),'#111','center');c.restore();
      txt(c,up?'spin ↑':'spin ↓',x,y+52,F(700,12),WD,'center');});
    txt(c,'Measure one → the other is instantly defined',W/2,H-8,F(600,12),WT,'center');},
  pillBrain(c,W,H,p,t,ac){const py=H/2;
    c.save();c.translate(W*.24,py);c.rotate(-.4);c.fillStyle='#fff';rr(c,-34,-15,68,30,15);c.fill();
    c.fillStyle=ac;rr(c,-34,-15,34,30,15);c.fill();c.restore();
    txt(c,'"No active drug"',W*.24,py+50,F(600,12),WD,'center');
    c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.beginPath();c.moveTo(W*.38,py);c.lineTo(W*.56,py);c.stroke();
    const bx=W*.74;txt(c,'🧠',bx,py+16,'52px sans-serif','#fff','center');
    for(let i=0;i<6;i++){const a=t*2+i,r=30+(Math.sin(t*3+i)+1)*6;c.fillStyle=ac;c.globalAlpha=.7*p;
      c.beginPath();c.arc(bx+Math.cos(a)*r,py-6+Math.sin(a)*r*.7,3,0,7);c.fill();c.globalAlpha=1;}
    txt(c,'Real, measurable effect',bx,py+56,F(700,12),ac,'center');
    txt(c,'The ritual & expectation do the work',W/2,H-8,F(600,12),WT,'center');},
  decayBars(c,W,H,p,t,ac){const ys=['300 BC','48 BC','200 AD','400 AD'],vs=[1,.72,.4,.12],x0=20,x1=W-16,y0=H-48,y1=30;
    txt(c,'Holdings of the Library over time',W/2,y1-12,F(600,12),WD,'center');const bw=(x1-x0)/ys.length-14;
    vs.forEach((v,i)=>{const a=ease(p*1.5-i*.15);if(a<=0)return;const x=x0+i*((x1-x0)/ys.length)+7,h=v*(y0-y1)*a;
      c.fillStyle=i===0?ac:`rgba(255,255,255,${.6-i*.12})`;rr(c,x,y0-h,bw,h,8);c.fill();
      txt(c,ys[i],x+bw/2,y0+18,F(600,11),WT,'center');if(i===1&&a>.5)txt(c,'🔥',x+bw/2,y0-h-6,'15px sans-serif','#fff','center');});
    txt(c,'Decline by neglect — not one fire',W/2,H-8,F(600,12),WT,'center');},
  keyboard(c,W,H,p,t,ac){const ks='QWERTY'.split(''),s=Math.min(46,(W-40)/6-8),tw=ks.length*(s+8)-8,sx=(W-tw)/2,ky=H/2-s/2+6;
    txt(c,'· — ·· morse / telegraph roots',W/2,ky-28,F(600,12),WD,'center');
    ks.forEach((k,i)=>{const a=ease(p*1.6-i*.12);if(a<=0)return;const x=sx+i*(s+8),pop=Math.sin(t*3+i)*2;
      c.save();c.globalAlpha=a;c.fillStyle=i%2?'rgba(255,255,255,.18)':ac;rr(c,x,ky+pop,s,s,9);c.fill();
      txt(c,k,x+s/2,ky+s/2+7+pop,F(800,19),'#fff','center');c.restore();});
    txt(c,"Stuck not because it's best — path dependence",W/2,H-8,F(600,12),WT,'center');},
  recallSpeed(c,W,H,p,t,ac){const rows=[{l:'Leader brand',v:.18,c:ac,ms:'0.3s'},{l:'Rival brand',v:.85,c:'rgba(255,255,255,.28)',ms:'1.9s'}];
    const x0=14,mw=W-14-60-x0;txt(c,'Time to come to mind (recall speed)',W/2,22,F(600,12),WD,'center');
    rows.forEach((r,i)=>{const y=58+i*60;txt(c,r.l,x0,y-8,F(700,13),WT);c.fillStyle='rgba(255,255,255,.1)';rr(c,x0,y,mw,20,10);c.fill();
      c.fillStyle=r.c;rr(c,x0,y,Math.max(10,mw*r.v*ease(p*1.4)),20,10);c.fill();
      txt(c,r.ms,x0+mw+8,y+15,F(800,14),i?WD:'#fff');if(!i&&p>.7)txt(c,'⚡ wins the 3-second decision',x0,y+38,F(600,11),ac);});}
};

window.makeDiagram=function(canvas,o){const c=canvas.getContext('2d');let raf,t=0,W=1,H=1,running=true;
  const dpr=Math.min(2,window.devicePixelRatio||1);
  function size(){W=canvas.offsetWidth||300;H=canvas.offsetHeight||300;canvas.width=W*dpr;canvas.height=H*dpr;c.setTransform(dpr,0,0,dpr,0,0);}
  size();const ro=new ResizeObserver(size);ro.observe(canvas);const fn=VIZ[o.viz];
  function frame(){t+=1/60;c.clearRect(0,0,W,H);try{fn&&fn(c,W,H,ease(Math.min(1,(t%7)/1.6)),t,o.color[0],o);}catch(e){}
    if(running)raf=requestAnimationFrame(frame);}
  return{start(){if(!running){running=true;t=0;frame();}},stop(){running=false;cancelAnimationFrame(raf);},
    destroy(){running=false;cancelAnimationFrame(raf);ro.disconnect();},init(){t=0;frame();}};
};
})();
