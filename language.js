'use strict';
const languageKey = 'raidelross.language';
let lang = 'en';
try { if (localStorage.getItem(languageKey)==='es') lang='es'; } catch {}
document.documentElement.lang=lang;
const english={
  "Raidel Ross · Ingeniería de software": "Raidel Ross · Software Engineering",
  "Raidel Ross, inicio": "Raidel Ross, home",
  "Principal": "Main",
  "Experiencia": "Experience",
  "Proyectos": "Projects",
  "Sobre mí": "About",
  "Contacto": "Contact",
  "Madrid, España": "Madrid, Spain",
  "Ingeniero de software sénior": "Senior Software Engineer",
  "Desarrollo aplicaciones web, servicios backend y herramientas 3D. También diseño videojuegos y la infraestructura que los conecta.": "I build web apps, backend services and 3D tools. I also design games and the infrastructure that connects their players.",
  "Ver proyectos": "View projects",
  "Mi trayectoria": "My experience",
  "Vídeos de proyectos": "Project videos",
  "Conducción 3D": "3D driving",
  "Lab · Plataformas": "Lab · Platformer",
  "Pausar carrusel de experiencia": "Pause experience slideshow",
  "Reproducir carrusel de experiencia": "Play experience slideshow",
  "Anterior en Experiencia": "Previous experience slide",
  "Siguiente en Experiencia": "Next experience slide",
  "Pausar portada": "Pause slideshow",
  "Reproducir portada": "Play slideshow",
  "Área anterior": "Previous slide",
  "Área siguiente": "Next slide",
  "Etapas profesionales": "Career highlights",
  "Estudios y prototipos": "Studies and prototypes",
  "Pausar vídeos": "Pause videos",
  "Reproducir vídeos": "Play videos",
  "Reproducir": "Play",
  "Todos los proyectos": "All projects",
  "Buscar proyectos": "Search projects",
  "Proyecto o tecnología": "Project or technology",
  "Filtrar proyectos": "Filter projects",
  "Contacto · Madrid, España": "Contact · Madrid, Spain",
  "Hablemos": "Let’s talk",
  "Contactar por LinkedIn": "Get in touch on LinkedIn",
  "Volver arriba ↑": "Back to top ↑",
  "Cerrar ficha": "Close details",
  "Idioma": "Language",
  "Menú": "Menu",
  "Backend y SDK": "Backend & SDK",
  "Visualización 3D": "3D visualization",
  "Multijugador": "Multiplayer",
  "Automatización": "Automation",
  "Análisis de datos": "Data analysis",
  "Diseño de niveles": "Level design",
  "Liderazgo técnico": "Technical leadership",
  "Ilustración conceptual": "Concept illustration",
  "Portada original": "Original artwork",
  "Vídeo": "Video",
  "Captura": "Screenshot",
  "Ilustración": "Illustration",
  "Todos": "All",
  "Herramientas": "Tools",
  "Datos": "Data",
  "Videojuegos": "Games",
  "Quitar filtro de empresa": "Remove company filter",
  "No hay coincidencias.": "No results found.",
  "Limpiar filtros": "Clear filters",
  "Ver proyecto": "View project",
  "Ampliar imagen": "Enlarge image",
  "Reducir imagen": "Zoom out",
  "Contenido del proyecto": "Project media",
  "Capturas": "Screenshots",
  "Imagen anterior": "Previous image",
  "Imagen siguiente": "Next image",
  "Ver en Google Play": "View on Google Play",
  "Ver en Steam": "View on Steam",
  "Ver en Videojuegos Cuba": "View on Videojuegos Cuba",
  "Vídeos de terceros publicados por Canal Habana y Javier Cordovés.": "Third-party videos by Canal Habana and Javier Cordovés.",
  "Analítica de producto": "Product Analytics",
  "Herramienta interna": "Internal tool",
  "Independiente": "Independent",
  "Juego independiente": "Independent game",
  "Unity · C# · PC y consola": "Unity · C# · PC and console",
  "Unity · C# · Android y escritorio": "Unity · C# · Android and desktop",
  "Unity · Móvil": "Unity · Mobile",
  "Web · Clasificación": "Web · Leaderboard",
  "Web · Servicios de juego": "Web · Game services",
  "Cliente · Integración de servicios": "Client · Service integration",
  "Diseño y programación": "Design and programming",
  "Tráiler": "Trailer",
  "Avance": "Teaser",
  "Segundo tráiler": "Second trailer",
  "Tráiler alternativo": "Alternate trailer",
  "Recorrido de un nivel": "Level walkthrough",
  "Avance de Halloween": "Halloween teaser",
  "Partida en Parsec": "Gameplay on Parsec",
  "Reportaje · Canal Habana": "Feature · Canal Habana",
  "Vídeo · Javier Cordovés": "Video · Javier Cordovés",
  "Piezas y esculturas": "Pieces and sculptures",
  "Partida": "Gameplay",
  "Anuncio": "Promo",
  "Perfil · Madrid, España": "Profile · Madrid, Spain",
  "Soy ingeniero en Ciencias Informáticas por la Universidad de las Ciencias Informáticas de La Habana. Desarrollo aplicaciones web, servicios backend y herramientas interactivas con TypeScript, C# y Unity.": "I earned my degree in Computer Science Engineering at the University of Informatics Sciences in Havana. I build web apps, backend services and interactive tools with TypeScript, C# and Unity.",
  "En Vertex lideré el desarrollo de Coliseum. En paralelo cofundé Jumit Games, donde creamos Rolling Adventure. Desde 2022 formo parte de Kimia.": "I led development on Coliseum at Vertex. Around the same time I co-founded Jumit Games, where we created Rolling Adventure. I joined Kimia in 2022.",
  "Proyectos propios": "Personal projects",
  "Ingeniero de software": "Software Engineer",
  "Cofundador y desarrollador": "Co-founder and developer",
  "Desarrollador y líder técnico": "Developer and technical lead",
  "Desarrollo independiente": "Independent development",
  "2022 — Actualidad": "2022 — Present",
  "Bote": "Paper Boat",
  "Blender · Render 3D": "Blender · 3D render",
  "Unity · Jugabilidad": "Unity · Gameplay",
  "Unreal Engine · Tiempo real": "Unreal Engine · Real time",
  "Prototipo jugable": "Playable prototype",
  "Gelatin en Android": "Gelatin on Android",
  "Desarrollo servicios web y un SDK de recompensas para varios juegos. También trabajo en la simulación multijugador y en las herramientas que usamos para crear niveles.": "I build web services and a rewards SDK shared by several games. I also work on multiplayer simulation and the tools we use to design levels.",
  "Cofundé el estudio y participé en Rolling Adventure desde la idea inicial hasta su publicación. Diseñé niveles y trabajé en la arquitectura y la programación del juego para PC y consola.": "I co-founded the studio and helped take Rolling Adventure from the original idea to release. I designed levels and worked on the game’s architecture and programming for PC and console.",
  "Lideré el desarrollo de Coliseum. En el mismo estudio trabajé en juegos educativos y en una herramienta que conecta un modelo 3D de un edificio con su base de datos.": "I led development on Coliseum. At Vertex I also worked on educational games and a tool connecting a 3D building model to its database.",
  "Cofundé Jumit Games, el estudio donde creamos Rolling Adventure. También desarrollé las carreras multijugador de Motor Blaze y diseñé niveles para Just Move It.": "I co-founded Jumit Games, where we created Rolling Adventure. I also developed multiplayer racing for Motor Blaze and designed levels for Just Move It.",
  "Un bote de papel recorre un arroyo. Trabajé la cámara, la iluminación y la estela para que se perciba el movimiento del agua.": "A paper boat travels down a stream. I worked on the camera, lighting and wake to bring out the motion of the water.",
  "Un juego de plataformas en el que cambiar de dirección en el momento justo permite sortear los obstáculos. Diseñé los niveles y trabajé en la programación y los gráficos.": "A platformer where a change of direction at just the right moment lets you dodge obstacles. I designed levels and worked on programming and graphics.",
  "Estudio en Unreal Engine. La cámara sigue una lancha a ras del agua y se eleva para mostrar su recorrido entre las rocas.": "An Unreal Engine study. The camera follows a motorboat at water level, then rises to reveal its path through the rocks.",
  "Adapté el método de Soft Matter a Unity y optimicé la simulación para móviles Android de gama media-baja.": "I adapted the Soft Matter approach to Unity and optimized the simulation for lower mid-range Android phones."
};
const englishProjects={
  "tarkin-rewards": [
    "Web platform · Backend · SDK",
    "Players complete challenges in one game and check their balance in a separate app. Their account, challenges and rewards need to stay in sync.",
    "I developed the shared services, web administration tools and Unity SDK that connects games to the platform.",
    [
      "Unity SDK",
      "Rewards API",
      "App and web dashboard"
    ]
  ],
  "stumble-cars": [
    "Multiplayer · Client and server",
    "Before the first car moves, players need to find a match, join a session and agree on how every collision will play out.",
    "I led technical development and worked on the Unity client, matchmaking, Photon Quantum integration, and match and tournament services. I also helped ship the game on Android and iOS.",
    [
      "Unity client",
      "Matchmaking",
      "Races and tournaments"
    ]
  ],
  "grhs3d": [
    "3D visualization · Resource management",
    "GRHS3D lets people explore a building in 3D and look up the resources in each room.",
    "I connected the Unity 3D view to PHP services and the data stored in PostgreSQL.",
    [
      "3D view in Unity",
      "PHP services",
      "PostgreSQL"
    ]
  ],
  "rolling-adventure": [
    "Level design · Programming",
    "In this platformer, you drive a car. How far you jump depends on how much speed you build up on the ramp.",
    "I co-founded Jumit Games and worked on the original concept, level design, architecture and programming. Rolling Adventure launched on Steam in August 2021, where I am credited for design and development."
  ],
  "build-launcher": [
    "Desktop · Mobile build automation",
    "A Windows app lets the team request Android and iOS builds and track them in a shared queue.",
    "The system coordinates a Git queue with build machines. Gradle and Xcode produce the builds, and validation checks prepare them for delivery to Google Play and App Store Connect.",
    [
      "Windows request",
      "Git queue",
      "Build and delivery"
    ]
  ],
  "bigquery": [
    "Data · Retention and cohorts",
    "How many people come back to an app after their first day? This tool groups users by signup date to compare retention over time.",
    "BigQuery queries calculate retention and revenue for each cohort. The tool estimates query costs before extraction and stores results locally for reuse.",
    [
      "SQL queries",
      "Python extraction",
      "Cohort analysis"
    ]
  ],
  "coliseum": [
    "Technical leadership · Multiplayer",
    "The same character can defend a base with a team, enter a free-for-all or play a cooperative campaign over a local network. Each mode has different win conditions.",
    "I led development and architecture at Vertex. I worked on multiplayer modes, real-time combat, character progression and rankings."
  ],
  "playverse": [
    "Virtual world · Minigames",
    "A collection of minigames in Decentraland with a shared leaderboard.",
    "I developed the client and server in TypeScript and worked on integrating scores across games."
  ],
  "rumble-racers": [
    "3D driving · Traffic",
    "A city filled with traffic, rivals, jumps and missions. Players can switch vehicles in the garage before heading out.",
    "I worked on vehicle controls, driving effects, traffic logic and loading sections of the environment based on the player’s location."
  ],
  "ultimate-distance-challenge": [
    "Web game · Competitions",
    "In this football game, each attempt adds distance to the player’s score in a competition.",
    "I adapted the mechanics of Flying Santa to football and worked on the competition schedule and leaderboard."
  ],
  "motor-blaze": [
    "Multiplayer · Adventure",
    "Players can race on illuminated tracks or tackle the levels solo.",
    "I developed multiplayer and a single-player adventure with 18 levels. This was one of my early independent games."
  ],
  "arrow-path": [
    "Level generation",
    "Each arrow has a fixed exit direction. The board’s outline and the surrounding pieces determine which arrows can move first.",
    "I worked on generating levels from images, identifying regions and contours, and determining when a piece is blocked or free to move."
  ],
  "rock-block-saga": [
    "Board logic · Scoring",
    "The available pieces determine whether players can finish a line or need to save space for their next move.",
    "I worked on valid placement checks, piece selection based on board state, scoring and combos."
  ],
  "mahjong-triple-zen": [
    "Level editor · Puzzles",
    "Removing a tile reveals the ones underneath. Selected tiles collect in a tray with limited space.",
    "I worked on dependencies between layers, the board editor and tray management."
  ],
  "word-quest": [
    "Crosswords · Interaction",
    "Players swipe through letters to solve a crossword. A valid word can fill the grid or earn a bonus.",
    "I built the letter selector and worked on crossword generation, bonus words and hints."
  ],
  "fruit-match-fusion": [
    "Board generation",
    "Each move changes which pieces are accessible. Testing a level means accounting for both move order and tray capacity.",
    "I used a 3D board representation and a dependency graph to generate and test solutions."
  ],
  "triple-solitaire-fusion": [
    "Cards · Level logic",
    "Players collect sets of three cards to reveal new options underneath.",
    "I worked on matching rules, how the game represents the deck and board, and replaying solutions to validate levels."
  ],
  "relax-tap-puzzle": [
    "Puzzles · Image processing",
    "An illustration becomes a puzzle of directional pieces. Gaps, boundaries and image density change the path through the level.",
    "I worked on converting images into grids, finding connected regions and handling interactions with blocked pieces."
  ],
  "word-search": [
    "Word placement",
    "A word search grid needs to fit every word in the level and recognize the path a player traces.",
    "I worked on word placement, selection feedback, themes and difficulty settings."
  ],
  "flying-santa": [
    "Web game · Leaderboard",
    "A holiday distance game where players compete for a personal best.",
    "I worked on the web game, the server that records scores and the leaderboard. Its mechanics later inspired Ultimate Distance Challenge!"
  ],
  "piramide-mental": [
    "Educational game",
    "An educational adventure that combines dialogue, characters and challenges.",
    "I finished the client and connected it to Rivendel’s server."
  ],
  "numeric-chaos": [
    "Educational game · Design",
    "An educational game where players interact with numbers as characters.",
    "I worked on the design and implementation at Vertex."
  ],
  "soldier": [
    "Top-down view · Touch controls",
    "An action prototype with a top-down camera.",
    "I worked on the touch controls for moving the character through the environment."
  ],
  "just-move-it": [
    "Puzzles · Level design",
    "A puzzle game about sliding pieces across a grid.",
    "I designed levels and worked on puzzle logic and the leaderboard."
  ]
};
const t = s => lang==='en' && Object.hasOwn(english,s) ? english[s] : s;
const say = (es,en) => lang==='es'?es:en;
let projects, jobs, studies;
function translate() {
  document.documentElement.lang=lang;
  document.title=t('Raidel Ross · Ingeniería de software');
  document.querySelectorAll('[data-copy]').forEach(n=>n.textContent=t(n.dataset.copy));
  for (const attr of ['aria-label','placeholder','alt']) {
    document.querySelectorAll('[data-'+attr+']').forEach(n=>n.setAttribute(attr,t(n.getAttribute('data-'+attr))));
  }
  document.querySelectorAll('[data-lang]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.lang===lang)));
  projects=sourceProjects.map(p=>{
    if(lang==='es')return p;
    const [skill,desc,role,flow]=englishProjects[p.id];
    return {...p,name:t(p.name),studio:t(p.studio),tech:t(p.tech),skill,desc,role,flow,
      source:p.source?.replace('hl=es','hl=en'),videos:p.videos.map(v=>({...v,title:t(v.title)})),
      clips:p.clips?.map(([id,title])=>[id,t(title)])};
  });
  jobs=Object.fromEntries(Object.entries(sourceJobs).map(([id,j])=>[id,{...j,name:t(j.name),title:t(j.title),role:t(j.role),date:t(j.date),copy:t(j.copy)}]));
  studies=sourceStudies.map(s=>({...s,name:t(s.name),tags:t(s.tags),desc:t(s.desc)}));
}
