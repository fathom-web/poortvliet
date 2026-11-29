// Progressive enhancement: content remains readable without JS.
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let observer:IntersectionObserver|undefined;
function setup(){
 observer?.disconnect();
 if(!reduced.matches&&'IntersectionObserver' in window&&typeof Element.prototype.animate==='function'){
  observer=new IntersectionObserver(entries=>{
   let order=0;
   for(const entry of entries){if(!entry.isIntersecting)continue;
    entry.target.animate([{opacity:.55,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{duration:560,delay:Math.min(order++*65,195),easing:'cubic-bezier(.2,.7,.2,1)'});
    observer?.unobserve(entry.target);
   }
  },{threshold:.12});
  document.querySelectorAll('.reveal,.detail-grid .info-block,.process-grid article').forEach(el=>observer?.observe(el));
 }
}
setup();
reduced.addEventListener('change',()=>{document.getAnimations().forEach(a=>a.cancel());setup();update();});
const progress=document.querySelector<HTMLElement>('.progress');
const hero=document.querySelector<HTMLElement>('.hero-picture');
let pending=false;
function update(){const y=window.scrollY, max=document.documentElement.scrollHeight-window.innerHeight;
 if(progress)progress.style.transform='scaleX('+Math.max(0,Math.min(1,max>0?y/max:0))+')';
 if(hero)hero.style.setProperty('--shift',reduced.matches?'0px':Math.min(y*.08,45)+'px');
 pending=false;
}
window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(update)}},{passive:true});
window.addEventListener('resize',update,{passive:true});update();
