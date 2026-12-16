'use strict';
translate();
const $ = selector => document.querySelector(selector);
const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const external = (url, label) => '<a target="_blank" rel="noopener" href="'+url+'">'+label+' '+icon('out')+'</a>';
const count = (index, total) => [index+1,total].map(n=>String(n).padStart(2,'0')).join(' / ');
const portraits = new Set(['arrow-path','rock-block-saga','mahjong-triple-zen','word-quest','fruit-match-fusion','triple-solitaire-fusion','relax-tap-puzzle','word-search','just-move-it']);
function enableSwipe(target, move) {
  let start;
  target.addEventListener('touchstart', event=>{
    start = event.touches.length===1 ? event.touches[0] : null;
  },{passive:true});
  target.addEventListener('touchcancel', ()=>start=null);
  target.addEventListener('touchend', event=>{
    if(!start) return;
    const dx = event.changedTouches[0].clientX-start.clientX;
    const dy = event.changedTouches[0].clientY-start.clientY;
    start = null;
    if(Math.abs(dx)>Math.max(42,Math.abs(dy)*1.6)) {
      if(event.cancelable) event.preventDefault();
      move(dx>0?-1:1);
    }
  },{passive:false});
}

const findProject = id=>projects.find(p=>p.id===id);
const dialog=$('#detail');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let slide=0, heroTimer=0, heroOn=!reduce.matches, labOn=!reduce.matches, heroVisible=false;
let samplesOn=!reduce.matches, samplesVisible=false, samplesTimer, rotateSamples;
const seenClips=new Set();
const clipTag=clip=>'<video muted playsinline loop preload="none" aria-hidden="true" poster="media/clips/'+clip+'.jpg" data-preview="'+clip+'"></video>';
function playbackLabel(button,on,name){
  button.innerHTML=icon(on?'pause':'play')+(name==='vídeos'?t(on?'Pausar vídeos':'Reproducir'):'');
  button.setAttribute('aria-label',t((on?'Pausar ':'Reproducir ')+name));
}
function playClip(v,on){
  if(!v)return;
  if(!on){v.pause();return}
  if(v.dataset.preview&&!v.hasAttribute('src'))v.src='media/clips/'+v.dataset.preview+'.mp4';
  v.muted=true;
  if(v.paused)v.play().catch(()=>{});
}
function syncMotion(){
  const live=!document.hidden&&!dialog.open;
  const advance=live&&heroVisible&&heroOn;
  clearTimeout(heroTimer);
  const clip=$('#openHero video#shot');
  if(advance && clip.ended) return moveHero(1);
  playClip(clip,advance);
  // Keep the poster carousel usable when the browser blocks playback.
  if(advance)heroTimer=setTimeout(()=>{
    if(clip.paused || clip.error || clip.readyState<3)moveHero(1);
  },12000);
  document.querySelectorAll('#mosaic video').forEach(v=>playClip(v,live&&labOn&&seenClips.has(v)));
  playbackLabel($('#heroPause'),heroOn,'portada');
  playbackLabel($('#labPause'),labOn,'vídeos');
  syncSamples();
}
let originCard=null;
function moveHero(step) {
  slide=(slide+step+home.hero.length)%home.hero.length;
  const [id,area,video]=home.hero[slide];
  const p=findProject(id)||getStudy(id), clip=video||p.clip||p.clips[0][0];
  const box=$('#openHero');
  box.href=$('#caseHero').href='#'+id;
  box.setAttribute('aria-label',say('Ver ','View ')+p.name);
  box.dataset.clip=clip;
  const last=$('#shot');
  if(last.dataset.preview!==clip){
    const frame=document.createElement('video');
    frame.muted=true;frame.playsInline=true;frame.preload='none';
    frame.poster='media/clips/'+clip+'.jpg';
    frame.dataset.preview=clip;
    frame.setAttribute('aria-hidden','true');
    last.onended=null;
    last.pause();
    last.removeAttribute('id');
    last.classList.add('leaving');
    box.append(frame);
    frame.id='shot';
    if(reduce.matches)last.remove();
    else {
      frame.animate([{opacity:0,transform:'scale(1.04)'},{opacity:1,transform:'scale(1)'}],{duration:690,easing:'cubic-bezier(.22,.72,.28,1)'});
      setTimeout(()=>last.remove(),720);
    }
  }
  $('#shot').onended=syncMotion;
  $('#caseHero').innerHTML='<b>'+p.name+' '+icon('out')+'</b><span>'+t(area)+'</span>';
  $('.shots').textContent=count(slide,home.hero.length);
  $('.showcase').dataset.item=id;
  if(step && !reduce.matches)$('#caseHero').animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:460});
  syncMotion();
}
enableSwipe($('#openHero'),moveHero);
$('#back').onclick=()=>moveHero(-1);
$('#forward').onclick=()=>moveHero(1);
$('#heroPause').onclick=()=>{heroOn=!heroOn;syncMotion()};
$('#labPause').onclick=()=>{labOn=!labOn;syncMotion()};
document.addEventListener('visibilitychange',syncMotion);
reduce.addEventListener('change',()=>{heroOn=labOn=samplesOn=!reduce.matches;syncMotion()});
const getStudy=id=>studies.find(s=>s.id===id);
function buildLab(){
$('#mosaic').innerHTML=home.lab.map(id=>{
  const s=getStudy(id);
  const visual=s.clip?clipTag(s.clip):'<img loading="lazy" src="media/clips/'+s.image+'" alt="">';
  return '<a class="study" href="#'+s.id+'" style="--aspect:'+s.ratio+'"><div class="frame">'+visual+
    '<span class="expand">'+icon('out')+'</span>'+(s.clip?'':'<span class="artmark">'+t('Captura')+'</span>')+'</div>'+
    '<div class="studyText"><h3>'+s.name+'</h3><span>'+s.tags+'</span></div></a>';
}).join('');
}
buildLab();
const observeHero=new IntersectionObserver(entries=>{
  heroVisible=entries[0].intersectionRatio>=.3;
  syncMotion();
},{threshold:[0,.3]});
observeHero.observe($('#openHero'));
const observeLab=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(entry.intersectionRatio>=.2)seenClips.add(entry.target);
    else seenClips.delete(entry.target);
    playClip(entry.target,labOn&&seenClips.has(entry.target)&&!document.hidden&&!dialog.open);
  }
},{threshold:[0,.2]});
document.querySelectorAll('#mosaic video').forEach(v=>observeLab.observe(v));
moveHero(0);

