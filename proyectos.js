// La portada, Lab y el catálogo tienen un orden independiente de Experiencia.
const home = {
  "hero": [
    ["rolling-adventure", "Diseño de niveles"],
    ["stumble-cars", "Multijugador"],
    ["coliseum", "Liderazgo técnico", "coliseum-android"],
    ["rumble-racers", "Conducción 3D"],
    ["fravity", "Lab · Plataformas"]
  ],
  "lab": [
    "bote-blender",
    "fravity",
    "arroyo",
    "gelatin"
  ],
  "catalog": [
    "stumble-cars",
    "rolling-adventure",
    "tarkin-rewards",
    "coliseum",
    "rumble-racers",
    "build-launcher",
    "bigquery",
    "playverse",
    "arrow-path",
    "fruit-match-fusion",
    "mahjong-triple-zen",
    "relax-tap-puzzle",
    "rock-block-saga",
    "triple-solitaire-fusion",
    "word-quest",
    "word-search",
    "ultimate-distance-challenge",
    "flying-santa",
    "motor-blaze",
    "just-move-it",
    "soldier",
    "numeric-chaos",
    "piramide-mental",
    "grhs3d"
  ]
};

const sourceStudies = [
  {
    "id": "bote-blender",
    "name": "Bote",
    "tags": "Blender · Render 3D",
    "clip": "blender",
    "ratio": "9/16",
    "desc": "Un bote de papel recorre un arroyo. Trabajé la cámara, la iluminación y la estela para que se perciba el movimiento del agua."
  },
  {
    "id": "fravity",
    "name": "Fravity",
    "tags": "Unity · Jugabilidad",
    "clip": "fravity",
    "ratio": "16/9",
    "desc": "Un juego de plataformas en el que cambiar de dirección en el momento justo permite sortear los obstáculos. Diseñé los niveles y trabajé en la programación y los gráficos."
  },
  {
    "id": "arroyo",
    "name": "Arroyo",
    "tags": "Unreal Engine · Tiempo real",
    "clip": "arroyo",
    "ratio": "5/3",
    "desc": "Estudio en Unreal Engine. La cámara sigue una lancha a ras del agua y se eleva para mostrar su recorrido entre las rocas."
  },
  {
    "id": "gelatin",
    "name": "Gelatin",
    "tags": "Unity · Android",
    "clip": "gelatin-lab",
    "ratio": "1/2",
    "desc": "Adapté el método de Soft Matter a Unity y optimicé la simulación para móviles Android de gama media-baja.",
    "link": [
      "Soft Matter · @scottstts",
      "https://github.com/scottstts/Jelly-Baby/blob/e706e08009ab14742c083ad6dc8badefbe1ac9c8/refs/jelly-webgpu.html"
    ]
  }
];

