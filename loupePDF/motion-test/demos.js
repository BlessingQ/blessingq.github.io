// Motion studies for 1.6.0. The spring is the one of SwiftUI spring(duration:bounce:) and Flutter's
// SpringDescription.withDurationAndBounce, so the numbers can go into the app as they are.
const C={hero:'#0A5BDB',ink:'#0D1526',sub:'#5F6980',soft:'#EFF3F9',card:'#F3F6FB',as:'#DDE9FC',desk:'#E3E7F0',red:'#D2262B',ok:'#0F7A41',line:'#C3CBD8'};
const F='"Apple SD Gothic Neo",-apple-system,"Noto Sans KR",sans-serif', M='AppleMyungjo,"Noto Serif KR",serif';
class Spring{constructor(x,dur,bounce=0){this.x=x;this.v=0;this.to=x;this.set(dur,bounce)}
 set(dur,bounce){const w=2*Math.PI/dur;this.k=w*w;this.c=2*(bounce>0?1-bounce:1/(1+bounce))*w;return this}
 jump(x){this.x=this.to=x;this.v=0}
 step(dt){const n=Math.max(1,Math.ceil(dt/.002)),h=dt/n;for(let i=0;i<n;i++){this.v+=(-this.k*(this.x-this.to)-this.c*this.v)*h;this.x+=this.v*h}}}
class Ease{constructor(x,ms){this.x=x;this.a=x;this.to=x;this.ms=ms;this.t=1e9}go(to){this.a=this.x;this.to=to;this.t=0}step(dt){this.t+=dt*1000;const p=Math.min(1,this.t/this.ms),e=1-(1-p)**3;this.x=this.a+(this.to-this.a)*e}}
const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),W=340,H=300;
function rr(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,Math.min(r,w/2,h/2))}
function txt(g,s,x,y,px,o={}){g.font=`${o.w||500} ${px}px ${o.f||F}`;g.fillStyle=o.c||C.ink;g.textAlign=o.a||'left';g.textBaseline='middle';g.fillText(s,x,y)}
function seal(g,x,y,s,a=1){g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.strokeStyle=g.fillStyle=C.red;g.lineWidth=2.4;g.beginPath();g.arc(0,0,21,0,7);g.stroke();txt(g,'이도',0,-8,14.5,{w:700,f:M,a:'center',c:C.red});txt(g,'윤인',0,8,14.5,{w:700,f:M,a:'center',c:C.red});g.restore()}
function paper(g){g.fillStyle='#fff';g.fillRect(0,0,W,H);txt(g,'주택 임대차 계약서',W/2,34,17,{f:M,a:'center'});
 ['제2조 보증금은 금 30,000,000원으로 한다.','제3조 월 차임은 매월 25일에 지급한다.','제12조 만료 60일 전까지 서면으로 알린다.'].forEach((s,i)=>txt(g,s,24,74+i*25,12.5,{f:M}));
 txt(g,'2026년 12월 28일',W/2,166,12.5,{f:M,a:'center'});
 [['임대인','김하나',204],['임차인','이도윤',246]].forEach(([a,b,y])=>{txt(g,a,60,y,14,{f:M});txt(g,b,124,y,14,{f:M});g.strokeStyle='#1B2436';g.lineWidth=.8;g.beginPath();g.moveTo(112,y+13);g.lineTo(262,y+13);g.stroke();txt(g,'(인)',240,y,12.5,{f:M,c:'#465068'})})}
