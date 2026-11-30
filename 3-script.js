(()=>{const S=[...document.querySelectorAll('.sc')],N=S.length;
const yearEl=document.getElementById('year'),fill=document.getElementById('fill'),chl=document.getElementById('chl'),track=document.getElementById('track');
const yrs=S.map(s=>+s.dataset.year);
S.forEach((s,i)=>{const b=document.createElement('b');b.style.left=(i/(N-1)*100)+'%';track.appendChild(b);s.querySelectorAll('.a').forEach(a=>a.style.setProperty('--d',(0.55+ +a.dataset.at*0.5)+'s'))});
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2,cl=x=>Math.max(0,Math.min(1,x));
let cur=0,P=0,from=0,to=0,t0=0,busy=false,DUR=1300;
function setClasses(){S.forEach((s,i)=>{s.classList.toggle('in',i===cur&&!busy||(i===to&&busy&&performance.now()-t0>DUR*.35));s.classList.toggle('out',busy&&i===from)})}
function go(n){if(busy||n<0||n>=N||n===cur)return;from=cur;to=n;t0=performance.now();busy=true;S[from].classList.remove('in');S[from].classList.add('out');chl.textContent=S[to].dataset.ch;}
function frame(now){
 if(busy){const k=cl((now-t0)/DUR);P=from+(to-from)*ease(k);setClasses();if(k>=1){busy=false;cur=to;P=cur;S.forEach((s,i)=>{s.classList.remove('out');s.classList.toggle('in',i===cur)})}}
 S.forEach((s,i)=>{const d=(P-i)*(to>=from||!busy?1:1);let sc,op;
  if(d<=-1||d>=1){s.style.visibility='hidden';s.style.opacity=0;return}
  s.style.visibility='visible';
  if(d<0){const e=ease(1+d);sc=.5+.5*e;op=e}else{const e=ease(d);sc=1+1.7*e;op=1-e}
  s.style.opacity=op;s.style.transform=`scale(${sc})`;
  const im=s.querySelector('.fg img');if(im)im.style.transform=`scale(${1.07+0.035*Math.sin(now/4500)}) translate(${Math.sin(now/6000)*1.5}%,0)`;});
 const ci=Math.max(0,Math.min(N-1,Math.floor(P))),f=P-ci,y0=yrs[ci],y1=yrs[Math.min(N-1,ci+1)];
 yearEl.textContent=Math.round(y0+(y1-y0)*ease(cl(f)));
 fill.style.width=(P/(N-1)*100)+'%';if(!busy)chl.textContent=S[cur].dataset.ch;
 requestAnimationFrame(frame)}
S[0].classList.add('in');

requestAnimationFrame(frame);
document.getElementById('next').onclick=()=>go(cur+1);document.getElementById('prev').onclick=()=>go(cur-1);
track.addEventListener('click',e=>{const r=track.getBoundingClientRect();go(Math.round(cl((e.clientX-r.left)/r.width)*(N-1)))});
addEventListener('keydown',e=>{if(['ArrowRight','ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault();go(cur+1)}if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key))go(cur-1)});
let wl=0;addEventListener('wheel',e=>{e.preventDefault();if(Date.now()<wl||Math.abs(e.deltaY)+Math.abs(e.deltaX)<8)return;wl=Date.now()+900;go(cur+((e.deltaY||e.deltaX)>0?1:-1))},{passive:false});
let ts=null;addEventListener('touchstart',e=>{ts=e.touches[0]},{passive:true});
addEventListener('touchend',e=>{if(!ts)return;const t=e.changedTouches[0],dx=t.clientX-ts.clientX,dy=t.clientY-ts.clientY;ts=null;if(Math.max(Math.abs(dx),Math.abs(dy))>45)go(cur+((Math.abs(dx)>Math.abs(dy)?-dx:-dy)>0?1:-1))},{passive:true});
})();