const sourceProjects = [
  {
    "id": "tarkin-rewards",
    "name": "Tarkin Rewards",
    "studio": "Tarkin Studios",
    "skill": "Plataforma web · Backend · SDK",
    "tech": "TypeScript · Node.js · Firebase · Unity · C#",
    "cover": "media/tarkin-rewards/portada.webp",
    "media": [
      "media/tarkin-rewards/01.webp",
      "media/tarkin-rewards/02.webp",
      "media/tarkin-rewards/03.webp",
      "media/tarkin-rewards/04.webp",
      "media/tarkin-rewards/05.webp"
    ],
    "source": "https://play.google.com/store/apps/details?id=com.leaploot&hl=es&gl=ES",
    "desc": "Un jugador completa un reto en un juego y consulta su saldo en otra aplicación. La cuenta, los retos y las recompensas tienen que mantenerse sincronizados entre ambos.",
    "role": "Desarrollé servicios compartidos, herramientas web de administración y el SDK de Unity que permite a los juegos integrar la plataforma.",
    "videos": [],
    "job": "kimia",
    "tags": [
      "Backend",
      "Web",
      "SDK",
      "Herramientas"
    ],
    "flow": [
      "SDK de Unity",
      "API de recompensas",
      "App y panel web"
    ]
  },
  {
    "id": "stumble-cars",
    "clips": [["stumble-cars", "Tráiler"]],
    "name": "Stumble Cars",
    "studio": "Tarkin Studios",
    "skill": "Multijugador · Cliente y servidor",
    "tech": "Unity · C# · Photon Quantum · TypeScript · Node.js",
    "cover": "media/stumble-cars/portada.webp",
    "media": [
      "media/stumble-cars/portada.webp",
      "media/stumble-cars/02.webp",
      "media/stumble-cars/03.webp",
      "media/stumble-cars/04.webp",
      "media/stumble-cars/05.webp",
      "media/stumble-cars/06.webp",
      "media/stumble-cars/07.webp",
      "media/stumble-cars/08.webp",
      "media/stumble-cars/09.webp",
      "media/stumble-cars/10.webp",
      "media/stumble-cars/11.webp"
    ],
    "source": "https://play.google.com/store/apps/details?id=com.tarkinstudios.stumble.cars.multiplayer.race&hl=es&gl=ES",
    "desc": "Una carrera empieza antes de que se mueva el primer coche. Hay que reunir a los jugadores, preparar la sesión y acordar cómo se simulará cada choque.",
    "role": "Lideré el desarrollo técnico del juego. Trabajé en el cliente de Unity, el emparejamiento, la integración de Photon Quantum y los servicios de partidas y torneos. También participé en la publicación para Android e iOS.",
    "videos": [
      {
        "title": "Tráiler",
        "duration": "0:29",
        "url": "https://www.youtube.com/watch?v=RviYn4ivfS0"
      }
    ],
    "job": "kimia",
    "tags": [
      "Videojuegos",
      "Backend",
      "3D"
    ],
    "flow": [
      "Cliente en Unity",
      "Emparejamiento",
      "Partidas y torneos"
    ]
  },
  {
    "id": "grhs3d",
    "name": "GRHS3D",
    "studio": "Vertex",
    "skill": "Visualización 3D · Gestión de recursos",
    "tech": "Unity · PHP · PostgreSQL",
    "cover": "media/grhs3d/portada.webp",
    "media": [
      "media/grhs3d/portada.webp",
      "media/grhs3d/02.webp"
    ],
    "source": null,
    "desc": "Para encontrar un recurso dentro de un edificio, se puede partir del espacio donde está ubicado. GRHS3D permite explorar ese espacio y consultar los datos asociados.",
    "role": "Trabajé en la integración de la vista 3D de Unity con los servicios PHP y la información almacenada en PostgreSQL.",
    "videos": [],
    "job": "vertex",
    "tags": [
      "3D",
      "Backend",
      "Herramientas"
    ],
    "flow": [
      "Vista 3D en Unity",
      "Servicios PHP",
      "PostgreSQL"
    ]
  },
  {
    "id": "rolling-adventure",
    "name": "Rolling Adventure",
    "studio": "Jumit Games",
    "skill": "Diseño de niveles · Programación",
    "tech": "Unity · C# · PC y consola",
    "cover": "media/rolling-adventure/portada.webp",
    "media": [
      "media/rolling-adventure/portada.webp",
      "media/rolling-adventure/02.webp",
      "media/rolling-adventure/03.webp",
      "media/rolling-adventure/04.webp",
      "media/rolling-adventure/05.webp",
      "media/rolling-adventure/06.webp",
      "media/rolling-adventure/07.webp",
      "media/rolling-adventure/08.webp",
      "media/rolling-adventure/09.webp",
      "media/rolling-adventure/10.webp",
      "media/rolling-adventure/11.webp"
    ],
    "source": "https://store.steampowered.com/app/1362650/Rolling_Adventure/",
    "desc": "En Rolling Adventure, el personaje de un juego de plataformas es un coche. El salto empieza en la rampa anterior, cuando el jugador decide cuánto acelerar.",
    "role": "Cofundé Jumit Games y participé en la idea original, el diseño de niveles, la arquitectura y la programación. El juego se publicó en Steam en agosto de 2021. Allí figuro en los créditos de diseño y desarrollo.",
    "videos": [
      {
        "title": "Tráiler",
        "duration": "0:15",
        "url": "https://www.youtube.com/watch?v=VCCDd5rd0e4"
      },
      {
        "title": "Avance",
        "duration": "0:31",
        "url": "https://www.youtube.com/watch?v=UAnlwJIpgco"
      },
      {
        "title": "Recorrido de un nivel",
        "duration": "0:45",
        "url": "https://www.youtube.com/watch?v=tYo9YbJoiQ8"
      },
      {
        "title": "Avance de Halloween",
        "duration": "0:16",
        "url": "https://www.youtube.com/watch?v=O2eWj1fkTeQ"
      },
      {
        "title": "Partida en Parsec",
        "duration": "50:44",
        "url": "https://www.youtube.com/watch?v=sm0bkQVd65A"
      }
    ],
    "job": "jumit",
    "tags": [
      "Videojuegos",
      "3D"
    ],
    "clips": [
      [
        "rolling-adventure",
        "Tráiler"
      ],
      [
        "rolling-level",
        "Partida"
      ],
      [
        "avance",
        "Avance"
      ]
    ]
  },
  {
    "id": "build-launcher",
    "name": "Build Launcher",
    "skill": "Escritorio · Automatización móvil",
    "tech": "C# · .NET · WPF · Git · Bitbucket Pipelines",
    "tags": [
      "Herramientas",
      "Automatización"
    ],
    "art": "build",
    "desc": "Una aplicación de Windows permite solicitar compilaciones de Android e iOS y seguir su paso por una cola compartida.",
    "role": "El proceso coordina la cola en Git con los equipos de compilación. Gradle y Xcode generan las versiones móviles y las validaciones preparan la entrega a Google Play y App Store Connect.",
    "flow": [
      "Solicitud en Windows",
      "Cola en Git",
      "Compilación y entrega"
    ],
    "studio": "Herramienta interna",
    "job": null,
    "media": [],
    "videos": [],
    "source": null,
    "illustration": "media/ilustraciones/build.webp"
  },
  {
    "id": "bigquery",
    "name": "Analítica de producto",
    "skill": "Datos · Retención y cohortes",
    "tech": "BigQuery · SQL · Python · SQLite",
    "tags": [
      "Datos",
      "Herramientas",
      "Automatización"
    ],
    "art": "datos",
    "desc": "¿Cuántas personas vuelven a una aplicación después del primer día? Esta herramienta agrupa a los usuarios según su fecha de incorporación para comparar cómo evoluciona la retención.",
    "role": "Las consultas en BigQuery calculan la retención y los ingresos por cohorte. Antes de extraer datos se estima el coste de la consulta. Los resultados se guardan en local para reutilizarlos en otros análisis.",
    "flow": [
      "Consultas SQL",
      "Extracción con Python",
      "Análisis por cohortes"
    ],
    "studio": "Herramienta interna",
    "job": null,
    "media": [],
    "videos": [],
    "source": null,
    "illustration": "media/ilustraciones/datos.webp"
  },
  {
    "id": "coliseum",
    "name": "Coliseum",
    "studio": "Vertex · ICAIC",
    "skill": "Liderazgo técnico · Multijugador",
    "tech": "Unity · C# · Android y escritorio",
    "cover": "media/coliseum/logo.webp",
    "media": [
      "media/coliseum/logo.webp",
      "media/coliseum/gladius.jpg",
      "media/coliseum/portada.webp",
      "media/coliseum/02.webp",
      "media/coliseum/03.webp",
      "media/coliseum/04.webp",
      "media/coliseum/05.webp"
    ],
    "source": "https://www.videojuegoscuba.org/productos/vertex-icaic-coliseum/",
    "desc": "Un mismo personaje puede defender una base en equipo, competir contra todos o avanzar en una campaña cooperativa por red local. Cada modo tiene sus propias reglas de victoria.",
    "role": "Lideré el desarrollo y la arquitectura del juego en Vertex. Trabajé en los modos multijugador, con combate en tiempo real, progresión de personajes y clasificación.",
    "videos": [
      {
        "title": "Reportaje · Canal Habana",
        "url": "https://www.youtube.com/watch?v=5SZjMeH6aRk"
      },
      {
        "title": "Vídeo · Javier Cordovés",
        "url": "https://www.youtube.com/watch?v=qT3-nVHgwNg"
      }
    ],
    "job": "vertex",
    "tags": [
      "Videojuegos",
      "3D"
    ],
    "clips": [
      [
        "coliseum-spot",
        "Anuncio"
      ],
      [
        "coliseum-android",
        "Partida"
      ]
    ]
  },
  {
    "id": "playverse",
    "name": "Playverse",
    "studio": "Tarkin Studios",
    "skill": "Mundo virtual · Minijuegos",
    "tech": "TypeScript · Decentraland",
    "cover": "media/playverse/portada.webp",
    "media": [
      "media/playverse/portada.webp",
      "media/playverse/02.webp"
    ],
    "source": null,
    "desc": "Una experiencia de minijuegos en Decentraland con una clasificación compartida.",
    "role": "Desarrollé el cliente y el servidor en TypeScript y trabajé en la integración de las puntuaciones.",
    "videos": [],
    "job": "kimia",
    "tags": [
      "Web",
      "Backend",
      "3D",
      "Videojuegos"
    ]
  },
  {
    "id": "rumble-racers",
    "clips": [["rumble-racers", "Tráiler"], ["rumble-city", "Segundo tráiler"]],
    "name": "Rumble Racers",
    "studio": "Tarkin Studios",
    "skill": "Conducción 3D · Tráfico",
    "tech": "Unity · Móvil",
    "cover": "media/rumble-racers/portada.webp",
    "media": [
      "media/rumble-racers/01.webp",
      "media/rumble-racers/02.webp",
      "media/rumble-racers/03.webp",
      "media/rumble-racers/04.webp",
      "media/rumble-racers/05.webp",
      "media/rumble-racers/06.webp",
      "media/rumble-racers/07.webp",
      "media/rumble-racers/08.webp"
    ],
    "source": "https://play.google.com/store/apps/details?id=com.tarkinstudios.rumble_racers&hl=es&gl=ES",
    "desc": "La ciudad combina tráfico, rivales, saltos y misiones. El garaje permite cambiar de vehículo antes de salir a conducir.",
    "role": "Trabajé en el control de los coches, los efectos de conducción y la lógica de tráfico. También en el montaje de escenarios por zonas, en función de la posición del jugador.",
    "videos": [
      {
        "title": "Tráiler",
        "duration": "0:29",
        "url": "https://www.youtube.com/watch?v=6Xu-N3c_yno"
      },
      {
        "title": "Segundo tráiler",
        "duration": "0:31",
        "url": "https://www.youtube.com/watch?v=GweXDDb3hQA"
      }
    ],
    "job": "kimia",
    "tags": [
      "Videojuegos",
      "3D"
    ]
  },
  {
    "id": "ultimate-distance-challenge",
    "name": "Ultimate Distance Challenge!",
    "studio": "Tarkin Studios · Real Madrid",
    "skill": "Juego web · Competiciones",
    "tech": "Web · Clasificación",
    "cover": "media/ultimate-distance-challenge/portada.webp",
    "media": [
      "media/ultimate-distance-challenge/portada.webp",
      "media/ultimate-distance-challenge/02.webp",
      "media/ultimate-distance-challenge/03.webp"
    ],
    "source": null,
    "desc": "En este juego de fútbol, cada intento aporta una distancia a la clasificación de la competición.",
    "role": "Adapté la mecánica de Flying Santa al fútbol y trabajé en el calendario de competiciones y el sistema de clasificación.",
    "videos": [],
    "job": "kimia",
    "tags": [
      "Videojuegos",
      "Web",
      "Backend"
    ]
  },
  {
    "id": "motor-blaze",
    "name": "Motor Blaze",
    "studio": "Proyecto propio",
    "skill": "Multijugador · Aventura",
    "tech": "Juego propio",
    "cover": "media/motor-blaze/partida.webp",
    "media": [
      "media/motor-blaze/partida.webp",
      "media/motor-blaze/portada.webp",
      "media/motor-blaze/02.webp",
      "media/motor-blaze/03.webp"
    ],
    "source": null,
    "desc": "Carreras en circuitos luminosos, con una modalidad para competir y otra para recorrer los niveles en solitario.",
    "role": "Desarrollé el multijugador y una aventura individual de 18 niveles. Fue uno de mis primeros juegos propios.",
    "videos": [],
    "job": "indie",
    "tags": [
      "Videojuegos"
    ],
    "clips": [
      [
        "motor-blaze",
        "Partida"
      ]
    ]
  },
  {
    "id": "arrow-path",
    "clips": [["arrow-path", "Tráiler"]],
    "name": "Arrow Path",
    "studio": "Tarkin Studios",
    "skill": "Generación de niveles",
    "tech": "Unity · Móvil",
    "cover": "media/arrow-path/portada.webp",
    "media": [
      "media/arrow-path/01.webp",
      "media/arrow-path/02.webp",
      "media/arrow-path/03.webp",
      "media/arrow-path/04.webp",
      "media/arrow-path/05.webp",
      "media/arrow-path/06.webp",
      "media/arrow-path/07.webp"
    ],
    "source": "https://play.google.com/store/apps/details?id=com.tarkinstudios.arrowpuzzle&hl=es&gl=ES",
    "desc": "Cada flecha tiene una dirección de salida y otras piezas pueden bloquearle el paso. La silueta del tablero condiciona el orden en que se pueden liberar.",
    "role": "Trabajé en la generación de niveles a partir de imágenes, el cálculo de regiones y contornos, y los estados de bloqueo y liberación de cada pieza.",
    "videos": [
      {
        "title": "Tráiler",
        "duration": "0:40",
        "url": "https://www.youtube.com/watch?v=JShsUqiHeaQ"
      }
    ],
    "job": "kimia",
    "tags": [
      "Videojuegos"
    ]
  },
  {
    "id": "rock-block-saga",
    "clips": [["rock-block-saga", "Tráiler"]],
    "name": "Rock Block Saga",
    "studio": "Tarkin Studios",
    "skill": "Lógica de tablero · Puntuación",
    "tech": "Unity · Móvil",
    "cover": "media/rock-block-saga/portada.webp",
    "media": [
      "media/rock-block-saga/01.webp",
      "media/rock-block-saga/02.webp",
      "media/rock-block-saga/03.webp",
      "media/rock-block-saga/04.webp",
      "media/rock-block-saga/05.webp",
      "media/rock-block-saga/06.webp",
      "media/rock-block-saga/07.webp",
      "media/rock-block-saga/08.webp",
      "media/rock-block-saga/09.webp",
      "media/rock-block-saga/10.png"
    ],
    "source": "https://play.google.com/store/apps/details?id=com.tarkinstudios.game.loop&hl=es&gl=ES",
    "desc": "Las piezas disponibles determinan si el jugador podrá completar una línea o tendrá que reservar espacio para la siguiente jugada.",
    "role": "Trabajé en el cálculo de colocaciones, la selección de piezas según el estado del tablero y los sistemas de puntuación y combos.",
    "videos": [
      {
        "title": "Piezas y esculturas",
        "duration": "0:21",
        "url": "https://www.youtube.com/watch?v=rIVnF7QhDDQ"
      },
      {
        "title": "Tráiler",
        "duration": "0:20",
        "url": "https://www.youtube.com/watch?v=R3YNJopRrRA"
      }
    ],
    "job": "kimia",
    "tags": [
      "Videojuegos"
    ]
  },
  {
    "id": "mahjong-triple-zen",
    "clips": [["mahjong-triple-zen", "Tráiler"]],
    "name": "Mahjong Triple Zen",
    "studio": "Tarkin Studios",
    "skill": "Editor de niveles · Puzles",
    "tech": "Unity · Móvil",
    "cover": "media/mahjong-triple-zen/portada.webp",
    "media": [
      "media/mahjong-triple-zen/01.webp",
      "media/mahjong-triple-zen/02.webp",
      "media/mahjong-triple-zen/03.webp",
      "media/mahjong-triple-zen/04.webp",
      "media/mahjong-triple-zen/05.webp",
      "media/mahjong-triple-zen/06.webp",
      "media/mahjong-triple-zen/07.webp",
      "media/mahjong-triple-zen/08.webp"
    ],
    "source": "https://play.google.com/store/apps/details?id=com.tarkinstudios.game.mahjongtriplezen&hl=es&gl=ES",
    "desc": "Al retirar una ficha se descubren otras. Las piezas seleccionadas se acumulan en una bandeja con espacio limitado.",
    "role": "Trabajé en las dependencias entre capas, el editor de tableros y la gestión de la bandeja.",
    "videos": [
      {
        "title": "Tráiler",
        "duration": "0:20",
        "url": "https://www.youtube.com/watch?v=rZW8DlqxOGE"
      }
    ],
    "job": "kimia",
    "tags": [
      "Videojuegos",
      "Herramientas"
    ]
  },
  {
    "id": "word-quest",
    "clips": [["word-quest", "Tráiler"]],
    "name": "Word Quest",
    "studio": "Tarkin Studios",
    "skill": "Crucigramas · Interacción",
    "tech": "Unity · Móvil",
    "cover": "media/word-quest/portada.webp",
    "media": [
      "media/word-quest/01.webp",
      "media/word-quest/02.webp",
      "media/word-quest/03.webp",
      "media/word-quest/04.webp",
      "media/word-quest/05.webp",
      "media/word-quest/06.webp",
      "media/word-quest/07.webp",
      "media/word-quest/08.webp",
      "media/word-quest/09.webp"
    ],
    "source": "https://play.google.com/store/apps/details?id=com.tarkinstudios.word.quest&hl=es&gl=ES",
    "desc": "El jugador une letras con el dedo para resolver un crucigrama. Una palabra válida puede completar el tablero o contar como palabra extra.",
    "role": "Desarrollé el selector de letras y trabajé en la generación de crucigramas, la gestión de palabras adicionales y las ayudas.",
    "videos": [
      {
        "title": "Tráiler",
        "duration": "0:30",
        "url": "https://www.youtube.com/watch?v=UQPv1Tkr8nA"
      }
    ],
    "job": "kimia",
    "tags": [
      "Videojuegos"
    ]
  },
  {
    "id": "fruit-match-fusion",
    "clips": [["fruit-match-fusion", "Tráiler"]],
    "name": "Fruit Match Fusion",
    "studio": "Tarkin Studios",
    "skill": "Generación de tableros",
    "tech": "Unity · Móvil",
    "cover": "media/fruit-match-fusion/portada.webp",
    "media": [
      "media/fruit-match-fusion/01.webp",
      "media/fruit-match-fusion/02.webp",
      "media/fruit-match-fusion/03.webp",
      "media/fruit-match-fusion/04.webp",
      "media/fruit-match-fusion/05.webp",
      "media/fruit-match-fusion/06.webp",
      "media/fruit-match-fusion/07.webp",
      "media/fruit-match-fusion/08.webp"
    ],
    "source": "https://play.google.com/store/apps/details?id=com.tarkinstudios.game.fruitmatchfusion&hl=es&gl=ES",
    "desc": "Cada selección cambia el conjunto de piezas accesibles. Para comprobar un nivel hay que tener en cuenta el orden de las jugadas y la capacidad de la bandeja.",
    "role": "Trabajé con una representación tridimensional del tablero y un grafo de dependencias entre piezas para generar y probar soluciones.",
    "videos": [
      {
        "title": "Tráiler",
        "duration": "0:20",
        "url": "https://www.youtube.com/watch?v=V40C1Sq6vJQ"
      },
      {
        "title": "Tráiler alternativo",
        "duration": "0:20",
        "url": "https://www.youtube.com/watch?v=Dx0s_P67B88"
      }
    ],
    "job": "kimia",
    "tags": [
      "Videojuegos"
    ]
  },
  {
    "id": "triple-solitaire-fusion",
    "clips": [["triple-solitaire-fusion", "Tráiler"]],
    "name": "Triple Solitaire Fusion",
    "studio": "Tarkin Studios",
    "skill": "Cartas · Lógica de niveles",
    "tech": "Unity · Móvil",
    "cover": "media/triple-solitaire-fusion/portada.webp",
    "media": [
      "media/triple-solitaire-fusion/01.webp",
      "media/triple-solitaire-fusion/02.webp",
      "media/triple-solitaire-fusion/03.webp",
      "media/triple-solitaire-fusion/04.webp",
      "media/triple-solitaire-fusion/05.webp",
      "media/triple-solitaire-fusion/06.webp",
      "media/triple-solitaire-fusion/07.webp",
      "media/triple-solitaire-fusion/08.webp"
    ],
    "source": "https://play.google.com/store/apps/details?id=com.tarkinstudios.game.triplesolitairefusion&hl=es&gl=ES",
    "desc": "El jugador forma tríos de cartas mientras descubre nuevas opciones en las capas inferiores.",
    "role": "Trabajé en la configuración de tríos compatibles, la representación del mazo y del tablero, y la ejecución de soluciones para comprobar los niveles.",
    "videos": [
      {
        "title": "Tráiler",
        "duration": "0:22",
        "url": "https://www.youtube.com/watch?v=DvfY0IKZ5zE"
      }
    ],
    "job": "kimia",
    "tags": [
      "Videojuegos"
    ]
  },
  {
    "id": "relax-tap-puzzle",
    "clips": [["relax-tap-puzzle", "Tráiler"]],
    "name": "Relax Tap Puzzle",
    "studio": "Tarkin Studios",
    "skill": "Puzles · Procesamiento de imágenes",
    "tech": "Unity · Móvil",
    "cover": "media/relax-tap-puzzle/portada.webp",
    "media": [
      "media/relax-tap-puzzle/01.webp",
      "media/relax-tap-puzzle/02.webp",
      "media/relax-tap-puzzle/03.webp",
      "media/relax-tap-puzzle/04.webp",
      "media/relax-tap-puzzle/05.webp",
      "media/relax-tap-puzzle/06.webp",
      "media/relax-tap-puzzle/07.webp",
      "media/relax-tap-puzzle/08.webp"
    ],
    "source": "https://play.google.com/store/apps/details?id=com.tarkinstudios.game.relaxtappuzzle&hl=es&gl=ES",
    "desc": "Una ilustración se convierte en un puzle de piezas orientadas. Los huecos, los bordes y la densidad de la imagen cambian el recorrido.",
    "role": "Trabajé en la transformación de imágenes en cuadrículas, en la detección de regiones contiguas y en la interacción con las piezas bloqueadas.",
    "videos": [
      {
        "title": "Tráiler",
        "duration": "0:21",
        "url": "https://www.youtube.com/watch?v=pOLQd-UN_QE"
      }
    ],
    "job": "kimia",
    "tags": [
      "Videojuegos"
    ]
  },
  {
    "id": "word-search",
    "clips": [["word-search", "Tráiler"]],
    "name": "Word Search Puzzle Hunt",
    "studio": "Tarkin Studios",
    "skill": "Generación de palabras",
    "tech": "Unity · Móvil",
    "cover": "media/word-search/portada.webp",
    "media": [
      "media/word-search/01.webp",
      "media/word-search/02.webp",
      "media/word-search/03.webp",
      "media/word-search/04.webp",
      "media/word-search/05.webp",
      "media/word-search/06.webp",
      "media/word-search/07.webp",
      "media/word-search/08.webp"
    ],
    "source": "https://play.google.com/store/apps/details?id=com.tarkinstudios.game.wordhunter&hl=es&gl=ES",
    "desc": "La cuadrícula de una sopa de letras tiene que contener las palabras del nivel y reconocer el recorrido que traza el jugador.",
    "role": "Trabajé en la colocación de palabras, la selección visual de letras y la configuración de grupos temáticos y dificultad.",
    "videos": [
      {
        "title": "Tráiler",
        "duration": "0:29",
        "url": "https://www.youtube.com/watch?v=KtUwF-gCHNM"
      },
      {
        "title": "Tráiler alternativo",
        "duration": "0:38",
        "url": "https://www.youtube.com/watch?v=y_pLVSuIVK4"
      }
    ],
    "job": "kimia",
    "tags": [
      "Videojuegos"
    ]
  },
  {
    "id": "flying-santa",
    "name": "Flying Santa",
    "studio": "Tarkin Studios · Tidart",
    "skill": "Juego web · Clasificación",
    "tech": "Web · Servicios de juego",
    "cover": "media/flying-santa/portada.webp",
    "media": [
      "media/flying-santa/portada.webp",
      "media/flying-santa/02.webp",
      "media/flying-santa/03.webp"
    ],
    "source": null,
    "desc": "Un juego navideño de distancia en el que los jugadores compiten por su mejor marca.",
    "role": "Trabajé en el juego web, el servidor que registra las puntuaciones y la clasificación. Esta mecánica sirvió de base para Ultimate Distance Challenge!",
    "videos": [],
    "job": "kimia",
    "tags": [
      "Videojuegos",
      "Web",
      "Backend"
    ]
  },
  {
    "id": "piramide-mental",
    "name": "La Pirámide Mental",
    "studio": "Tarkin Studios · Rivendel",
    "skill": "Videojuego educativo",
    "tech": "Cliente · Integración de servicios",
    "cover": "media/piramide-mental/portada.webp",
    "media": [
      "media/piramide-mental/portada.webp",
      "media/piramide-mental/02.webp",
      "media/piramide-mental/03.webp",
      "media/piramide-mental/04.webp",
      "media/piramide-mental/05.webp"
    ],
    "source": null,
    "desc": "Una aventura educativa que combina diálogos, personajes y retos.",
    "role": "Me ocupé de completar el cliente y conectarlo con el servidor de Rivendel.",
    "videos": [],
    "job": "kimia",
    "tags": [
      "Videojuegos"
    ]
  },
  {
    "id": "numeric-chaos",
    "name": "Numeric Chaos",
    "studio": "Vertex",
    "skill": "Juego educativo · Diseño",
    "tech": "Diseño y programación",
    "cover": "media/numeric-chaos/tablero.webp",
    "media": [
      "media/numeric-chaos/tablero.webp",
      "media/numeric-chaos/portada.webp",
      "media/numeric-chaos/02.webp"
    ],
    "source": null,
    "desc": "Un juego educativo en el que los números forman parte de la interacción.",
    "role": "Trabajé en el diseño y la implementación de la experiencia en Vertex.",
    "videos": [],
    "job": "vertex",
    "tags": [
      "Videojuegos"
    ],
    "clips": [
      [
        "numeric-chaos",
        "Partida"
      ]
    ]
  },
  {
    "id": "soldier",
    "name": "Soldier",
    "studio": "Proyecto propio",
    "skill": "Vista cenital · Controles táctiles",
    "tech": "Prototipo jugable",
    "cover": "media/soldier/16.webp",
    "media": ["media/soldier/16.webp", "media/soldier/2.webp", "media/soldier/12.webp"],
    "source": null,
    "desc": "Un prototipo de acción con cámara cenital.",
    "role": "Trabajé en los controles táctiles para mover al personaje por el escenario.",
    "videos": [],
    "job": null,
    "tags": ["Videojuegos"],
    "clips": [["soldier", "Partida"]]
  },
  {
    "id": "just-move-it",
    "name": "Just Move It",
    "studio": "Proyecto propio",
    "skill": "Puzles · Diseño de niveles",
    "tech": "Juego propio",
    "cover": "media/just-move-it/tablero.webp",
    "media": [
      "media/just-move-it/tablero.webp",
      "media/just-move-it/portada.webp",
      "media/just-move-it/02.webp"
    ],
    "source": null,
    "desc": "Un puzle de desplazamiento de piezas sobre una cuadrícula.",
    "role": "Diseñé niveles y trabajé en la lógica del puzle y el sistema de clasificación.",
    "videos": [],
    "job": "indie",
    "tags": [
      "Videojuegos"
    ],
    "clips": [
      [
        "just-move-it",
        "Partida"
      ]
    ]
  }
];

