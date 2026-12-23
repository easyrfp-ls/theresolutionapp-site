const W=1080,H=1920,INK='#2b2c4b',PUR='#7769db',LAV='#e6e0fb',COR='#ee6c5b',YEL='#fbdc55',GRN='#35b779',PAPER='#fefaf0',BLU='#4aa3f0',PINK='#ffc9c0';
let ctx=null;
let T=0,BF=0,M=[1,0,0,1,0,0],G=null,pen=null,AMP=1.5;
const SFX=new Map();const sfx=(k,t,v=1)=>SFX.set(k+t.toFixed(2),{k,t,v});
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,p)=>a+(b-a)*p;
const io=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,outC=p=>1-Math.pow(1-p,3),inQ=p=>p*p;
const back=p=>p<=0?0:p>=1?1:1+2.7*Math.pow(p-1,3)+1.7*Math.pow(p-1,2);
const el=p=>p<=0?0:p>=1?1:Math.pow(2,-9*p)*Math.sin((p*8-.75)*2*Math.PI/3)+1;
const e=(t0,d,f=io)=>f(clamp((T-t0)/d));
const mul=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
const ap=(m,p)=>[m[0]*p[0]+m[2]*p[1]+m[4],m[1]*p[0]+m[3]*p[1]+m[5]];
const msc=()=>Math.sqrt(Math.abs(M[0]*M[3]-M[1]*M[2]));
function at(x,y,o,fn){const s=o.s??1,r=o.r||0,c=Math.cos(r),n=Math.sin(r),sx=s*(o.sx??1),sy=s*(o.sy??1);if(Math.abs(s)<.002)return;const k=M;M=mul(M,[c*sx,n*sx,-n*sy,c*sy,x,y]);fn();M=k;}
// pop-in wrapper with sound
function pop(t0,x,y,fn,d=.55,r=0){if(typeof t0==='number')sfx('pop',t0);if(T<t0)return;at(x,y,{s:el(clamp((T-t0)/d)),r},fn);}
function emit(it){if(G)G.push(it);else draw(it,1);}
function wob(x,y){const s=BF*2.4,f=.011;return[x+AMP*(Math.sin(y*f+s)+.6*Math.sin(x*f*2.3+y*f*1.7+s*1.7)),y+AMP*(Math.cos(x*f+s*1.3)+.6*Math.sin(y*f*2.1-x*f*1.3+s*2.1))];}
function smooth(p,cl){const o=[],n=p.length,g=i=>cl?p[(i+n)%n]:p[clamp(i,0,n-1)];for(let i=0;i<(cl?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),k=Math.max(3,Math.min(14,Math.hypot(c[0]-b[0],c[1]-b[1])/12|0));for(let j=0;j<k;j++){const t=j/k,t2=t*t,t3=t2*t;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)));}}o.push(cl?p[0]:p[n-1]);return o;}
function dens(p){const o=[p[0]];for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],k=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/40)||1;for(let j=1;j<=k;j++)o.push([lerp(a[0],b[0],j/k),lerp(a[1],b[1],j/k)]);}return o;}
// o: c color,w width,f fill,cl closed,inner,sm smooth,a alpha
function path(p,o={}){if(o.cl&&!o.sm)p=[...p,p[0]];p=o.sm?smooth(p,o.cl):dens(p);const s=msc();p=p.map(q=>ap(M,q));let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);emit({k:'p',p,L,w:(o.w??7)*s,iw:o.inner?(o.w-(o.ow??11))*s:0,inner:o.inner,c:o.c===undefined?INK:o.c,f:o.f,a:o.a??1});}
const line=(x1,y1,x2,y2,o)=>path([[x1,y1],[x2,y2]],o);
function ell(x,y,rx,ry,o={}){const p=[],n=Math.max(28,Math.min(90,Math.max(rx,ry)/4|0)),s=o.st??-2;for(let i=0;i<=n;i++){const a=s+i/n*Math.PI*2;p.push([x+Math.cos(a)*rx,y+Math.sin(a)*ry]);}path(p,o);}
const circ=(x,y,r,o)=>ell(x,y,r,r,o);
function rr(x,y,w,h,r,o){const p=[],c=(cx,cy,a)=>{for(let i=0;i<=5;i++){const b=a+i/5*Math.PI/2;p.push([cx+Math.cos(b)*r,cy+Math.sin(b)*r]);}};c(x+r,y+r,Math.PI);c(x+w-r,y+r,1.5*Math.PI);c(x+w-r,y+h-r,0);c(x+r,y+h-r,Math.PI/2);path(p,{...o,cl:1});}
const F="'Marker Felt','Gochi Hand',cursive";
function txt(s,x,y,z,o={}){ctx.save();ctx.font=`${o.b===0?400:700} ${z}px ${F}`;const w=ctx.measureText(s).width;ctx.restore();const x0=o.al==='l'?x:o.al==='r'?x-w:x-w/2;emit({k:'t',s,x:x0,y,z,w,m:M,c:o.c||INK,L:w*1.6*msc(),b:o.b,a:o.a??1});}
function draw(it,p){if(p<=0)return null;ctx.save();ctx.globalAlpha*=it.a;let tip=null;
 if(it.k==='t'){ctx.transform(...it.m);const j=BF*1.7+it.x*.1;ctx.translate(it.x+it.w/2+Math.sin(j)*AMP*.4,it.y+Math.cos(j*1.3)*AMP*.4);ctx.rotate(Math.sin(j*2)*.004);ctx.font=`${it.b===0?400:700} ${it.z}px ${F}`;if(p<1){ctx.beginPath();ctx.rect(-it.w/2-it.z*.2,-it.z*1.2,it.w*p+it.z*.2,it.z*1.7);ctx.clip();tip=ap(it.m,[it.x+it.w*p,it.y-it.z*.3+Math.sin(T*55)*it.z*.26]);}ctx.fillStyle=it.c;ctx.fillText(it.s,-it.w/2,0);}
 else{const q=it.p;if(it.f){ctx.save();ctx.globalAlpha*=clamp((p-.45)/.5);ctx.fillStyle=it.f;ctx.beginPath();q.forEach((a,i)=>{const b=wob(...a);i?ctx.lineTo(...b):ctx.moveTo(...b)});ctx.fill();ctx.restore();}
  if(it.c||p<1){ctx.lineCap=ctx.lineJoin='round';ctx.beginPath();let r=it.L*p,l=q[0];ctx.moveTo(...wob(...l));for(let i=1;i<q.length;i++){const d=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);if(r<d){const u=d?r/d:0;l=[lerp(q[i-1][0],q[i][0],u),lerp(q[i-1][1],q[i][1],u)];ctx.lineTo(...wob(...l));break;}r-=d;l=q[i];ctx.lineTo(...wob(...l));}
   if(it.c){ctx.strokeStyle=it.c;ctx.lineWidth=it.w;ctx.stroke();if(it.inner){ctx.strokeStyle=it.inner;ctx.lineWidth=it.iw;ctx.stroke();}}if(p<1)tip=l;}}
 ctx.restore();return tip;}
