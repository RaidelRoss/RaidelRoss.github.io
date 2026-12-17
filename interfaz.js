'use strict';
const siteVersion='9.7.2';
const versionLabel=document.createElement('small');
versionLabel.className='version';
versionLabel.textContent='v'+siteVersion;
document.querySelector('footer > span').append(versionLabel);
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
const saveData=navigator.connection?.saveData===true;
let slide=0, heroTimer=0, heroOn=!reduce.matches&&!saveData, labOn=heroOn, heroVisible=null;
let samplesOn=!reduce.matches, samplesVisible=false, samplesTimer;
const seenClips=new Set();
const posterFor=clip=>'media/clips/'+clip+'.webp';
// Decode related images together. One slow request should not hold the group forever.
function revealImages(images){
  if(!images.length)return;
  const pending=new Set(images);
  let released=false;
  const show=image=>{
    if(!image.isConnected)return;
    image.classList.remove('waitingImage');
    if(!image.naturalWidth){
      image.classList.add('failedImage');
    }
  };
  const release=()=>{
    released=true;
    for(const image of images)if(!pending.has(image))show(image);
  };
  const timer=setTimeout(release,1400);
  for(const image of images){
    image.classList.add('waitingImage');
    const done=()=>{
      if(!pending.delete(image))return;
      if(released)show(image);
      else if(!pending.size){clearTimeout(timer);release()}
    };
    if(image.decode)image.decode().then(done,done);
    else if(image.complete)done();
    else {image.onload=done;image.onerror=done}
  }
}
// A separate still stays visible until the video actually starts rendering.
function setStill(video,priority){
  const still=new Image();
  still.className='previewStill';
  still.alt='';
  still.fetchPriority=priority;
  still.decoding='async';
  still.src=posterFor(video.dataset.preview);
  video.classList.remove('hasFrames');
  video.before(still);
  return still;
}
const clipTag=clip=>'<video muted playsinline loop preload="none" aria-hidden="true" data-preview="'+clip+'"></video>';
function playbackLabel(button,on,name){
  button.innerHTML=icon(on?'pause':'play')+(name==='vídeos'?t(on?'Pausar vídeos':'Reproducir'):'');
  button.setAttribute('aria-label',t((on?'Pausar ':'Reproducir ')+name));
}
// Keep playback intent separate from a browser refusing the request.
const blocked=new Set();
const attempts=new WeakMap();
const nativeStarts=new WeakMap();
function cancelStart(video){
  clearTimeout(nativeStarts.get(video));
  nativeStarts.delete(video);
}
const diagnostics=new URLSearchParams(location.search).has('autoplay');
const playbackLog=new Map();
function reportPlayback(video,state){
  if(!diagnostics)return;
  playbackLog.set(video.dataset.preview,state);
  versionLabel.style.whiteSpace='pre-line';
  versionLabel.textContent=['v'+siteVersion,'Last playback attempts','reduceMotion='+reduce.matches+' saveData='+saveData,
    ...Array.from(playbackLog,([id,status])=>id+' '+status)].join('\n');
}
let reuseHero=false;
function updatePlayback(){
  const heroBlocked=blocked.has($('#shot'));
  const labPlaying=labOn&&!(heroVisible&&heroOn)&&
    (!seenClips.size||[...seenClips].some(v=>!blocked.has(v)));
  playbackLabel($('#heroPause'),heroOn&&!heroBlocked,'portada');
  playbackLabel($('#labPause'),labPlaying,'vídeos');
  for(const video of blocked){
    const box=video.closest('.heroPlayer,.study');
    let button=box.querySelector('.previewPlay');
    if(!button){
      button=document.createElement('button');
      button.className='previewPlay';
      button.innerHTML=icon('play');
      button.onclick=retryBlocked;
      box.append(button);
    }
    const name=box.querySelector('h3')?.textContent||$('#caseHero b').textContent.trim();
    button.setAttribute('aria-label',say('Reproducir ','Play ')+name);
  }
}
function clearBlocked(video){
  if(!blocked.delete(video))return;
  video.closest('.heroPlayer,.study')?.querySelector('.previewPlay')?.remove();
  updatePlayback();
}
function playClip(v,on,gesture=false,fallback=false){
  if(!v)return;
  const preview=!!v.dataset.preview;
  if(!on){
    cancelStart(v);
    attempts.delete(v);
    v.autoplay=false;
    v.pause();
    clearBlocked(v);
    return;
  }
  if(gesture){
    cancelStart(v);
    if(preview&&v.id==='shot')reuseHero=true;
    clearBlocked(v);
    attempts.delete(v);
  }else if(blocked.has(v)||attempts.has(v))return;
  v.defaultMuted=true;
  v.muted=true;
  v.playsInline=true;
  if(!gesture&&!fallback&&preview&&v.classList.contains('hasFrames')&&!v.paused)return;
  v.autoplay=preview&&!reduce.matches&&!saveData&&!gesture&&!fallback&&!v.classList.contains('hasFrames');
  if(preview&&!v.hasAttribute('src'))v.src='media/clips/'+v.dataset.preview+'.mp4';
  // Let the browser start fresh previews. Only intervene if autoplay stalls.
  if(v.autoplay){
    if(nativeStarts.has(v))return;
    reportPlayback(v,'autoplay');
    nativeStarts.set(v,setTimeout(()=>{
      cancelStart(v);
      if(v.isConnected&&v.autoplay&&v.paused&&!v.ended)playClip(v,true,false,true);
    },2200));
    return;
  }
  if(!v.paused&&!(gesture&&v.readyState<3))return;
  const request=v.play();
  attempts.set(v,request);
  request.then(()=>{
    if(attempts.get(v)===request)attempts.delete(v);
  },error=>{
    if(attempts.get(v)!==request)return;
    attempts.delete(v);
    // The full player already has native controls. Decode errors use its fallback.
    if(!preview||!v.isConnected||!v.paused||v.error||v.ended)return;
    if(error.name==='NotAllowedError'&&v.id==='shot')reuseHero=true;
    reportPlayback(v,error.name);
    blocked.add(v);
    updatePlayback();
  });
}
function retryBlocked(){
  if(document.hidden||dialog.open)return;
  // Call play directly inside the gesture, without a timer or an await.
  for(const video of [...blocked])playClip(video,true,true);
}
function syncMotion(immediate=false){
  const live=!document.hidden&&!dialog.open;
  const advance=live&&heroVisible&&heroOn;
  clearTimeout(heroTimer);
  const clip=$('#openHero video#shot');
  if(advance && clip.ended) return moveHero(1);
  if(heroVisible!==null||!live||!heroOn)playClip(clip,advance);
  // Keep the poster carousel usable when the browser blocks playback.
  if(advance)heroTimer=setTimeout(()=>{
    if(!blocked.has(clip)&&(clip.paused||clip.error||clip.readyState<3))moveHero(1);
  },12000);
  syncLab(live,immediate===true);
  updatePlayback();
  if($('#job .samples'))syncSamples();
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
  if(last.dataset.preview!==clip&&reuseHero){
    // Some mobile web views grant playback to a specific video element.
    playClip(last,false);
    last.removeAttribute('src');
    last.dataset.preview=clip;
    last.classList.remove('hasFrames');
    last.poster=posterFor(clip);
    last.load();
  }else if(last.dataset.preview!==clip){
    const frame=document.createElement('video');
    frame.muted=true;frame.playsInline=true;frame.preload='none';
    frame.dataset.preview=clip;
    frame.poster=posterFor(clip);
    frame.setAttribute('aria-hidden','true');
    last.onended=null;
    playClip(last,false);
    last.removeAttribute('id');
    last.classList.add('leaving');
    box.append(frame);
    frame.id='shot';
    const removeOld=()=>last.remove();
    if(reduce.matches)removeOld();
    else {
      setTimeout(removeOld,720);
    }
  }
  if(!$('#shot').paused&&$('#shot').readyState>=3)markPlaying($('#shot'));
  else if(!heroOn)reportPlayback($('#shot'),'disabled');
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
$('#heroPause').onclick=()=>{
  if(blocked.has($('#shot')))return retryBlocked();
  heroOn=!heroOn;
  if(heroOn&&heroVisible)playClip($('#shot'),true,true);
  syncMotion(true);
};
$('#labPause').onclick=()=>{
  const playing=labOn&&!(heroVisible&&heroOn);
  if(playing&&seenClips.size&&[...seenClips].every(v=>blocked.has(v)))return retryBlocked();
  labOn=!playing;
  if(labOn&&heroVisible)heroOn=false;
  if(labOn)for(const video of seenClips)playClip(video,true,true);
  syncMotion(true);
};
function retryOnGesture(event){
  if(!event.isTrusted||document.hidden||dialog.open)return;
  // Playback controls handle their own gesture. Other links keep their normal action.
  if(event.target.closest('#heroPause,#labPause,.previewPlay,#back,#forward'))return;
  const visible=video=>{
    const r=video.getBoundingClientRect();
    return r.height>0&&Math.min(innerHeight,r.bottom)-Math.max(0,r.top)>=r.height*.1;
  };
  const hero=$('#shot');
  if(heroOn&&visible(hero)){
    if(hero.paused||hero.readyState<3)playClip(hero,true,true);
    return;
  }
  if(!labOn)return;
  for(const video of document.querySelectorAll('#mosaic video')){
    if(!visible(video)||(!video.paused&&video.readyState>=3))continue;
    clearTimeout(pendingLab.get(video));
    pendingLab.delete(video);
    playClip(video,true,true);
  }
}
document.addEventListener('touchend',retryOnGesture,{capture:true,passive:true});
document.addEventListener('click',retryOnGesture,true);
function markPlaying(video){
  if(!video.dataset.preview)return;
  cancelStart(video);
  video.classList.add('hasFrames');
  reportPlayback(video,'playing');
  clearBlocked(video);
}
document.addEventListener('playing',event=>markPlaying(event.target),true);
document.addEventListener('visibilitychange',syncMotion);
window.addEventListener('pageshow',syncMotion);
reduce.addEventListener('change',()=>{samplesOn=!reduce.matches;heroOn=labOn=samplesOn&&!saveData;syncMotion()});
const getStudy=id=>studies.find(s=>s.id===id);
function buildLab(){
$('#mosaic').innerHTML=home.lab.map(id=>{
  const s=getStudy(id);
  const visual=s.clip?clipTag(s.clip):'<img fetchpriority="low" decoding="async" src="media/lab/'+s.image+'" alt="">';
  return '<div class="study" style="--aspect:'+s.ratio+'"><a href="#'+s.id+'"><div class="frame">'+visual+
    '<span class="expand">'+icon('out')+'</span>'+(s.clip?'':'<span class="artmark">'+t('Captura')+'</span>')+'</div>'+
    '<div class="studyText"><h3>'+s.name+'</h3><span>'+s.tags+'</span></div></a></div>';
}).join('');
  for(const video of document.querySelectorAll('#mosaic video'))setStill(video,'low');
  revealImages([...document.querySelectorAll('#mosaic .frame img')]);
}
buildLab();
const observeHero=new IntersectionObserver(entries=>{
  heroVisible=entries[0].isIntersecting&&entries[0].intersectionRatio>=.1;
  syncMotion();
},{threshold:[0,.1]});
observeHero.observe($('#openHero'));
// Avoid fetching several MP4s when Lab only peeks into a tall viewport.
const pendingLab=new Map();
function syncLab(live=!document.hidden&&!dialog.open,immediate=false){
  const allowed=live&&labOn&&!(heroVisible&&heroOn);
  for(const video of document.querySelectorAll('#mosaic video')){
    if(!allowed||!seenClips.has(video)){
      clearTimeout(pendingLab.get(video));
      pendingLab.delete(video);
      playClip(video,false);
    }else if(immediate||video.hasAttribute('src')){
      clearTimeout(pendingLab.get(video));
      pendingLab.delete(video);
      playClip(video,true);
    }else if(!pendingLab.has(video)){
      pendingLab.set(video,setTimeout(()=>{
        pendingLab.delete(video);
        if(!document.hidden&&!dialog.open)playClip(video,true);
      },180));
    }
  }
}
const observeLab=new IntersectionObserver(entries=>{
  for(const entry of entries){
    const video=entry.target;
    if(entry.isIntersecting&&entry.intersectionRatio>=.1)seenClips.add(video);
    else seenClips.delete(video);
  }
  syncLab();
  updatePlayback();
},{threshold:[0,.1]});
document.querySelectorAll('#mosaic video').forEach(v=>observeLab.observe(v));
moveHero(0);

function studyDetail(s){
  const media=s.clip ? '' :
    '<img src="media/clips/'+s.image+'" alt="'+t('Gelatin en Android')+'">';
  return '<div class="studyDetail">'+media+'</div><div class="details"><div class="kicker">Lab · '+s.tags+
    '</div><h2 id="detailTitle">'+s.name+'</h2><p>'+s.desc+'</p>'+
    (s.link?'<div class="links">'+external(s.link[1],s.link[0])+'</div>':'')+'</div>';
}
function projectCover(p){
  return p.id==="rumble-racers"?p.media[0]:p.cover||p.illustration;
}
function rowCard(p){
  return '<a class="entry" href="#'+p.id+'"><span class="entryThumb"><img decoding="async" fetchpriority="low" alt="" src="media/catalog/'+p.id+'.webp"></span>'+
    '<div><h3>'+p.name+'</h3><p>'+p.skill+'</p></div>'+icon('out')+'</a>';
}
function jobCard(p) {
  const tall=portraits.has(p.id);
  const pictures=tall?p.media.slice(0,3):[projectCover(p)];
  return '<a class="card" href="#'+p.id+'"><span class="cover'+(tall?' tall':'')+'">'+
    pictures.map(src=>'<img alt="" decoding="async" data-src="'+src.replace('media/','media/jobs/').replace(/\.[^.]+$/,'.webp')+'">').join('')+
    (pictures[0]===p.illustration?'<span class="artmark">'+t('Ilustración')+'</span>':'')+
    '</span><h3>'+p.name+icon('out')+'</h3></a>';
}
const jobTabs=$('.employers');
const descriptions=$('.jobDescriptions'), samplePages=$('.samplePages');
let experiencePages=[], currentPage=0;
function belongsTo(p,id) {
  return id==='indie' ? Boolean(jobs[p.job]?.own) : p.job===id;
}
function buildExperience(){
  jobTabs.innerHTML=Object.entries(jobs).map(([id,j])=>'<button data-job="'+id+'">'+j.name+'</button>').join('');
  experiencePages=[];
  descriptions.innerHTML=Object.entries(jobs).map(([id,j])=>{
    const list=projects.filter(p=>belongsTo(p,id)), n=list.length;
    const ordered=[...new Set([...j.ids,...list.filter(p=>portraits.has(p.id)).map(p=>p.id),...list.map(p=>p.id)])];
    for(let i=0;i<ordered.length;i+=3){
      experiencePages.push({id,n,items:ordered.slice(i,i+3)});
    }
    return '<div class="jobcopy" data-company="'+id+'" inert><div class="date">'+j.date+'</div><h3>'+j.title+
      '</h3><div class="position">'+j.role+'</div><p>'+j.copy+'</p><button class="jobAll">'+
      (n===1?t('Ver proyecto'):say('Ver los '+n+' proyectos','View all '+n+' projects'))+' '+icon('next')+'</button></div>';
  }).join('');
  samplePages.innerHTML=experiencePages.map(({items})=>
    '<div class="samples size'+items.length+'" inert>'+items.map(k=>jobCard(findProject(k))).join('')+'</div>'
  ).join('');
  rotateSamples(0);
}
function syncSamples(restart=false){
  const pause=$('#samplesPause');
  playbackLabel(pause,samplesOn,'carrusel de experiencia');
  $('#job').setAttribute('aria-live',samplesOn?'off':'polite');
  const reading=$('.samplePages:focus-within,.jobDescriptions:focus-within')||
    (matchMedia('(hover:hover)').matches&&$('#job .card:hover,.jobAll:hover'));
  const running=samplesOn&&samplesVisible&&!document.hidden&&!dialog.open&&!reading;
  if(!running||restart){
    clearTimeout(samplesTimer);
    samplesTimer=null;
  }
  if(running&&!samplesTimer){
    samplesTimer=setTimeout(()=>rotateSamples(1),7000);
    if(!saveData)loadCurrentCards((currentPage+1)%experiencePages.length);
  }
}
function rotateSamples(step){
  const total=experiencePages.length;
  const previous=experiencePages[currentPage].id;
  currentPage=(currentPage+step+total)%total;
  const {id}=experiencePages[currentPage];
  jobTabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.job===id));
  for(const copy of descriptions.children){
    copy.inert=copy.dataset.company!==id;
  }
  Array.from(samplePages.children).forEach((el,i)=>el.inert=i!==currentPage);
  loadCurrentCards();
  $('#samplesCount').textContent=count(currentPage,total);
  if(step&&!reduce.matches){
    const panels=[samplePages.children[currentPage]];
    if(previous!==id)panels.push(descriptions.querySelector(':not([inert]).jobcopy'));
    panels.forEach(el=>el.animate(
      [{opacity:0,transform:'translateX('+Math.sign(step)*18+'px)'},{opacity:1,transform:'none'}],
      {duration:420,easing:'cubic-bezier(.2,.8,.2,1)'}));
  }
  syncSamples(true);
}
function showJob(id){
  const first=experiencePages.findIndex(page=>page.id===id);
  if(first>=0)rotateSamples(first-currentPage);
}
jobTabs.onclick=e=>{if(e.target.dataset.job)showJob(e.target.dataset.job)};
descriptions.onclick=e=>{
  if(!e.target.closest('.jobAll'))return;
  const {id,n,items}=experiencePages[currentPage];
  if(n===1){location.hash=items[0];return}
  filter='Todos';scope=id;$('#query').value='';drawGrid();
  location.hash='proyectos';
};
$('#samplesPause').onclick=()=>{samplesOn=!samplesOn;syncSamples()};
$('#samplesPrev').onclick=()=>rotateSamples(-1);
$('#samplesNext').onclick=()=>rotateSamples(1);
for(const el of [descriptions,samplePages]){
  enableSwipe(el,rotateSamples);
  for(const ev of ['pointerover','pointerout','focusin','focusout'])el.addEventListener(ev,()=>queueMicrotask(syncSamples));
}
function loadCurrentCards(page=currentPage){
  const images=[...samplePages.children[page].querySelectorAll('img[data-src]')];
  for(const image of images){
    image.fetchPriority=page===currentPage?'auto':'low';
    image.src=image.dataset.src;
    delete image.dataset.src;
  }
  revealImages(images);
}
buildExperience();
new IntersectionObserver(([entry])=>{
  samplesVisible=entry.intersectionRatio>=.35;
  syncSamples();
},{threshold:[0,.35]}).observe($('#job'));