function finger(g,x,y,on){g.save();g.globalAlpha=on?.9:.25;g.fillStyle='rgba(10,91,219,.22)';g.strokeStyle=C.hero;g.lineWidth=1.5;g.beginPath();g.arc(x,y,on?13:15,0,7);g.fill();g.stroke();g.restore()}
function buzz(g,k,x=W-20,y=20){if(k<=0)return;g.save();g.globalAlpha=cl(k);g.strokeStyle=C.hero;g.lineWidth=2;for(const r of[5,9,13]){g.beginPath();g.arc(x-14,y,r+(1-k)*5,-.7,.7);g.stroke()}g.restore()}
const D={};
// 1. A seal comes down on the paper.
D.stamp={t:'도장·서명 놓기',now:'누르는 순간 이미 놓여 있음',next:'종이에 눌렸다가 살짝 되돌아옴',hint:'화면을 눌러 보세요',len:1.5,script:[[.25,'down',240,246],[.33,'up',240,246]],
 make(n){const s={n,x:240,y:246,on:false,sc:new Spring(1,.28,.34),a:new Ease(0,70),press:new Spring(0,.3,.1),b:0,hit:true};
 s.down=(x,y)=>{s.on=true;s.x=cl(x,30,W-30);s.y=cl(y,30,H-30);if(!n){s.a.x=1;s.a.a=1;s.a.to=1;s.sc.jump(1);return}s.sc.x=1.7;s.sc.v=-9;s.sc.to=1;s.a.x=0;s.a.go(1);s.hit=false};
 s.step=dt=>{if(n){s.sc.step(dt);s.a.step(dt);if(!s.hit&&s.sc.x<=1){s.hit=true;s.b=1;s.press.v=14}s.press.step(dt);s.b-=dt*3}};
 s.draw=g=>{g.save();const p=s.press.x;g.translate(W/2,H/2);g.scale(1-p*.012,1-p*.012);g.translate(-W/2,-H/2);paper(g);if(s.on){const l=Math.max(0,s.sc.x-1);if(n&&l>0){g.save();g.globalAlpha=.16*s.a.x*cl(l/.3);g.fillStyle='#0D1526';g.filter='blur(3px)';g.beginPath();g.arc(s.x+l*10,s.y+l*34,21*s.sc.x*.92,0,7);g.fill();g.restore()}seal(g,s.x,s.y-l*26,s.sc.x,s.a.x)}g.restore();buzz(g,s.b)};return s}};
// 2. The loupe grows out of the finger and trails it like a drop; what it shows is always exactly the finger's point.
D.loupe={t:'돋보기',now:'나타나고 사라지는 것이 뚝 끊김',next:'손끝에서 자라고, 물방울처럼 따라옴',hint:'누른 채로 움직여 보세요',len:2.3,script:[[.2,'down',96,208],[.55,'move',96,208],[.66,'move',130,222],[.78,'move',186,240],[.9,'move',232,247],[1,'move',240,247],[1.65,'up',240,247]],
 make(n){const s={n,on:false,fx:96,fy:208,sc:new Spring(0,.32,.26),x:new Spring(96,.2,.16),y:new Spring(208,.2,.16)};
 s.down=(x,y)=>{s.on=true;s.fx=x;s.fy=y;s.x.jump(x);s.y.jump(y);s.sc.set(.32,.26);s.sc.to=1;if(!n)s.sc.jump(1)};s.move=(x,y)=>{if(!s.on)return;s.fx=x;s.fy=y;if(n){s.x.to=x;s.y.to=y}else{s.x.jump(x);s.y.jump(y)}};s.up=()=>{s.on=false;s.sc.set(.2,0);s.sc.to=0;if(!n)s.sc.jump(0)};
 s.step=dt=>{if(n){s.sc.step(dt);s.x.step(dt);s.y.step(dt)}};
 s.draw=g=>{paper(g);if(s.on)finger(g,s.fx,s.fy,true);const k=s.sc.x;if(k<.02)return;const v=Math.hypot(s.x.v,s.y.v),e=n?cl(v/3200,0,.16):0,an=Math.atan2(s.y.v,s.x.v),R=52,cy=s.y.x-lerp(0,86,k),cx=s.x.x;
  g.save();g.translate(cx,cy);g.rotate(an);g.scale((1+e)*k,(1-e*.8)*k);g.beginPath();g.arc(0,0,R,0,7);g.restore();g.save();g.shadowColor='rgba(8,30,80,.32)';g.shadowBlur=18;g.shadowOffsetY=8;g.fillStyle='#fff';g.fill();g.restore();
  g.save();g.clip();g.translate(cx,cy);g.scale(2.2,2.2);g.translate(-s.fx,-s.fy);paper(g);g.restore();
  g.save();g.translate(cx,cy);g.rotate(an);g.scale((1+e)*k,(1-e*.8)*k);g.beginPath();g.arc(0,0,R,0,7);g.restore();g.lineWidth=4;g.strokeStyle='#fff';g.stroke();g.lineWidth=1.5;g.strokeStyle=C.hero;g.stroke();
  g.strokeStyle=C.hero;g.lineWidth=1.2;for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1]]){g.beginPath();g.moveTo(cx+a*5*k,cy+b*5*k);g.lineTo(cx+a*17*k,cy+b*17*k);g.stroke()}};return s}};