function studyDetail(s){
  const media=s.clip ? '' :
    '<img src="media/clips/'+s.image+'" alt="'+t('Gelatin en Android')+'">';
  return '<div class="studyDetail">'+media+'</div><div class="details"><div class="kicker">Lab · '+s.tags+
    '</div><h2 id="detailTitle">'+s.name+'</h2><p>'+s.desc+'</p>'+
    (s.link?'<div class="links">'+external(s.link[1],s.link[0])+'</div>':'')+'</div>';
}
let page=0;
function showSet(delta){
  const total=Math.ceil(home.featured.length/3);
  page=(page+delta+total)%total;
  $('#featured').innerHTML=home.featured.slice(3*page,3*page+3).map(id=>card(findProject(id))).join('');
  $('#page').textContent=count(page,total);
  if(delta&&!reduce.matches)document.querySelectorAll('#featured .card').forEach((el,i)=>el.animate(
    [{opacity:0,transform:'translateX('+Math.sign(delta)*28+'px)'},{opacity:1,transform:'none'}],
    {duration:420,delay:i*55,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'}));
}
$('#prevSet').onclick=()=>showSet(-1);
$('#nextSet').onclick=()=>showSet(1);
showSet(0);
function rowCard(p){
  const src=p.illustration||(p.id==='rumble-racers'?p.media[0]:p.cover);
  return '<a class="entry" href="#'+p.id+'"><img loading="lazy" alt="" src="'+src+'">'+
    '<div><h3>'+p.name+'</h3><p>'+p.skill+'</p></div>'+icon('out')+'</a>';
}
function card(p,compact=false) {
  const tall=portraits.has(p.id);
  const pictures=tall?p.media.slice(0,3):[compact && p.id==='tarkin-rewards'?p.cover:p.illustration||(p.id==='rumble-racers'?p.media[0]:p.cover)];
  return '<a class="card" href="#'+p.id+'"><span class="cover'+(tall?' tall':'')+'">'+
    pictures.map(src=>'<img alt="" loading="lazy" src="'+src+'">').join('')+
    (pictures[0]===p.illustration?'<span class="artmark">'+t('Ilustración')+'</span>':!compact&&p.clips?'<span class="clipMark">'+icon('play')+'</span>':'')+
    '</span><h3>'+p.name+icon('out')+'</h3>'+(compact?'':'<p>'+p.skill+'</p>')+'</a>';
}
const jobTabs=$('.employers');
function jobButtons(){jobTabs.innerHTML=Object.entries(jobs).map(([id,j])=>'<button data-job="'+id+'">'+j.name+'</button>').join('');
}
jobButtons();
let currentJob="kimia";
function belongsTo(p,id) {
  return id==='indie' ? Boolean(jobs[p.job]?.own) : p.job===id;
}
function syncSamples(){
  clearTimeout(samplesTimer);
  const pause=$('#samplesPause');
  if(!pause)return;
  playbackLabel(pause,samplesOn,'proyectos');
  const samples=$('#job .samples');
  samples.setAttribute('aria-live',samplesOn?'off':'polite');
  if(samplesOn&&samplesVisible&&!document.hidden&&!dialog.open&&
      !samples.matches(':focus-within')&&!(matchMedia('(hover:hover)').matches&&samples.matches(':hover'))){
    samplesTimer=setTimeout(()=>rotateSamples(1),7000);
  }
}
new IntersectionObserver(([entry])=>{
  samplesVisible=entry.intersectionRatio>=.35;
  syncSamples();
},{threshold:[0,.35]}).observe($('#job'));

function showJob(id) {
  currentJob=id;
  const j=jobs[id], list=projects.filter(p=>belongsTo(p,id)), n=list.length;
  // Show the curated selection first, then the remaining mobile games and other work.
  const ordered=[...new Set([...j.ids,...list.filter(p=>portraits.has(p.id)).map(p=>p.id),...list.map(p=>p.id)])];
  const total=Math.ceil(n/3);
  let group=0;
  const controls=total>1?'<div class="sampleNav slides row"><span id="samplesCount"></span>'+
    '<button id="samplesPause" class="round playback"></button>'+
    '<button id="samplesPrev" class="round" aria-label="'+t('Proyectos anteriores')+'">'+icon('prev')+'</button>'+
    '<button id="samplesNext" class="round" aria-label="'+t('Proyectos siguientes')+'">'+icon('next')+'</button></div>':'';
  jobTabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.job===id));
  $('#job').innerHTML='<div class="jobcopy"><div class="date">'+j.date+'</div><h3>'+j.title+'</h3><div class="position">'+j.role+'</div><p>'+j.copy+'</p>'+
    '<button id="jobAll">'+(n===1?t('Ver proyecto'):say('Ver los '+n+' proyectos','View all '+n+' projects'))+' '+icon('next')+'</button></div>'+
    '<div class="jobGallery"><div class="samples size'+Math.min(n,3)+'"></div>'+controls+'</div>';
  const samples=$('#job .samples');
  rotateSamples=step=>{
    group=(group+step+total)%total;
    samples.innerHTML=ordered.slice(group*3,group*3+3).map(k=>card(findProject(k),true)).join('');
    if(total>1)$('#samplesCount').textContent=count(group,total);
    if(!reduce.matches)Array.from(samples.children).forEach((el,i)=>el.animate(
      [{opacity:0,transform:step?'translateX('+step*18+'px)':'translateY(14px)'},{opacity:1,transform:'none'}],
      {duration:420,delay:i*50,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'}));
    syncSamples();
  };
  if(total>1){
    $('#samplesPause').onclick=()=>{samplesOn=!samplesOn;syncSamples()};
    $('#samplesPrev').onclick=()=>rotateSamples(-1);
    $('#samplesNext').onclick=()=>rotateSamples(1);
    for(const ev of ['pointerenter','pointerleave','focusin','focusout'])samples.addEventListener(ev,()=>queueMicrotask(syncSamples));
    enableSwipe(samples,rotateSamples);
  }
  rotateSamples(0);
  $('#jobAll').onclick=()=>{
    if(n===1){ location.hash=j.ids[0];return; }
    filter='Todos';scope=id;$('#query').value='';drawGrid();
    location.hash='proyectos';
  };
}
jobTabs.onclick=e=>{if(e.target.dataset.job)showJob(e.target.dataset.job)};
showJob('kimia');

const categories=['Todos','Backend','Web','3D','SDK','Herramientas','Automatización','Datos','Videojuegos'];
const normalize=str=>str.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let filter='Todos',scope=null;
function filterButtons(){
  $('.filters').innerHTML=categories.map(label=>'<button data-tag="'+label+'">'+t(label)+'</button>').join('');
}
filterButtons();
function drawGrid(){
  const q=normalize($('#query').value.trim());
  const list=projects.filter((p,i)=>{
    if(scope && !belongsTo(p,scope))return false;
    if(filter!=='Todos'&&!p.tags.includes(filter))return false;
    const words=normalize([p.name,p.skill,p.tech,p.studio,jobs[p.job]?.name,belongsTo(p,'indie')?jobs.indie.name:'',p.tags.map(t).join(' '),p.desc,p.role].join(' '));
    return q.split(/\s+/).every(term=>words.includes(term));
  });
  $('.filters').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tag===filter));
  $('#scope').hidden=!scope;
  $('#scope').innerHTML=scope?'<button aria-label="'+t('Quitar filtro de empresa')+'">'+jobs[scope].title+' ×</button>':'';
  $('#grid').innerHTML=list.length?list.map(rowCard).join(''):'<p class="empty">'+t('No hay coincidencias.')+' <button id="clear">'+t('Limpiar filtros')+'</button></p>';
  $('#total').textContent=list.length===projects.length ? list.length : list.length+' / '+projects.length;

}
function resetGrid(){scope=null;filter='Todos';$('#query').value='';drawGrid()}
$('#grid').onclick=e=>{if(e.target.id==='clear')resetGrid()};
$('.filters').onclick=e=>{
  if(e.target.tagName!=='BUTTON')return;
  filter=e.target.dataset.tag;
  if(filter==='Todos'){scope=null; $('#query').value=''}
  drawGrid();
};
$('#scope').onclick=()=>{scope=null;drawGrid()};
$('#query').oninput=drawGrid;
drawGrid();

const bio = {name:'Raidel Ross Rodríguez',type:'Perfil · Madrid, España',copy:['Soy ingeniero en Ciencias Informáticas por la Universidad de las Ciencias Informáticas de La Habana. Desarrollo aplicaciones web, servicios backend y herramientas interactivas con TypeScript, C# y Unity.','En Vertex lideré el desarrollo de Coliseum. En paralelo cofundé Jumit Games, donde creamos Rolling Adventure. Desde 2022 formo parte de Kimia.'],link:['Contactar por LinkedIn','https://www.linkedin.com/in/raidel-ross-rodriguez-4436b1132/']};
let active = null;
let photoIndex = 0;
let previousHash = '';
let concept = false;
function showPhoto(step) {
  if (!active) return;
  const n = concept ? 1 : active.media.length;
  photoIndex = (photoIndex+step+n)%n;
  const image = $('.stage img');
  image.src = concept ? active.illustration : active.media[photoIndex];
  image.alt = concept ? say('Ilustración conceptual de ','Concept illustration of ')+active.name : active.name+say(', imagen ',', image ')+(photoIndex+1)+say(' de ',' of ')+n;
  $('.galleryBar .counter').textContent = count(photoIndex,n);
  $('#prevPic').hidden = $('#nextPic').hidden = $('.counter').hidden = concept;
  $('.stage').classList.toggle('concept',concept);
  if(active.art) {
    $('.viewSwitch').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',concept===(b.dataset.view==='art')));
  }
}
function details(p) {
  const type = portraits.has(p.id) || p.id==='tarkin-rewards' ? 'phone' :
    (['vertex','indie'].includes(p.job) ? 'legacy' : '');
  const store = t(p.id==='rolling-adventure' ? 'Ver en Steam' : p.id==='coliseum' ? 'Ver en Videojuegos Cuba' : 'Ver en Google Play');
  const films = p.videos.filter(v=>!localTrailers.has(new URL(v.url).searchParams.get('v')))
    .map(v=>external(v.url,icon('play')+v.title+'<span>YouTube'+(v.duration?' · '+v.duration:'')+'</span>')).join('');
  const choices=p.clips?'<div class="clipSwitch" role="group" aria-label="'+t('Contenido del proyecto')+'">'+p.clips.map(([id,title])=>'<button data-clip="'+id+'">'+title+'</button>').join('')+'<button data-clip="">'+t('Capturas')+'</button></div>':'';
  return choices+'<div class="player" hidden></div><div class="stage '+type+'"><button data-zoom aria-label="'+t('Ampliar imagen')+'"><img alt=""></button></div>'+
    '<div class="row galleryBar">'+
    (p.art?'<div class="viewSwitch">'+(p.media.length?'<button data-view="art">'+t('Ilustración')+'</button><button data-view="photos">'+t('Capturas')+'</button>':'<small>'+t('Ilustración conceptual')+'</small>')+'</div>':'')+
    '<button class="round" id="prevPic" aria-label="'+t('Imagen anterior')+'">'+icon('prev')+'</button>'+
    '<span aria-live="polite" class="counter"></span><button class="round" id="nextPic" aria-label="'+t('Imagen siguiente')+'">'+icon('next')+'</button></div>'+
    '<div class="details"><div class="kicker">'+p.studio+'</div><h2 id="detailTitle">'+p.name+'</h2>'+
    '<p class="technologies">'+p.tech+'</p><p>'+p.desc+'</p>'+
    (p.flow?'<ol class="flow">'+p.flow.map(s=>'<li>'+s+'</li>').join('')+'</ol>':'')+
    '<p>'+p.role+'</p>'+
    (p.job?'<a class="joblink" href="#experiencia">'+say('Ver experiencia en ','Experience · ')+''+jobs[p.job].title+' '+icon('next')+'</a>':'')+
    (p.source?'<div class="links">'+external(p.source,store)+'</div>':'')+
    (films?'<div class="films">'+films+'</div>':'')+
    (p.id==='coliseum'?'<div class="footnote">'+t('Vídeos de terceros publicados por Canal Habana y Javier Cordovés.')+'</div>':'')+'</div>';
}
function releaseVideo(container){
  const video=container.querySelector('video');
  if(!video)return;
  video.onerror=null;
  video.pause();
  video.removeAttribute('src');
  video.load();
  video.remove();
}
function openVideo(container,clip,title){
  if(!dialog.open || !clip)return;
  releaseVideo(container);
  const full=fullVideos[clip];
  const shortURL='media/clips/'+clip+'.mp4';
  const video=document.createElement('video');
  video.controls=true;
  video.addEventListener('loadedmetadata',()=>{
    video.classList.toggle('portraitClip',video.videoHeight>video.videoWidth);
  });
  video.playsInline=true;
  video.muted=true;
  video.preload='none';
  video.poster='media/clips/'+clip+'.jpg';
  video.setAttribute('aria-label',title);
  const message=document.createElement('span');
  message.className='videoMessage';
  message.setAttribute('role','status');
  message.hidden=true;
  container.replaceChildren(video,message);
  function loadVideo(isFull){
    video.loop=!isFull;
    video.onerror=()=>{
      if(!dialog.open||video.parentNode!==container)return;
      message.hidden=false;
      if(isFull){
        message.textContent=say('Vídeo completo no disponible. Mostrando el avance.','Full video unavailable. Showing the preview.');
        loadVideo(false);
      }else{
        message.textContent=say('El vídeo no está disponible.','Video unavailable.');
      }
    };
    video.src=isFull?'media/full/'+encodeURIComponent(full):shortURL;
    if(!reduce.matches&&!document.hidden)playClip(video,true);
  }
  loadVideo(Boolean(full));
}
function switchMedia(clip){
  const player=$('.player');
  if(clip && player.dataset.current===clip && player.querySelector('video'))return;
  releaseVideo(player);
  player.replaceChildren();
  player.dataset.current=clip;
  player.hidden=!clip;
  $('.stage').hidden=$('.galleryBar').hidden=!!clip;
  document.querySelectorAll('.clipSwitch button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.clip===clip));
  if(clip)openVideo(player,clip,active.name);
}
function profile() {
  return '<div class="details"><div class="kicker">'+t(bio.type)+'</div><h2 id="detailTitle">'+bio.name+
    '</h2><p>'+bio.copy.map(t).join('</p><p>')+'</p><div class="links">'+external(bio.link[1],t(bio.link[0]))+'</div></div>';
}
function route() {
  const hash = location.hash.slice(1);
  active = projects.find(p=>p.id===hash);
  const study=getStudy(hash);
  releaseVideo(dialog);
  if (!active && !study && hash!=='perfil') {
    previousHash = location.hash;
    if (dialog.open) dialog.close();
    return;
  }
  dialog.classList.remove('zoom');
  $('#body').innerHTML = active ? details(active) : study?studyDetail(study):profile();
  if (active) {
    concept = Boolean(active.art);
    photoIndex = 0;
    if(active.job) $('.joblink').onclick=()=>{
      showJob(active.job);
      dialog.close();
      requestAnimationFrame(()=>$('#experiencia').scrollIntoView());
    };
    if(active.art) $('.viewSwitch').onclick=e=>{
      if(!e.target.dataset.view)return;
      concept=e.target.dataset.view==='art';
      photoIndex=0;
      showPhoto(0);
    };
    showPhoto(0);
    enableSwipe($('[data-zoom]'),showPhoto);
    $('#prevPic').onclick = ()=>showPhoto(-1);
    $('#nextPic').onclick = ()=>showPhoto(1);
    $('[data-zoom]').onclick = e=>{
      const large = dialog.classList.toggle('zoom');
      e.currentTarget.setAttribute('aria-label',t(large?'Reducir imagen':'Ampliar imagen'));
      dialog.scrollTop = 0;
    };
  }

  const opening=!dialog.open;
  if(opening)dialog.showModal();
  syncMotion();
  if(active?.clips){
    $('.clipSwitch').onclick=e=>{if(e.target.dataset.clip!==undefined)switchMedia(e.target.dataset.clip)};
    const preferred=$('#openHero').hash==='#'+active.id?$('#openHero').dataset.clip:'';
    switchMedia(preferred||active.clips[0][0]);
  }
  if(study?.clip)openVideo($('.studyDetail'),study.clip,study.name);
  if(opening)animateDetail(false);
  dialog.scrollTop = 0;
}
dialog.addEventListener('close',()=>{
  if(dialog.open)return;
  releaseVideo(dialog);
  syncMotion();
});
let leavingDetail=false;
document.addEventListener('click',e=>{
  if(dialog.open)return;
  const trigger=e.target.closest('a[href^="#"], #profileButton, #jobAll');
  if(!trigger)return;
  originCard=trigger.querySelector('.cover,.frame,img')||trigger;
},true);
function animateDetail(back){
  if(reduce.matches)return;
  const a=originCard?.getBoundingClientRect();
  const b=dialog.getBoundingClientRect();
  let effect='translateY(14px) scale(.96)';
  if(a && a.width>0 && a.bottom>0 && a.top<innerHeight){
    const x=a.left+a.width/2-b.left-b.width/2;
    const y=a.top+a.height/2-b.top-b.height/2;
    effect='translate('+x+'px,'+y+'px) scale('+Math.min(.95,Math.max(.15,a.width/b.width))+','+Math.min(.95,Math.max(.16,a.height/b.height))+')';
  }
  const frames=[{opacity:.15,transform:effect},{opacity:1,transform:'none'}];
  return dialog.animate(back?frames.reverse():frames,{duration:back?260:410,easing:back?'cubic-bezier(.5,0,.7,.5)':'cubic-bezier(.17,.8,.25,1)'});
}
async function dismiss(){
  if(leavingDetail)return;
  leavingDetail=true;
  const url=location.href;
  const animation=animateDetail(true);
  if(animation)await animation.finished.catch(()=>{});
  if(location.href===url){
    dialog.close();
    active=null;
    history.replaceState(null,'',url.split('#')[0]+previousHash);
  }
  leavingDetail=false;
}

$('#profileButton').onclick = ()=>location.hash='perfil';
$('.close').onclick = dismiss;
dialog.oncancel = e=>{ e.preventDefault(); dismiss(); };
dialog.onclick = e=>{
  if(e.target!==dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dismiss();
};
dialog.onkeydown = e=>{
  if (!active || concept || $('.stage').hidden || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key==='ArrowRight' || e.key==='ArrowLeft') {
    e.preventDefault();
    showPhoto(e.key==='ArrowLeft'?-1:1);
  }
};
window.addEventListener('hashchange',route);
route();
function setLanguage(next){
  if(next===lang)return;
  lang=next;
  try { localStorage.setItem(languageKey,lang); } catch {}
  translate();
  jobButtons();showJob(currentJob);
  filterButtons();drawGrid();showSet(0);
  document.querySelectorAll('#mosaic .study').forEach((el,i)=>{
    const study=getStudy(home.lab[i]);
    el.querySelector('h3').textContent=study.name;
    el.querySelector('.studyText span').textContent=study.tags;
    const mark=el.querySelector('.artmark');
    if(mark)mark.textContent=t('Captura');
  });
  moveHero(0);
  if(dialog.open)route();
}
document.querySelectorAll('[data-lang]').forEach(btn=>btn.onclick=()=>setLanguage(btn.dataset.lang));
window.addEventListener('storage',e=>{if(e.key===languageKey)setLanguage(e.newValue==='es'?'es':'en')});
