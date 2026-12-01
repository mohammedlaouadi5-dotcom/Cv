(()=>{
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mobile=matchMedia('(max-width:760px)').matches;
const S=[...document.querySelectorAll('.sc')];
const CFG=[
 {k:'dust',g:[]},
 {k:'dust',g:[[82,12,42,'#ffcf7a',6],[50,70,30,'#ffb25a',8]]},
 {k:'data',g:[[10,35,30,'#3fb6ff',5],[88,15,30,'#3fb6ff',7],[60,60,26,'#37d0ff',6]]},
 {k:'data',g:[[30,22,36,'#4aa8ff',5],[72,28,42,'#37d0ff',6.5],[15,62,26,'#4aa8ff',8]]},
 {k:'data',g:[[88,25,36,'#4aa8ff',5.5],[55,20,30,'#37d0ff',7],[10,40,30,'#4aa8ff',6]]},
 {k:'data',g:[[25,30,36,'#4aa8ff',5],[80,30,36,'#37d0ff',6.5]]},
 {k:'data',g:[[80,30,36,'#4aa8ff',6],[20,50,30,'#37d0ff',7]]},
 {k:'dust',g:[[72,30,46,'#ffb25a',7],[20,45,30,'#ffcf8a',9]]}
];
const layers=S.map((s,i)=>{
 const fg=s.querySelector('.fg');if(!fg)return null;
 const fx=document.createElement('div');fx.className='fx';
 const c=CFG[i]||CFG[0];
 c.g.forEach((g,j)=>{const d=document.createElement('div');d.className='gl';d.style.cssText=`left:${g[0]}%;top:${g[1]}%;width:${g[2]}%;aspect-ratio:1;background:radial-gradient(circle,${g[3]}cc 0,${g[3]}44 35%,#0000 70%);--p:${g[4]}s;--dl:${j*1.3}s`;fx.appendChild(d)});
 const sw=document.createElement('div');sw.className='sw';sw.style.setProperty('--sd',(1+i*1.1)+'s');fx.appendChild(sw);
 const cv=document.createElement('canvas');fx.appendChild(cv);
 fg.appendChild(fx);
 const n=mobile?16:34;
 const P=[...Array(n)].map(()=>mk(c.k,true));
 return {s,fg,fx,cv,ctx:cv.getContext('2d'),k:c.k,P,w:0,h:0,i};
});
function mk(k,init){const p={x:Math.random(),y:init?Math.random():1.05,v:.02+Math.random()*.05,r:.6+Math.random()*1.8,a:.25+Math.random()*.6,ph:Math.random()*6.28,dx:(Math.random()-.5)*.012,len:.02+Math.random()*.07,pk:Math.random()<.18};return p}
function size(L){const r=L.fx.getBoundingClientRect();const d=Math.min(devicePixelRatio||1,1.5);L.w=Math.max(2,r.width*d|0);L.h=Math.max(2,r.height*d|0);L.cv.width=L.w;L.cv.height=L.h}
layers.forEach(L=>L&&size(L));addEventListener('resize',()=>layers.forEach(L=>L&&size(L)));
function draw(L,t,dt){const {ctx,w,h,k}=L;ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';
 for(const p of L.P){p.y-=p.v*dt;p.x+=p.dx*dt+Math.sin(t/1800+p.ph)*.0004;
  if(p.y<-.1){Object.assign(p,mk(k,false))}
  const X=p.x*w,Y=p.y*h,tw=.55+.45*Math.sin(t/700+p.ph),r=p.r*(w/900+.6);
  if(k==='dust'){const g=ctx.createRadialGradient(X,Y,0,X,Y,r*5);g.addColorStop(0,`rgba(255,226,160,${p.a*tw})`);g.addColorStop(1,'rgba(255,200,110,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,r*5,0,6.283);ctx.fill()}
  else{const col=p.pk?'255,200,110':'90,200,255';ctx.strokeStyle=`rgba(${col},${p.a*tw*.7})`;ctx.lineWidth=Math.max(1,r*.7);ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X,Y+p.len*h);ctx.stroke();ctx.fillStyle=`rgba(${col},${Math.min(1,p.a*tw*1.3)})`;ctx.beginPath();ctx.arc(X,Y,r*1.1,0,6.283);ctx.fill()}}
 if(k==='data'){const ph=(t/4200+L.i*.37)%1;if(ph<.35){const y=(.2+((L.i*.23)%.6))*h,x0=((ph/.35)*1.3-.15)*w;const g=ctx.createLinearGradient(x0-w*.2,0,x0,0);g.addColorStop(0,'rgba(90,200,255,0)');g.addColorStop(1,'rgba(150,225,255,.55)');ctx.fillStyle=g;ctx.fillRect(x0-w*.2,y,w*.2,Math.max(1.5,h*.002))}}
 ctx.globalCompositeOperation='source-over'}
let mx=0,my=0,tx=0,ty=0,last=performance.now(),touched=0;
addEventListener('pointermove',e=>{tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2;touched=performance.now()},{passive:true});
addEventListener('deviceorientation',e=>{if(e.gamma==null)return;tx=Math.max(-1,Math.min(1,e.gamma/25));ty=Math.max(-1,Math.min(1,(e.beta-45)/25));touched=performance.now()},{passive:true});
function loop(now){
 const dt=Math.min(.05,(now-last)/1000);last=now;
 if(!reduce){
 if(now-touched>2500){tx=Math.sin(now/5200)*.55;ty=Math.cos(now/6700)*.4}
 mx+=(tx-mx)*Math.min(1,dt*3.5);my+=(ty-my)*Math.min(1,dt*3.5);
 layers.forEach(L=>{if(!L)return;const op=+getComputedStyle(L.s).opacity;if(op<.02||L.s.style.visibility==='hidden')return;
  const i=L.i,im=L.fg.querySelector('img');
  const sc=(L.fg.classList.contains('port')?1.04:1.1)+.025*Math.sin(now/7000+i*1.7),dx=Math.sin(now/11000+i)*1.6+mx*-1.4,dy=Math.cos(now/13000+i*.8)*1.1+my*-1;
  im.style.transform=`scale(${sc+.012}) translate(${dx}%,${dy}%) rotate(${(+im.dataset.rot||0)}deg)`;
  
  const tx2=L.s.querySelector('.tx');if(tx2)tx2.style.translate=`${mx*-.3}vw ${my*-.2}vh`;
  })}
 requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