// 3. A drag that catches on the signature line.
D.snap={t:'줄에 달라붙기',now:'손으로 눈대중해서 맞춤',next:'서명 줄 가까이에서 착 달라붙음',hint:'서명을 끌어 줄 근처로 가져가 보세요',len:2.4,script:[[.25,'down',116,146],[.4,'move',132,166],[.55,'move',154,196],[.7,'move',172,216],[.85,'move',186,230],[1,'move',192,236],[1.3,'move',196,239],[1.6,'move',197,240],[1.75,'up',197,240]],
 make(n){const s={n,x:new Spring(116,.2,.22),y:new Spring(146,.2,.22),g:null,at:false,b:0,ln:new Ease(0,90)};const T=[[205,203],[205,245]];
 s.put=(x,y)=>{if(!n){s.x.jump(x);s.y.jump(y);return}const h=T.find(t=>Math.abs(t[0]-x)<26&&Math.abs(t[1]-y)<17);if(h){if(!s.at){s.b=1;s.ln.go(1)}s.at=h;s.x.to=h[0];s.y.to=h[1]}else{if(s.at)s.ln.go(0);s.at=false;s.x.to=x;s.y.to=y}};
 s.down=(x,y)=>{s.g=[s.x.x-x,s.y.x-y];s.f=[x,y]};s.move=(x,y)=>{if(!s.g)return;s.f=[x,y];s.put(x+s.g[0],y+s.g[1])};s.up=()=>{s.g=null};
 s.step=dt=>{if(n){s.x.step(dt);s.y.step(dt)}s.ln.step(dt);s.b-=dt*3};
 s.draw=g=>{paper(g);const w=92,h=24,x=s.x.x-w/2,y=s.y.x-h/2;if(s.ln.x>0&&s.at){g.save();g.globalAlpha=s.ln.x;g.strokeStyle='#E0218A';g.lineWidth=1.6;g.beginPath();g.moveTo(96,s.at[1]+13);g.lineTo(278,s.at[1]+13);g.stroke();g.restore()}
  g.save();g.setLineDash([5,3]);g.strokeStyle=C.hero;g.lineWidth=1.4;g.fillStyle='rgba(10,91,219,.09)';g.fillRect(x,y,w,h);g.strokeRect(x,y,w,h);g.restore();g.save();g.translate(x+4,y-7);g.scale(.29,.33);g.strokeStyle='#14213D';g.lineWidth=5.5;g.lineCap='round';g.stroke(new Path2D('M44 30c-18 4-24 40-6 46 18 0 24-42 6-46M82 14c2 32 0 60-4 92M118 32c14-3 28-4 42-4M120 32c-2 10-3 18-2 26 14 2 28 0 44-4M140 58c0 10 0 18-1 26M104 88c22-5 44-7 68-7M226 16c-14 2-18 24-2 28 16 0 20-24 2-28M194 58c26-4 48-6 74-6M218 58c0 8-1 14-3 20M240 56c0 8 0 14-1 20M206 82c0 8 0 14 2 22 22 0 48-6 84-18'));g.restore();if(s.g)finger(g,s.f[0],s.f[1],true);buzz(g,s.b)};return s}};
