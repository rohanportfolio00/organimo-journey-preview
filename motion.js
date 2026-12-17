(()=>{const root=document.documentElement,journey=document.querySelector('.journey'),chapters=[...document.querySelectorAll('.chapter')],depth=document.querySelector('#depth'),counter=document.querySelector('#chapter-index'),reduce=matchMedia('(prefers-reduced-motion: reduce)'),phone=matchMedia('(max-width: 700px)');let dirty=true,lastOpen=null;
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},r=(p,a,b)=>ease((p-a)/(b-a)),win=(p,a,b,c,d)=>r(p,a,b)*(1-r(p,c,d)),lerp=(a,b,t)=>a+(b-a)*t;
const xs=[54,51,54,50,33,51,54,68,70,50,50,50,50,50,50,50,50,70],ys=[.27,.25,.24,.22,.21,.25,.26,.21,.19,.23,.22,.23,.22,.22,.23,.24,.25,.27],depths=[-1,-1,-1,-1,-1,-1,0,18,54,68,82,99,116,135,149,160,174,174];
for(const [i,el] of [...document.querySelectorAll('.descent-steps')].entries()){for(let n=0;n<12;n++){const x=document.createElement('i');x.style.setProperty('--sx',Math.sin(n*.38+i*.9));x.style.setProperty('--sy',n/12*2-.6);x.style.setProperty('--ss',n/12);x.style.setProperty('--at',n/12*.84);el.append(x)}}
function update(){if(!dirty)return;dirty=false;const y=-journey.getBoundingClientRect().top,offsets=chapters.map(e=>e.offsetTop),n=offsets.length-1;let i=0;while(i<n&&y>=offsets[i+1]-1)i++;const f=i<n?clamp((y-offsets[i])/Math.max(1,offsets[i+1]-offsets[i])):0;const p=reduce.matches?Math.round(i+f):i+f;
const j=Math.min(Math.floor(p),n-1),mix=ease(p-j),stage={p,sky:win(p,1.15,2.73,5.61,6.58),cloud:win(p,1.12,2,2.12,2.75),air:win(p,5.14,5.87,6.14,6.87),
surface:win(p,4.45,5.18,6.27,6.98),water:r(p,5.98,6.83),rays:win(p,6.08,6.85,12.2,17.7),deep:r(p,8.55,16.2),
jar:1-r(p,1.27,2.16),capsule:win(p,7.39,8,8.54,9.16),capsuleOpen:r(p,7.89,8.36),shoal:win(p,2.36,3.05,3.44,4.64),rock:r(p,6.65,7.5),
fog:Math.max(.68*(1-r(p,.42,1.08)),win(p,1.07,1.99,2.04,2.65)),ruins:win(p,2.08,2.8,4.61,5.94),
stepsA:win(p,.16,.90,1.62,2.51),formationA:r(p,.14,1.05),stepsB:win(p,3.08,3.97,5.39,6.6),formationB:r(p,3.01,4.53),pearl:win(p,3.35,4.02,4.36,5.02),garden:win(p,4.31,5,5.36,6.27),closing:r(p,15.89,17),reefSteer:Math.sin((p-7)*.7),
x:phone.matches?51:lerp(xs[j],xs[j+1],mix),y:phone.matches?.16:lerp(ys[j],ys[j+1],mix)};
window.tideState=stage;window.tideProgress=clamp(y/Math.max(1,journey.offsetHeight-innerHeight));root.style.setProperty('--p',window.tideProgress);root.style.setProperty('--scene',p);
for(const [k,v] of Object.entries(stage)){const names={ruins:'sky-ruins',stepsA:'steps-a',stepsB:'steps-b',formationA:'formation-a',formationB:'formation-b',capsuleOpen:'capsule-open',reefSteer:'reef-steer'};if(!['x','y','p'].includes(k))root.style.setProperty('--'+(names[k]||k),v)}
root.style.setProperty('--feature-x',stage.x+'%');root.style.setProperty('--feature-y',stage.y*100+'%');
depth.value=p<5.94?'SKY':String(Math.max(0,Math.round(lerp(depths[j],depths[j+1],p-j))))+' m';counter.textContent=String(Math.round(p)+1).padStart(2,'0')+' / '+String(n+1);
const open=stage.capsuleOpen>.92;if(open!==lastOpen){document.querySelector('[data-capsule-copy]').textContent=open?'The two halves part to reveal the ingredients.':'Keep scrolling to open the capsule.';lastOpen=open;}
}
function request(){dirty=true;requestAnimationFrame(update)}addEventListener('scroll',request,{passive:true});addEventListener('resize',request);reduce.addEventListener('change',request);update();
})();