// draw-on group: strokes inside are revealed one after another
function grp(t0,d,fn,o={}){sfx('scr'+(o.q?'q':''),t0,d);if(T<t0)return;if(T>=t0+d||G){fn();return;}G=[];fn();const it=G;G=null;const tot=it.reduce((a,b)=>a+b.L+12,0);let r=tot*clamp((T-t0)/d);for(const i of it){const l=i.L+12;const tip=draw(i,clamp(r/l));if(tip&&!o.np)pen=tip;r-=l;if(r<=0)break;}}
function alpha(a,fn){ctx.save();ctx.globalAlpha*=a;fn();ctx.restore();}
function clipY(y,fn){ctx.save();const a=ap(M,[-3000,y-4000]),b=ap(M,[4000,y]);ctx.beginPath();ctx.rect(a[0],a[1],b[0]-a[0],b[1]-a[1]);ctx.clip();fn();ctx.restore();}

function limb(a,b,L,dir,col,w=34){const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,h=d<L?Math.sqrt(L*L-d*d)/2:0,m=[(a[0]+b[0])/2-dy/d*h*dir,(a[1]+b[1])/2+dx/d*h*dir];path([a,[lerp(a[0],m[0],.85),lerp(a[1],m[1],.85)],[lerp(b[0],m[0],.85),lerp(b[1],m[1],.85)],b],{sm:1,w,inner:col});}
const ME={skin:'#ffd3ae',top:PUR,leg:'#4b4d78',band:COR,hair:'tuft',hc:'#5a3a2c'};
const FR={skin:'#b97a50',top:BLU,leg:'#4b4d78',hair:'curl',hc:'#2d2130'};
const GR={skin:'#ffdcc4',top:'#f3a5b8',leg:'#8a6fb0',hair:'bun',hc:'#d8d7e4',glass:1};
const KD={skin:'#e8b184',top:YEL,leg:'#3f8f77',hair:'pony',hc:'#7a3d22'};
function person(x,y,o){const P=o.pose||{};at(x,y,{s:o.s||1,sx:o.flip?-1:1,r:o.r||0},()=>{
 const hip=P.hip||[0,-92],sh=[hip[0]+(P.lean||0),hip[1]-108],hd=[sh[0]+(P.hx||0),sh[1]-66+(P.hy||0)];
 const lf=P.lf||[-24,0],rf=P.rf||[24,0],lh=P.lh||[-60,-100],rh=P.rh||[60,-100];
 const arm=(s,h)=>{limb([sh[0]+s*24,sh[1]+20],h,118,P['e'+(s<0?'l':'r')]??(h[1]<-175?s:-s),o.top,34);circ(h[0],h[1],15,{f:o.skin,w:6});};
 const leg=(s,f)=>{limb([hip[0]+s*15,hip[1]-6],[f[0],f[1]-10],96,P.kn??-1,o.leg,36);path([[f[0]-16,f[1]],[f[0]-14,f[1]-20],[f[0]+8,f[1]-22],[f[0]+30,f[1]-8],[f[0]+30,f[1]]],{cl:1,f:'#fff',w:6});};
 if(o.cape){const k=Math.sin(T*7)*14;path([[sh[0]-20,sh[1]+4],[sh[0]-70,sh[1]+70],[hip[0]-110+k,hip[1]+50],[hip[0]-40,hip[1]+34+k/2],[hip[0]+40,hip[1]+40],[sh[0]+24,sh[1]+4]],{cl:1,sm:1,f:COR});}
 if(!P.front)arm(-1,lh);leg(-1,lf);leg(1,rf);
 path([[sh[0]-27,sh[1]+4],[sh[0]+27,sh[1]+4],[sh[0]+42,sh[1]+30],[hip[0]+38,hip[1]+6],[hip[0],hip[1]+16],[hip[0]-38,hip[1]+6],[sh[0]-42,sh[1]+30]],{cl:1,sm:1,f:o.top});
 if(o.medal){path([[sh[0]-18,sh[1]+6],[sh[0],sh[1]+60],[sh[0]+18,sh[1]+6]],{c:COR,w:7});circ(sh[0],sh[1]+68,16,{f:YEL,w:5});}
 at(hd[0],hd[1],{r:P.hr||0},()=>{const hc=o.hc;
  if(o.hair==='curl')path([...Array(9)].map((_,i)=>{const a=Math.PI*(.98+i/8*1.04);return[Math.cos(a)*(i%2?84:68),Math.sin(a)*(i%2?84:68)+6]}).concat([[50,20],[-50,20]]),{cl:1,sm:1,f:hc});
  if(o.hair==='bun')circ(0,-76,28,{f:hc});
  if(o.hair==='pony')for(const s of[-1,1])path([[s*48,-24],[s*96,-40],[s*98,14],[s*60,0]],{cl:1,sm:1,f:hc});
  circ(0,0,60,{f:o.skin});
  if(o.hair==='tuft')path([[-46,-38],[-40,-58],[-26,-56],[-22,-80],[-4,-66],[10,-88],[18,-64],[36,-70],[36,-54],[48,-36],[0,-46]],{cl:1,f:hc,w:6});
  else path([[-59,-10],[-50,-42],[0,-64],[50,-42],[59,-10],[30,-34],[-10,-30]],{cl:1,sm:1,f:hc,w:6});
  if(o.band)path([[-44,-43],[0,-52],[44,-43],[57,-20],[0,-29],[-57,-20]],{cl:1,f:o.band,w:6});
  if(o.hat==='chef'){path([[-44,-40],[-48,-78],[-78,-104],[-46,-136],[0,-126],[44,-138],[78,-104],[48,-78],[44,-40]],{cl:1,sm:1,f:'#fff'});}
  if(o.hat==='grad'){path([[-46,-44],[-40,-70],[40,-70],[46,-44]],{cl:1,f:INK});path([[0,-108],[90,-78],[0,-50],[-90,-78]],{cl:1,f:INK});path([[0,-78],[66,-72],[68,-34]],{c:YEL,w:7});}
  const lk=o.look||[0,0],ey=o.eyes||'dot',bl=((T+x*.013)%2.9)<.1;
  for(const s of[-1,1]){const ex=s*20+lk[0],yy=0+lk[1];
   if(ey==='happy')path([[ex-9,yy+3],[ex,yy-7],[ex+9,yy+3]],{sm:1,w:6});
   else if(bl||ey==='closed')line(ex-8,yy,ex+8,yy,{w:6});
   else if(ey==='wide'){ell(ex,yy,13,15,{f:'#fff',w:5});circ(ex+lk[0]*.3,yy,4,{f:INK,w:4});}
   else if(ey==='flat'){ell(ex,yy+2,5,6,{f:INK,w:3});line(ex-11,yy-7,ex+11,yy-7,{w:6});}
   else ell(ex,yy,5,8,{f:INK,w:3});
   if(o.brow)line(ex-10,yy-18-(s<0?0:o.brow),ex+10,yy-18-(s<0?0:o.brow*.6),{w:6});
   circ(s*37+lk[0]*.5,17,7,{f:PINK,c:null});if(o.glass)circ(ex,yy,17,{w:5});}
  const mx=lk[0],m=o.mouth||'smile';
  if(m==='smile')path([[mx-13,20],[mx,28],[mx+13,20]],{sm:1,w:6});if(m==='flat')line(mx-11,25,mx+11,25,{w:6});if(m==='sad')path([[mx-12,30],[mx,22],[mx+12,30]],{sm:1,w:6});if(m==='o')ell(mx,27,8,10,{f:INK,w:3});if(m==='grin')path([[mx-18,17],[mx+18,17],[mx+10,33],[mx-10,33]],{cl:1,f:'#fff',w:6});
  if(o.party)path([[-28,-46],[4,-120],[28,-46]],{cl:1,f:o.party});
 });
 if(P.front)arm(-1,lh);arm(1,rh);
 if(o.after)o.after({hip,sh,hd,lh,rh});
});}
function run(ph,k=1){const f=a=>[Math.cos(a)*56*k,-Math.max(0,Math.sin(a))*50*k];const b=-Math.abs(Math.sin(ph))*14*k;return{hip:[0,-92+b],lean:12*k,lf:f(ph),rf:f(ph+Math.PI),lh:[-Math.cos(ph)*48+6,-150+b-Math.cos(ph)*18],rh:[Math.cos(ph)*48+12,-150+b+Math.cos(ph)*18],el:1,er:1};}
const tick=(x,y,s,c=GRN,w=13)=>path([[x-22*s,y],[x-6*s,y+18*s],[x+28*s,y-24*s]],{c,w});
const cross=(x,y,s,c=COR,w=13)=>{line(x-20*s,y-20*s,x+20*s,y+20*s,{c,w});line(x+20*s,y-20*s,x-20*s,y+20*s,{c,w});};
function star(x,y,r,f=YEL,rot=0){path([...Array(10)].map((_,i)=>{const a=rot-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;return[x+Math.cos(a)*q,y+Math.sin(a)*q]}),{cl:1,f});}
function confetti(t0,x,y,n=46,pw=1){sfx('party',t0);const t=T-t0;if(t<0||t>3)return;for(let i=0;i<n;i++){const R=k=>{const q=Math.sin(i*127.1+k*311.7+t0)*43758.5;return q-Math.floor(q)},a=-Math.PI/2+(R(1)-.5)*2.6,v=(450+R(2)*1250)*pw,px=x+Math.cos(a)*v*t*Math.exp(-t*.9),py=y+Math.sin(a)*v*t*Math.exp(-t*.9)+520*t*t*.6;at(px,py,{r:t*6+i,s:1},()=>alpha(clamp((2.6-t)/.6),()=>path([[-13,-7],[13,-7],[13,7],[-13,7]],{cl:1,c:null,f:[PUR,COR,YEL,GRN,BLU][i%5]})));}}
function burst(t0,x,y,r,c=YEL){const p=clamp((T-t0)/.4);if(p<=0||p>=1)return;for(let i=0;i<9;i++){const a=i/9*6.283+.2;line(x+Math.cos(a)*(r+50*p),y+Math.sin(a)*(r+50*p),x+Math.cos(a)*(r+95*outC(p)),y+Math.sin(a)*(r+95*outC(p)),{c,w:10*(1-p)+1});}}
function logo(x,y,s){at(x,y,{s},()=>{rr(-150,-100,300,200,44,{f:PUR});rr(-112,-66,224,132,24,{f:PAPER,w:5});line(-80,-32,70,-32,{c:'#c9bff5',w:12});line(-80,2,40,2,{c:'#c9bff5',w:12});line(-80,34,10,34,{c:'#c9bff5',w:12});circ(112,60,52,{f:YEL});tick(110,62,1,INK,12);});}
function hand(x,y){ctx.save();ctx.translate(x,y);AMP=.6;const k=M;M=[1,0,0,1,0,0];M=mul(M,[Math.cos(.55),Math.sin(.55),-Math.sin(.55),Math.cos(.55),0,0]);M=[1,0,0,1,0,0];
 // sleeve, palm, marker, fingers
 path([[150,190],[250,150],[1350,1330],[1130,1500]],{cl:1,f:PUR,w:9});path([[128,196],[238,132],[272,170],[160,240]],{cl:1,f:'#9a8df0',w:9});
 path([[70,95],[110,70],[190,88],[245,140],[165,215],[100,190],[66,140]],{cl:1,sm:1,f:'#ffd3ae',w:9});
 path([[0,0],[14,30],[30,14]],{cl:1,f:INK,w:6});path([[14,30],[30,14],[62,40],[40,62]],{cl:1,f:'#fff',w:8});path([[40,62],[62,40],[196,-60+230],[170,196]],{cl:1,f:COR,w:8});
 for(let i=0;i<3;i++)path([[74+i*24,56+i*17],[104+i*24,62+i*17],[112+i*22,92+i*17],[84+i*22,112+i*17],[66+i*22,96+i*17]],{cl:1,sm:1,f:'#ffd3ae',w:8});
 M=k;ctx.restore();}