// 4. The chosen option: the cobalt pill flows to the next one.
D.pill={t:'고르는 알약',now:'색만 바뀜',next:'파란 알약이 늘어나며 옮겨 감',hint:'낱말을 눌러 보세요',len:2.1,script:[[.25,'down',270,150],[1.15,'down',170,150]],
 make(n){const L=['작게','보통','크게'],c=i=>24+4+i*97.3;const s={n,i:0,l:new Spring(c(0),.36,.12),r:new Spring(c(0)+97.3,.36,.12),f:L.map((_,i)=>new Ease(i?0:1,150)),p:new Spring(1,.24,.2),b:0};
 s.down=(x,y)=>{const j=cl(Math.floor((x-28)/97.3),0,2);if(j===s.i)return;const right=j>s.i;s.l.set(right?.44:.26,.14);s.r.set(right?.26:.44,.14);s.l.to=c(j);s.r.to=c(j)+97.3;s.f[s.i].go(0);s.f[j].go(1);s.i=j;if(n)s.b=1};
 s.step=dt=>{s.l.step(dt);s.r.step(dt);s.f.forEach(e=>e.step(dt));s.b-=dt*3.5};
 s.draw=g=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);txt(g,'글자 크기',28,100,16,{w:700});g.fillStyle=C.soft;rr(g,24,124,300,54,27);g.fill();if(n){g.fillStyle=C.hero;const w=s.r.x-s.l.x,q=cl((w-97.3)/200,0,.16);rr(g,s.l.x,128+46*q/2,w-8,46*(1-q),23);g.fill()}
  L.forEach((t,i)=>{const o=n?0:s.f[i].x;if(!n&&o>0){g.save();g.globalAlpha=o;g.fillStyle=C.hero;rr(g,c(i),128,89.3,46,23);g.fill();g.restore()}txt(g,t,c(i)+44.6,151,15.5,{w:600,a:'center',c:o>.5?'#fff':'#465068'})});if(n){g.save();const w=s.r.x-s.l.x,q=cl((w-97.3)/200,0,.16);rr(g,s.l.x,128+46*q/2,w-8,46*(1-q),23);g.clip();L.forEach((t,i)=>txt(g,t,c(i)+44.6,151,15.5,{w:600,a:'center',c:'#fff'}));g.restore()}txt(g,'가나다 ABC 123',28,224,[15,19,25][s.i],{w:500});buzz(g,s.b)};return s}};
// 5. Double tap: the page comes closer instead of being replaced.
D.zoom={t:'두 번 두드려 확대',now:'한 장면 만에 다른 화면이 됨',next:'두드린 곳으로 빨려 들어감',hint:'확대할 곳을 눌러 보세요',len:2.3,script:[[.3,'down',240,246],[1.35,'down',170,150]],
 make(n){const s={n,z:new Spring(0,.42,.06),cx:240,cy:246,fl:0};s.down=(x,y)=>{if(s.z.to<.5){s.cx=x;s.cy=y;s.z.to=1}else s.z.to=0;if(!n)s.z.jump(s.z.to);s.fl=1;s.fx=x;s.fy=y};s.step=dt=>{if(n)s.z.step(dt);s.fl-=dt*4};
 s.draw=g=>{const z=Math.pow(2.5,s.z.x),k=s.z.x;g.fillStyle=C.desk;g.fillRect(0,0,W,H);const tx=cl(W/2-s.cx*2.5,W-W*2.5,0)*k*(z-1)/(1.5*k||1),ty=cl(H/2-s.cy*2.5,H-H*2.5,0)*k*(z-1)/(1.5*k||1);g.save();g.translate(tx,ty);g.scale(z,z);paper(g);g.restore();if(s.fl>0)finger(g,s.fx,s.fy,s.fl>.5)};return s}};