const categories=['Todos','Backend','Web','3D','SDK','Herramientas','Automatización','Datos','Videojuegos'];
const catalogRank=new Map(home.catalog.map((id,index)=>[id,index]));
const rankOf=p=>catalogRank.get(p.id)??Infinity;
const normalize=str=>str.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let filter='Todos',scope=null;
function filterButtons(){
  $('.filters').innerHTML=categories.map(label=>'<button data-tag="'+label+'">'+t(label)+'</button>').join('');
}
filterButtons();
function drawGrid(){
  const q=normalize($('#query').value.trim());
  const list=projects.filter(p=>{
    if(scope && !belongsTo(p,scope))return false;
    if(filter!=='Todos'&&!p.tags.includes(filter))return false;
    const words=normalize([p.name,p.skill,p.tech,p.studio,jobs[p.job]?.name,belongsTo(p,'indie')?jobs.indie.name:'',p.tags.map(t).join(' '),p.desc,p.role].join(' '));
    return q.split(/\s+/).every(term=>words.includes(term));
  }).sort((a,b)=>rankOf(a)-rankOf(b));
  $('.filters').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tag===filter));
  $('#scope').hidden=!scope;
  $('#scope').innerHTML=scope?'<button aria-label="'+t('Quitar filtro de empresa')+'">'+jobs[scope].title+' ×</button>':'';
  $('#grid').innerHTML=list.length?list.map(rowCard).join(''):'<p class="empty">'+t('No hay coincidencias.')+' <button id="clear">'+t('Limpiar filtros')+'</button></p>';
  const thumbs=[...document.querySelectorAll('#grid .entryThumb img')];
  for(let i=0;i<thumbs.length;i+=6)revealImages(thumbs.slice(i,i+6));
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
  video.poster=posterFor(clip);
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
    if(!reduce.matches&&!saveData&&!document.hidden)playClip(video,true);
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
  else showPhoto(0);
}
function profile() {
  return '<div class="details"><div class="kicker">'+t(bio.type)+'</div><h2 id="detailTitle">'+bio.name+
    '</h2><p>'+bio.copy.map(t).join('</p><p>')+'</p><div class="links">'+external(bio.link[1],t(bio.link[0]))+'</div></div>';
}
function route() {
  if(location.hash==='#destacados'){
    history.replaceState(history.state,'','#proyectos');
    $('#proyectos').scrollIntoView();
  }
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
    if(!active.clips)showPhoto(0);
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
  const trigger=e.target.closest('a[href^="#"], #profileButton, .jobAll');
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
  buildExperience();
  filterButtons();drawGrid();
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