const sourceJobs = {
  "kimia": {
    "name": "Kimia",
    "title": "Kimia · Tarkin Studios",
    "role": "Ingeniero de software",
    "date": "2022 — Actualidad",
    "copy": "Desarrollo servicios web y un SDK de recompensas para varios juegos. También trabajo en la simulación multijugador y en las herramientas que usamos para crear niveles.",
    "ids": [
      "stumble-cars",
      "rumble-racers",
      "mahjong-triple-zen"
    ]
  },
  "jumit": {
    "name": "Jumit Games",
    "title": "Jumit Games",
    "own": true,
    "role": "Cofundador y desarrollador",
    "date": "2017 — 2021",
    "copy": "Cofundé el estudio y participé en Rolling Adventure desde la idea inicial hasta su publicación. Diseñé niveles y trabajé en la arquitectura y la programación del juego para PC y consola.",
    "ids": [
      "rolling-adventure"
    ]
  },
  "vertex": {
    "name": "Vertex",
    "title": "Vertex",
    "role": "Desarrollador y líder técnico",
    "date": "2017 — 2021",
    "copy": "Lideré el desarrollo de Coliseum. En el mismo estudio trabajé en juegos educativos y en una herramienta que conecta un modelo 3D de un edificio con su base de datos.",
    "ids": [
      "grhs3d",
      "coliseum",
      "numeric-chaos"
    ]
  },
  "indie": {
    "name": "Proyectos propios",
    "title": "Proyectos propios",
    "own": true,
    "role": "Diseño y programación",
    "date": "Proyectos personales",
    "copy": "Cofundé Jumit Games, el estudio donde creamos Rolling Adventure. También desarrollé las carreras multijugador de Motor Blaze y diseñé niveles para Just Move It.",
    "ids": [
      "rolling-adventure",
      "motor-blaze",
      "just-move-it"
    ]
  }
};

const bio = {name:'Raidel Ross Rodríguez',type:'Perfil · Madrid, España',copy:['Soy ingeniero en Ciencias Informáticas por la Universidad de las Ciencias Informáticas de La Habana. Desarrollo aplicaciones web, servicios backend y herramientas interactivas con TypeScript, C# y Unity.','En Vertex lideré el desarrollo de Coliseum. En paralelo cofundé Jumit Games, donde creamos Rolling Adventure. Desde 2022 formo parte de Kimia.'],link:['Contactar por LinkedIn','https://www.linkedin.com/in/raidel-ross-rodriguez-4436b1132/']};
