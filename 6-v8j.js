(()=>{
const cv=document.getElementById('world'),ctx=cv.getContext('2d'),fill=document.getElementById('fill');
const S=[...document.querySelectorAll('.sc')],N=S.length,yrs=S.map(s=>+s.dataset.year),chs=S.map(s=>s.dataset.ch);

// ===== TIMELINE DATES (edit here) =====
const TECH_START=2024+8/12; // sept. 2024 (LinkedIn). The CV said fév. 2024: change here and in index.html if needed
const TL=[{t:2014,l:''},{t:2014,l:'2014-2019'},{t:2019+9/12,l:'oct. 2019'},{t:2022+8/12,l:'sept. 2022'},{t:TECH_START,l:'sept. 2024'},{t:2026+11/12,l:''},{t:2026+11/12,l:"aujourd'hui"}];
const MINOR=[{t:2020+1/12,l:'févr. 2020'},{t:2020+5/12,l:'juin 2020'},{t:2022+5/12,l:'juin 2022'}];
const T0=2014,T1=2026+11/12,GAP=.05;
const UN=[];{let prev=-1;TL.forEach((d,i)=>{let u=(d.t-T0)/(T1-T0);u=i?Math.max(u,prev+GAP):u;UN.push(u);prev=u});const m=UN[UN.length-1];for(let i=0;i<UN.length;i++)UN[i]/=m}
const uOf=P=>{P=Math.max(0,Math.min(UN.length-1,P));const i=Math.min(UN.length-2,Math.floor(P));return UN[i]+(UN[i+1]-UN[i])*(P-i)};
const uOfT=t=>{for(let i=0;i<TL.length-1;i++){if(t>=TL[i].t&&t<=TL[i+1].t&&TL[i+1].t>TL[i].t)return UN[i]+(UN[i+1]-UN[i])*(t-TL[i].t)/(TL[i+1].t-TL[i].t)}return 0};
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W=0,H=0,dpr=1;
function size(){dpr=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*dpr|0;cv.height=H*dpr|0}
size();addEventListener('resize',size);
const wig=t=>.07*Math.sin(t*5.1)+.04*Math.sin(t*11.3+1)+.03*Math.sin(t*2.3);
const GY=-1.1,pt=t=>[cw()*1.5*t,(cw()>1?.5:.33)*t+wig(t)*2.5,0,Math.PI/2];
const cl=x=>Math.max(0,Math.min(1,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)};
const nrm=v=>{const m=Math.hypot(...v)||1;return v.map(x=>x/m)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const REF=2.8;
let cam;
const film=document.getElementById('film');
const cw=()=>W>H?1.6:1.0;
function mkcam(P,now,ov){
 const T=pt(P),fl=Math.min(W,H)*1.25,d0=fl*cw()/W,D=d0+4.2*ov;
 const Tc=[T[0],T[1]+.25*ov,0],C=[Tc[0],Tc[1]+.7*ov,D];
 const f=nrm([Tc[0]-C[0],Tc[1]-C[1],Tc[2]-C[2]]),r=nrm(cr(f,[0,1,0])),u=cr(r,f);
 cam={C,f,r,u,fl}}
function proj(v){const d=[v[0]-cam.C[0],v[1]-cam.C[1],v[2]-cam.C[2]],z=dt(d,cam.f);if(z<.2)return null;
 return{x:W/2+cam.fl*dt(d,cam.r)/z,y:H*.5-cam.fl*dt(d,cam.u)/z,z}}
function draw(P,ov,now){
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
 // floor grid (market-chart grid)
 ctx.lineWidth=1;ctx.strokeStyle='rgba(216,178,106,.08)';
 const gx0=-3,gx1=cw()*1.5*(N-1)+3;
 for(let x=Math.ceil(gx0);x<=gx1;x+=1){ctx.beginPath();let f=true;for(let z=-4;z<=3;z+=.5){const p=proj([x,GY,z]);if(!p){f=true;continue}f?ctx.moveTo(p.x,p.y):ctx.lineTo(p.x,p.y);f=false}ctx.stroke()}
 for(let z=-4;z<=3;z+=1){ctx.beginPath();let f=true;for(let x=gx0;x<=gx1;x+=.5){const p=proj([x,GY,z]);if(!p){f=true;continue}f?ctx.moveTo(p.x,p.y):ctx.lineTo(p.x,p.y);f=false}ctx.stroke()}
 // main line + area curtain
 const M=240,hp=Math.max(0,Math.min(N-1,P));
 let pr=null,pf=null;
 for(let i=0;i<=M;i++){const t=(N-1)*i/M,v=pt(t),p=proj(v),q=proj([v[0],GY,v[2]]);
  if(p&&pr&&t&&t<=hp){const al=cl(1.4-(p.z-2)*.1);ctx.beginPath();ctx.moveTo(pr.x,pr.y);ctx.lineTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.lineTo(pf.x,pf.y);ctx.closePath();ctx.fillStyle=`rgba(216,178,106,${.03*al})`;ctx.fill()}
  pr=p;pf=q}
 pr=null;
 for(let i=0;i<=M;i++){const t=(N-1)*i/M,p=proj(pt(t));if(p&&pr&&t){const past=t<=hp;ctx.beginPath();ctx.moveTo(pr.x,pr.y);ctx.lineTo(p.x,p.y);
   const al=cl(1.5-(p.z-2)*.1);ctx.strokeStyle=past?`rgba(244,208,130,${al})`:`rgba(255,255,255,${al*.5})`;ctx.lineWidth=(past?5.5:2.6)*Math.min(2.2,REF/p.z+.4);ctx.lineCap='round';
   ctx.shadowColor=past?'rgba(216,178,106,.9)':'transparent';ctx.shadowBlur=past?14:0;ctx.stroke();ctx.shadowBlur=0}pr=p}
 // secondary thin curve
 pr=null;
 for(let i=0;i<=M;i++){const t=(N-1)*i/M;if(t>hp)break;const v=pt(t),p=proj([v[0],v[1]-.2+.08*Math.sin(t*7+2),v[2]]);if(p&&pr&&t){ctx.beginPath();ctx.moveTo(pr.x,pr.y);ctx.lineTo(p.x,p.y);ctx.strokeStyle='rgba(235,230,215,.55)';ctx.lineWidth=1.4;ctx.stroke()}pr=p}
 // glow head
 const hv=pt(hp),hpj=proj(hv);
 // nodes + labels
 ctx.textAlign='center';
 const fs=Math.max(11,Math.min(W,H)*.032);
 for(let i=0;i<N;i++){const p=proj(pt(i));if(!p)continue;const d=Math.abs(P-i),near=sm(1-d*2.2),hh=cam.fl*(cw()*H/W/2)/p.z;
  const al=cl(1.2-(p.z-2)*.2)*(1-near);if(al<=0)continue;
  ctx.fillStyle=i<=P+.001?`rgba(216,178,106,${al})`:`rgba(255,255,255,${al*.6})`;ctx.beginPath();ctx.arc(p.x,p.y,4*Math.min(2,REF/p.z),0,6.283);ctx.fill();
  const showY=!!TL[i].l,ly=p.y+hh+fs*1.3;
  if(showY){ctx.font=`700 ${fs*1.25}px system-ui,sans-serif`;ctx.fillStyle=`rgba(216,178,106,${al})`;ctx.fillText(TL[i].l,p.x,p.y-hh-fs*.7)}
  ctx.font=`500 ${fs*.8}px system-ui,sans-serif`;ctx.fillStyle=`rgba(242,244,255,${al*.9})`;ctx.fillText(chs[i],p.x,ly)}
 if(hpj){const al=cl(.3+.7*ov),r=7*Math.min(2.2,REF/hpj.z+.3);ctx.shadowColor='#f4d082';ctx.shadowBlur=22;ctx.beginPath();ctx.arc(hpj.x,hpj.y,r,0,6.283);ctx.fillStyle=`rgba(255,244,214,${al})`;ctx.fill();ctx.shadowBlur=0;ctx.beginPath();ctx.arc(hpj.x,hpj.y,r*2.2,0,6.283);ctx.strokeStyle=`rgba(216,178,106,${al*.7})`;ctx.lineWidth=1.5;ctx.stroke()}
}

// persistent chart strip (visible on full-screen slides too)
const st=document.createElement('canvas');st.id='strip';st.setAttribute('aria-hidden','true');document.body.appendChild(st);const sx=st.getContext('2d');
let SW=0,SH=0,LZ=0,TOP=40,BOT=70;
function ssize(){const d=Math.min(devicePixelRatio||1,1.5);SW=innerWidth<760?116:164;LZ=innerWidth<760?44:74;SH=innerHeight-TOP-BOT;st.style.width=SW+'px';st.style.height=SH+'px';st.style.top=TOP+'px';st.width=SW*d|0;st.height=SH*d|0;sx.setTransform(d,0,0,d,0,0)}ssize();addEventListener('resize',ssize);
const val=u=>u*.6+wig(u*(N-1))*2.6+.04;
function strip(P,now){
 sx.clearRect(0,0,SW,SH);const xr=SW-8,yt=14,yb=SH-14,Y=u=>yt+(yb-yt)*u,Xv=u=>xr-Math.min(1,val(u))*(LZ-8);
 sx.lineWidth=1;sx.strokeStyle='rgba(216,178,106,.14)';
 for(let i=0;i<N;i++){const y=Y(UN[i]);sx.beginPath();sx.moveTo(SW-LZ-4,y);sx.lineTo(xr,y);sx.stroke()}
 for(let k=0;k<4;k++){const x=xr-(LZ-8)*k/3;sx.beginPath();sx.moveTo(x,yt);sx.lineTo(x,yb);sx.stroke()}
 const u=uOf(P),n=200,hx=Xv(u),hy=Y(u);
 sx.beginPath();for(let i=0;i<=n;i++){const q=i/n;i?sx.lineTo(Xv(q),Y(q)):sx.moveTo(Xv(q),Y(q))}sx.strokeStyle='rgba(255,255,255,.3)';sx.lineWidth=1.6;sx.stroke();
 sx.beginPath();sx.moveTo(xr,yt);for(let i=0;i<=n;i++){const q=i/n;if(q>u)break;sx.lineTo(Xv(q),Y(q))}sx.lineTo(hx,hy);sx.lineTo(xr,hy);sx.closePath();
 const g=sx.createLinearGradient(SW-LZ,0,xr,0);g.addColorStop(0,'rgba(216,178,106,.42)');g.addColorStop(1,'rgba(216,178,106,0)');sx.fillStyle=g;sx.fill();
 sx.beginPath();for(let i=0;i<=n;i++){const q=i/n;if(q>u)break;i?sx.lineTo(Xv(q),Y(q)):sx.moveTo(Xv(q),Y(q))}sx.lineTo(hx,hy);
 sx.shadowColor='rgba(216,178,106,.95)';sx.shadowBlur=10;sx.strokeStyle='#f4d082';sx.lineWidth=2.8;sx.lineJoin='round';sx.stroke();sx.shadowBlur=0;
 const fsz=SW<160&&innerWidth<760?9:11;sx.font='700 '+fsz+'px system-ui,sans-serif';sx.textAlign='right';sx.textBaseline='middle';
 for(let i=0;i<N;i++){const y=Y(UN[i]),x=Xv(UN[i]),on=UN[i]<=u+.001;sx.beginPath();sx.arc(x,y,2.8,0,6.283);sx.fillStyle=on?'#f4d082':'rgba(255,255,255,.5)';sx.fill();
  if(TL[i].l){sx.fillStyle=on?'rgba(244,208,130,.95)':'rgba(255,255,255,.6)';sx.lineWidth=3;sx.strokeStyle='rgba(0,0,0,.65)';sx.strokeText(TL[i].l,SW-LZ-8,y);sx.fillText(TL[i].l,SW-LZ-8,y)}}
 if(innerWidth>=760)MINOR.forEach(m=>{const mu=uOfT(m.t),y=Y(mu),x=Xv(mu),on=mu<=u;sx.beginPath();sx.arc(x,y,1.8,0,6.283);sx.fillStyle=on?'#f4d082':'rgba(255,255,255,.4)';sx.fill();});
 const k=.5+.5*Math.sin(now/400);sx.beginPath();sx.arc(hx,hy,5+3*k,0,6.283);sx.fillStyle='rgba(244,208,130,.3)';sx.fill();
 sx.shadowColor='#fff';sx.shadowBlur=12;sx.beginPath();sx.arc(hx,hy,3.6,0,6.283);sx.fillStyle='#fff8e6';sx.fill();sx.shadowBlur=0}
// v8j motion state: velocity, anticipation lead, per-layer parallax
let lastW=0,lastT=0,vPs=0,lead=0;
function loop(now){
 const raw=(parseFloat(fill.style.width)||0)/100*(N-1),P=Math.max(0,Math.min(N-1,raw));
 const dtf=lastT?Math.min(.06,Math.max(.001,(now-lastT)/1000)):.016;lastT=now;
 const vP=(raw-lastW)/100*(N-1)/dtf;lastW=raw;
 vPs+=(vP-vPs)*Math.min(1,dtf*7);          // smoothed glide velocity (slides/s)
 lead+=((vPs*.15)-lead)*Math.min(1,dtf*3.5); // camera anticipation: looks where it goes
 const ov=sm(cl(Math.abs(vPs)/1.05));       // speed-based pull-back, 0 at rest, buttery
 mkcam(P+lead*.55,now,ov);                  // world layer: less lead
 draw(P,ov,now);
 mkcam(P+lead,now,ov);                      // card layer: more lead -> depth parallax
 strip(P,now);
 film.style.perspective=cam.fl+'px';
 const U=100,pp=cam.fl,sc=cw()*U/W,Cc=cam.C,cr_=cam.r,cu_=cam.u,cf_=cam.f;

 S.forEach((s,i)=>{const ad=Math.abs(P-i);
  if(ad>=2.3){s.style.visibility='hidden';s.style.opacity=0;return}
  const v=pt(i),a=v[3],c=Math.cos(a),sn=Math.sin(a),R=[sn,0,-c],Dn=[0,-1,0],n=[c,0,sn],rel=[v[0]-Cc[0],v[1]-Cc[1],v[2]-Cc[2]],dep=dt(rel,cf_);
  if(dep<.25){s.style.visibility='hidden';return}
  const col=w=>[dt(w,cr_)*sc,-dt(w,cu_)*sc,-dt(w,cf_)*sc];
  const c0=col(R),c1=col(Dn),c2=col(n);
  const m=[c0[0],c0[1],c0[2],0,c1[0],c1[1],c1[2],0,c2[0],c2[1],c2[2],0,dt(rel,cr_)*U,-dt(rel,cu_)*U,pp-dep*U,1];
  s.classList.toggle('card',!s.classList.contains('in'));
  s.style.visibility='visible';s.style.opacity=ad<1.6?1:cl((2.3-ad)/.7);
  s.style.zIndex=1+Math.round(cl(10-dep)*10);
  s.style.transform='matrix3d('+m.map(x=>x.toFixed(5)).join(',')+')';
  const k=cam.fl*cw()/dep/W;
  s.style.borderRadius=(ov*12/Math.max(k,.05)).toFixed(1)+'px';
  s.style.boxShadow=ov>.02?`0 0 0 ${(2.5*ov/Math.max(k,.05)).toFixed(1)}px rgba(216,178,106,.65)`:'none';
  // soft cascade: content reveals piece by piece as the camera arrives,
  // and fades away just as gradually when it leaves (no class-switch pop)
  const pr2=sm(cl((1.3-ad)/1.0));
  s.querySelectorAll('.a').forEach(el=>{const at=+el.dataset.at||1,kk=sm(cl((pr2*4.4-at)/.9));
   el.style.opacity=kk;el.style.transform=`translateY(${((1-kk)*20).toFixed(1)}px)`});
  // text layer counter-parallax while gliding
  const tx2=s.querySelector('.tx');if(tx2)tx2.style.translate=`${(-vPs*30*cl(1.4-ad)).toFixed(1)}px ${(ov*-8).toFixed(1)}px`;
 });
 requestAnimationFrame(loop)}
requestAnimationFrame(loop);
// autoplay until the visitor interacts
let user=false;['keydown','pointerdown','wheel','touchstart'].forEach(e=>addEventListener(e,()=>{user=true},{passive:true,capture:true}));
if(!reduce)setTimeout(function tick(){if(user)return;const n=document.getElementById('next');if(parseFloat(fill.style.width)<99.9){n.click();setTimeout(tick,12500)}},6000);
})();