// 6. The end of a job: seen first, and only then the advertisement.
D.done={t:'작업이 끝날 때',now:'완성 화면이 0.1초 만에 광고로 덮임',next:'완성을 먼저 보여 주고, 그다음 광고',hint:'화면을 눌러 다시 보세요',len:4,script:[[.15,'down',170,150]],
 make(n){const s={n,t:-1,p:new Spring(.55,.5,0),k:new Spring(0,.36,.32),card:new Spring(1,.5,.18),b:0,h:false};s.down=()=>{s.t=0;s.p.jump(.55);s.k.jump(0);s.card.jump(1);s.h=false};
 s.step=dt=>{if(s.t<0)return;s.t+=dt;const t=s.t;if(n){s.p.to=t<.2?.7:t<.4?.86:1;s.p.step(dt);if(t>.85){s.k.to=1;if(!s.h){s.h=true;s.b=1}}s.k.step(dt);if(t>2.55){s.card.to=0;s.card.step(dt)}s.b-=dt*3}else{s.p.jump(t<.3?.62:t<.6?.68:.97)}};
 const res=(g,a,sc=1,dy=0)=>{g.save();g.globalAlpha=a;g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle=C.hero;g.fillRect(0,0,W,58);txt(g,'완료',22,30,20,{w:700,c:'#fff'});g.translate(W/2,170+dy);g.scale(sc,sc);g.translate(-W/2,-170);g.fillStyle='#E3F5EA';rr(g,18,74,304,54,22);g.fill();g.fillStyle=C.ok;g.beginPath();g.arc(48,101,16,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(41,101);g.lineTo(46,106);g.lineTo(55,96);g.stroke();txt(g,'이 기기에서 안전하게 완성됐어요',76,101,13.5,{w:600});g.fillStyle=C.card;rr(g,18,138,304,146,22);g.fill();g.save();g.beginPath();g.rect(110,148,120,136);g.clip();g.translate(110,148);g.scale(.353,.353);paper(g);seal(g,240,246,1);g.restore();g.restore()};
 const ad=g=>{g.fillStyle='#2A2C33';g.fillRect(0,0,W,H);txt(g,'광고',W/2,H/2,22,{w:600,a:'center',c:'#9AA2B1'})};
 const dlg=(g,a,f)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.32;paper(g);g.restore();g.fillStyle='rgba(13,21,38,.28)';g.fillRect(0,0,W,H);g.fillStyle='#fff';rr(g,50,84,240,132,26);g.fill();f()};
 const bar=g=>{g.fillStyle=C.soft;rr(g,76,126,188,10,5);g.fill();g.fillStyle=C.hero;rr(g,76,126,188*cl(s.p.x),10,5);g.fill()};
 s.draw=g=>{const t=s.t;if(!n){if(t<.9)dlg(g,1,()=>{bar(g);txt(g,'저장하는 중… '+Math.round(cl(s.p.x)*100)+'%',W/2,166,14.5,{a:'center'})});else if(t<1.0)res(g,cl((t-.9)*5));else if(t<2.4)ad(g);else res(g,1)}
  else if(t<1.75)dlg(g,1,()=>{const q=cl(s.k.x*1.4);if(q<1){g.save();g.globalAlpha=1-q;bar(g);txt(g,'저장하는 중… '+Math.round(cl(s.p.x)*100)+'%',W/2,166,14.5,{a:'center'});g.restore()}if(s.k.x>.01){g.save();g.translate(W/2,132);const k=Math.max(0,s.k.x);g.scale(k,k);g.fillStyle=C.ok;g.beginPath();g.arc(0,0,26,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=5;g.lineCap='round';g.lineJoin='round';const m=cl((s.t-.95)/.22);g.beginPath();g.moveTo(-11,1);if(m<.4)g.lineTo(-11+8*m/.4,1+8*m/.4);else{g.lineTo(-3,9);g.lineTo(-3+15*(m-.4)/.6,9-18*(m-.4)/.6)}if(m>0)g.stroke();g.restore();g.save();g.globalAlpha=cl(s.k.x);txt(g,'완성됐어요',W/2,182,17,{w:700,a:'center'});g.restore()}});
  else if(t<2.55)ad(g);else res(g,1,1-.05*s.card.x,34*s.card.x);buzz(g,s.b)};return s}};
function run(d,n,t){const s=D[d].make(n);let q=[...D[d].script],now=0;const dt=1/120;while(now<t-1e-6){while(q.length&&q[0][0]<=now){const[,k,x,y]=q.shift();s[k]&&s[k](x,y)}
  // moves are given at points in time; in between the finger glides
  const p=[...D[d].script].filter(e=>e[0]<=now&&e[1]!=='up').pop(),m=q[0];if(p&&m&&m[1]==='move'&&s.move){const u=(now-p[0])/(m[0]-p[0]);s.move(lerp(p[2],m[2],u),lerp(p[3],m[3],u))}
  s.step(dt);now+=dt}return s}
