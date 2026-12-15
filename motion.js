'use strict';
const header=document.querySelector('header'),menu=$('#menuToggle');
function menuOpen(open){
  menu.setAttribute('aria-expanded',open);
  header.classList.toggle('expanded',open);
}
menu.onclick=()=>menuOpen(!header.classList.contains('expanded'));
document.addEventListener('click',e=>{if(!e.target.closest('#menuToggle'))menuOpen(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('expanded')){menuOpen(false);menu.focus()}});
const topLinks=[...document.querySelectorAll('header a[href^="#"]')];
const sections=[...document.querySelectorAll('main>section[id]')];
let pendingScroll=false;
function onScroll(){
  pendingScroll=false;
  const max=document.documentElement.scrollHeight-innerHeight;
  const progress=max>0?Math.max(0,Math.min(1,scrollY/max)):0;
  $('.progress').style.transform='scaleX('+progress+')';
  header.classList.toggle('floating',scrollY>30);
  const current=progress>.999?'contacto':sections.filter(el=>el.getBoundingClientRect().top<=Math.min(220,innerHeight*.32)).at(-1)?.id;
  topLinks.forEach(link=>{
    if(current && link.hash==='#'+current)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
function requestScroll(){
 if(!pendingScroll){pendingScroll=true;requestAnimationFrame(onScroll)}
}
window.addEventListener('scroll',requestScroll,{passive:true});
window.addEventListener('resize',requestScroll);
new ResizeObserver(requestScroll).observe(document.body);
onScroll();

const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)continue;
    reveal.unobserve(entry.target);
    if(reduce.matches)continue;
    entry.target.animate([{opacity:0,translate:'0 22px'},{opacity:1,translate:'0 0'}],{
      duration:560,easing:'cubic-bezier(.15,.72,.25,1)',fill:'backwards',delay:Number(entry.target.dataset.delay||0)});
  }
},{rootMargin:'0px 0px -3% 0px'});
for(const el of document.querySelectorAll('.sectionHead,#job,.study,#featured,.filters,.directory,#contacto')){
  if(el.matches('.study'))el.dataset.delay=String([...el.parentNode.children].indexOf(el)*70);
  reveal.observe(el);
}

const hoverCapable=matchMedia('(hover:hover) and (pointer:fine)');
const hero=$('#openHero');
let pointerFrame=0;
function resetTilt(){
  cancelAnimationFrame(pointerFrame);
  hero.style.removeProperty('transform');
  hero.style.setProperty('--shine','0');
}
hero.addEventListener('pointermove',e=>{
  if(reduce.matches||!hoverCapable.matches)return;
  cancelAnimationFrame(pointerFrame);
  pointerFrame=requestAnimationFrame(()=>{
    const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    hero.style.transform='perspective(1100px) rotateY('+((x-.5)*8)+'deg) rotateX('+((.5-y)*6)+'deg) scale(1.012)';
    hero.style.setProperty('--sx',100*x+'%');hero.style.setProperty('--sy',100*y+'%');hero.style.setProperty('--shine','.13');
  });
});
hero.addEventListener('pointerleave',resetTilt);
reduce.addEventListener('change',resetTilt);
for(const button of document.querySelectorAll('.cta,.slides .round,.headerActions .outline')){
  button.addEventListener('pointermove',e=>{
    if(reduce.matches||!hoverCapable.matches)return;
    const rect=button.getBoundingClientRect();
    button.style.translate=((e.clientX-rect.left-rect.width*.5)*.11)+'px '+((e.clientY-rect.top-rect.height*.5)*.13)+'px';
  });
  button.addEventListener('pointerleave',()=>button.style.removeProperty('translate'));
}
if ('serviceWorker' in navigator && ['https:','http:'].includes(location.protocol)){
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});
  });
}
