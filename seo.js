'use strict';
// Shared by the static generator and browser. Keep canonical links independent of the preview host.
const site='https://raidelross.github.io';
function pagePath(id='',locale=lang){
  const root=locale==='es'?'/es/':'/';
  if(!id)return root;
  if(id==='perfil')return root+(locale==='es'?'perfil/':'about/');
  return root+(home.lab.includes(id)?'lab/':locale==='es'?'proyectos/':'projects/')+id+'/';
}
function pathId(path){
  const last=path.replace(/index\.html$/,'').split('/').filter(Boolean).pop();
  if(last==='perfil'||last==='about')return 'perfil';
  return home.catalog.includes(last)||home.lab.includes(last)?last:'';
}
function pageData(id){
  const item=[...projects,...studies].find(p=>p.id===id);
  const clip=item?.clip||item?.clips?.[0]?.[0];
  const profile=id==='perfil';
  const role=say('Ingeniero de software sénior','Senior Software Engineer');
  const studyTopics={
    gelatin:say('Simulación de gelatina en Unity para Android','Jelly simulation in Unity for Android'),
    arroyo:say('Cámara y navegación en Unreal Engine','Boat and camera study in Unreal Engine'),
    'bote-blender':say('Animación de un bote de papel en Blender','Paper boat animation in Blender'),
    fravity:say('Plataformas y gravedad en Unity','Gravity platformer in Unity')
  };
  const topics={
    'stumble-cars':say('Multijugador con Unity y Photon Quantum','Multiplayer with Unity and Photon Quantum'),
    'rolling-adventure':say('Diseño de niveles y programación en Unity','Unity programming and level design'),
    'bigquery':say('Retención y cohortes con BigQuery','Cohort analysis with BigQuery'),
    'build-launcher':say('Automatización de compilaciones Android e iOS','Android and iOS build automation'),
    'tarkin-rewards':say('Servicios backend y SDK de Unity','Backend services and Unity SDK'),
    'coliseum':say('Liderazgo técnico y multijugador en Unity','Technical leadership and Unity multiplayer')
  };
  const title=item?item.name+' · '+(topics[id]||item.skill||studyTopics[id]||item.tags)+' | Raidel Ross':
    profile?bio.name+' · '+role+' | Madrid':'Raidel Ross · '+role+' | Madrid';
  const desc=item?item.name+' · '+(item.role||item.desc):
    profile?t(bio.copy[0]):say('Portafolio de Raidel Ross Rodríguez, ingeniero de software en Madrid. Aplicaciones web, servicios backend, herramientas 3D y juegos multijugador con TypeScript, C# y Unity.',
    'Raidel Ross Rodríguez, senior software engineer in Madrid. Explore my work on web apps, backend services, 3D tools and multiplayer games with TypeScript, C# and Unity.');
  const url=site+pagePath(id);
  const image=site+(clip?'/media/clips/'+clip+'.webp':item?'/'+(item.media[0]||item.cover||item.illustration).replace(/^\//,''):'/media/portfolio-'+lang+'.png');
  const person={'@type':'Person','@id':site+'/#raidel-ross',name:bio.name,alternateName:'Raidel Ross',
    jobTitle:role,url:site+pagePath('perfil'),sameAs:[bio.link[1]],
    homeLocation:{'@type':'City',name:'Madrid'},knowsAbout:['TypeScript','C#','Node.js','Unity','3D',say('Videojuegos multijugador','Multiplayer games')]};
  const schema={'@context':'https://schema.org','@type':profile?'ProfilePage':item?'WebPage':'CollectionPage',
    name:title,description:desc,url,inLanguage:lang,author:person,
    mainEntity:profile?{'@id':person['@id']}:item?{'@type':'CreativeWork',name:item.name,description:item.desc,
      image,url,contributor:{'@id':person['@id']},keywords:item.tech||item.tags}:
    {'@type':'ItemList',itemListElement:[...home.catalog,...home.lab].map((key,i)=>({'@type':'ListItem',position:i+1,url:site+pagePath(key),name:[...projects,...studies].find(p=>p.id===key).name}))}};
  if(profile)Object.assign(person,{alumniOf:{'@type':'CollegeOrUniversity',name:'Universidad de las Ciencias Informáticas'},worksFor:{'@type':'Organization',name:'Kimia'}});
  if(clip)schema.mainEntity.video={'@type':'VideoObject',name:item.name,description:item.desc,thumbnailUrl:image,
    uploadDate:videoDates[clip],
    contentUrl:site+(fullVideos[clip]?'/media/full/'+encodeURIComponent(fullVideos[clip]):'/media/clips/'+clip+'.mp4')};
  const alternate={en:site+pagePath(id,'en'),es:site+pagePath(id,'es'),'x-default':site+pagePath(id,'en')};
  const meta={description:desc,'og:title':title,'og:description':desc,'og:url':url,'og:type':profile?'profile':'website',
    'og:locale':lang==='es'?'es_ES':'en_US','og:image':image,'og:image:alt':item?.name||bio.name,'og:site_name':'Raidel Ross','twitter:card':'summary_large_image'};
  return {title,url,meta,alternate,schema};
}
function syncHead(id){
  const {title,url,meta,alternate,schema}=pageData(id);
  document.title=title;
  document.querySelector('link[rel="canonical"]').href=url;
  for(const node of document.querySelectorAll('link[hreflang]'))node.href=alternate[node.hreflang];
  for(const node of document.querySelectorAll('meta[data-page]'))node.content=meta[node.dataset.page];
  document.querySelector('#structured').textContent=JSON.stringify(schema);
  for(const node of document.querySelectorAll('[data-lang]'))node.href=pagePath(id,node.dataset.lang);
}
