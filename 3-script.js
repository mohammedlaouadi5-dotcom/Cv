(()=>{const S=[...document.querySelectorAll('.sc')],N=S.length;
const yearEl=document.getElementById('year'),fill=document.getElementById('fill'),chl=document.getElementById('chl'),track=document.getElementById('track');
const yrs=S.map(s=>+s.dataset.year);
S.forEach((s,i)=>{const b=document.createElement('b');b.style.left=(i/(N-1)*100)+'%';track.appendChild(b)});
const cl=x=>Math.max(0,Math.min(1,x));
// v8j: soft spring (mass-spring-damper) instead of a timed ease — velocity is
// continuous from rest to rest, with a supple settle and no hard cut.
const OM=2.7,ZE=.94;
let P=0,vP=0,target=0,last=performance.now();
function go(n){n=Math.max(0,Math.min(N-1,n));if(n===target)return;target=n;chl.textContent=S[target].dataset.ch;}
function frame(now){const dt=Math.min(.05,Math.max(.001,(now-last)/1000));last=now;
 const a=OM*OM*(target-P)-2*ZE*OM*vP;vP+=a*dt;P+=vP*dt;
 if(Math.abs(target-P)<2e-4&&Math.abs(vP)<2e-4){P=target;vP=0}
 const Pc=cl(P/(N-1))*(N-1);
 S.forEach((s,i)=>{s.classList.toggle('in',Math.abs(Pc-i)<.5)});
 const ci=Math.max(0,Math.min(N-1,Math.floor(Pc))),f=Pc-ci,y0=yrs[ci],y1=yrs[Math.min(N-1,ci+1)];
 yearEl.textContent=Math.round(y0+(y1-y0)*f);
 fill.style.width=(Pc/(N-1)*100)+'%';
 requestAnimationFrame(frame)}
S[0].classList.add('in');
requestAnimationFrame(frame);
document.getElementById('next').onclick=()=>go(target+1);document.getElementById('prev').onclick=()=>go(target-1);
track.addEventListener('click',e=>{const r=track.getBoundingClientRect();go(Math.round(cl((e.clientX-r.left)/r.width)*(N-1)))});
addEventListener('keydown',e=>{if(['ArrowRight','ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault();go(target+1)}if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key))go(target-1)});
let wl=0;addEventListener('wheel',e=>{e.preventDefault();if(Date.now()<wl||Math.abs(e.deltaY)+Math.abs(e.deltaX)<8)return;wl=Date.now()+700;go(target+((e.deltaY||e.deltaX)>0?1:-1))},{passive:false});
let ts=null;addEventListener('touchstart',e=>{ts=e.touches[0]},{passive:true});
addEventListener('touchend',e=>{if(!ts)return;const t=e.changedTouches[0],dx=t.clientX-ts.clientX,dy=t.clientY-ts.clientY;ts=null;if(Math.max(Math.abs(dx),Math.abs(dy))>45)go(target+((Math.abs(dx)>Math.abs(dy)?-dx:-dy)>0?1:-1))},{passive:true});
})();
