import type { Messages } from '../schema'

const es: Messages = {
  meta: {
    title: 'Cities: Skylines',
    description:
      'Una guía hecha por fans de Cities: Skylines (2015): qué es el juego, dónde comprarlo y dónde están los mods y los trucos.',
  },
  cover: {
    kicker: 'Una guía hecha por fans',
    credit: 'Desarrollado por Colossal Order. Publicado por Paradox Interactive.',
    disclaimer:
      'Una guía hecha por fans. Este sitio no está afiliado a Colossal Order ni a Paradox Interactive.',
    lede: 'Una guía para el primer encuentro con el juego y una referencia para quien ya juega.',
  },
  nav: {
    contents: 'Contenido',
    skip: 'Saltar al primer capítulo',
    progress: 'Progreso de lectura',
  },
  ui: {
    chapter: 'Capítulo {n}',
    checked: 'Comprobado el {date}',
    opinion: 'Opinión',
    storePage: 'Página de la tienda',
    modPage: 'Página del mod',
    furtherReading: 'Para seguir leyendo',
    editionDated: 'Esta edición del libro está fechada el {date}.',
  },
  chapters: {
    cover: 'Portada y contenido',
    whatItIs: 'Qué es Cities: Skylines',
    firstHour: 'Tu primera hora',
    howACityWorks: 'Cómo funciona una ciudad',
    editions: 'Ediciones y expansiones',
    download: 'Descarga y tiendas',
    mods: 'Mods',
    cheats: 'Trucos y comandos',
    tips: 'Consejos cuando una ciudad empieza a fallar',
    colophon: 'Colofón',
  },
  whatItIs: {
    p0: 'Cities: Skylines (2015) es un constructor de ciudades. Tú decides qué se construye, cómo se mueve la gente y si la ciudad puede pagarse sola. Una zona es el tipo de edificio que permites en una parcela: casas, tiendas o lugares de trabajo. Un servicio es algo que la ciudad ofrece a su gente, como electricidad, agua, una escuela o un parque de bomberos. El presupuesto es el dinero que entra y el dinero que gastas.',
    p1: 'Empiezas con un terreno. Trazas calles, zonas casas y empleos, mantienes a la gente en movimiento y ves aparecer un horizonte. Esa es la fantasía del juego.',
    p2: 'En la primera hora colocas calles y pintas zonas. La primera tarde puede sentirse suave. Debajo de eso hay una simulación profunda, y pide tiempo, paciencia e interés en cómo encajan los sistemas.',
    p3: 'La gente se queda por el tráfico, los mods, el aspecto de una ciudad que es claramente suya y el hábito largo de añadir un distrito más. El tráfico es el rompecabezas de cómo se mueven personas y mercancías por las calles que construiste. Un mod es un añadido hecho por fans, como una calle nueva, un edificio o una herramienta. Una expansión es un complemento oficial que trae un nuevo conjunto de sistemas. En PC, el Workshop es la biblioteca de Steam de esos mods.',
    p4: 'Este libro se queda en ese juego: cómo funciona una ciudad, dónde comprarlo y los mods y comandos que buscan los jugadores.',
  },
  firstHour: {
    label: 'Primera hora',
    intro:
      'Este recorrido es de Cities: Skylines (2015). Elige un paso. Siguen el orden de la primera hora.',
    steps: {
      start: {
        title: 'Inicio',
        text: 'Empiezas una ciudad en un mapa vacío. El mapa es el terreno que ocupará la ciudad, y todavía no hay nada construido.',
      },
      roads: {
        title: 'Calles',
        text: 'Colocas una calle. Una calle es la línea a la que miran los edificios y por la que viajan personas y mercancías.',
      },
      zones: {
        title: 'Zonas',
        text: 'Zonificas casas y empleos junto a esa calle. Una zona es el tipo de edificio que permites en una parcela, así que las casas pueden crecer en un tramo y los lugares de trabajo en otro.',
      },
      services: {
        title: 'Servicios',
        text: 'Añades los primeros servicios. Un servicio es algo que la ciudad ofrece y paga. La electricidad y el agua van primero, porque los edificios se quedan vacíos sin ellos.',
      },
      arrival: {
        title: 'Llegada',
        text: 'Ves llegar a la gente y empezar el tráfico. El tráfico son esos residentes y repartos usando las calles que colocaste.',
      },
      steady: {
        title: 'Estable',
        text: 'Vas bien al final de esa hora cuando los hogares se han mudado, el presupuesto — los ingresos y el gasto de la ciudad — sigue en pie, y las calles están ocupadas en lugar de atasco total. Puedes pausar ahí y elegir dónde va el siguiente distrito.',
      },
    },
  },
  systems: {
    label: 'Sistemas de la ciudad',
    intro:
      'Cities: Skylines (2015) gira alrededor de cinco sistemas que tocas en una tarde normal. Elige uno. La nota dice qué haces con él.',
    items: {
      roads: {
        title: 'Calles',
        text: 'Dibujas las calles primero. Una calle es la línea a la que miran los edificios y el camino de personas y mercancías. Una calle corta con un cruce basta para empezar. Las calles posteriores deciden si la ciudad se siente fácil de cruzar o atascada.',
      },
      zones: {
        title: 'Zonas',
        text: 'Una zona es el tipo de edificio que permites en una parcela: casas, tiendas o lugares de trabajo. Pintas zonas a lo largo de la calle, y los edificios crecen solos cuando la gente los quiere. No colocas cada casa.',
      },
      services: {
        title: 'Servicios',
        text: 'Un servicio es algo que la ciudad ofrece, como electricidad, agua, una escuela o un parque de bomberos. Colocas el edificio y lo pagas. Si la cobertura se queda corta antes de un barrio, esos edificios se quejan.',
      },
      budget: {
        title: 'Presupuesto',
        text: 'El presupuesto es el dinero que entra y el dinero que sale. Los impuestos llegan de las zonas que pintaste. Los servicios gastan ese dinero cada mes. Una ciudad que construye servicios más rápido de lo que gana hogares se queda sin caja.',
      },
      traffic: {
        title: 'Tráfico',
        text: 'El tráfico es el rompecabezas de cómo se mueven personas y mercancías por las calles que construiste. Un atasco significa demasiados viajes en el mismo cruce. La respuesta es otra ruta, otra calle, o zonas que no viertan todo en el mismo punto.',
      },
    },
  },
  editions: {
    intro:
      'Cada ficha es una edición o expansión oficial de Cities: Skylines. Este libro la describe. La compra se hace en la página de la tienda. Las expansiones principales se añaden aquí después de comprobar la página de la tienda. Los precios se omiten a propósito.',
    base: {
      summary:
        'El juego base de 2015: un mapa vacío, calles, zonas, servicios, un presupuesto y tráfico.',
      audience: 'Alguien que compra el juego por primera vez.',
    },
  },
  download: {
    n0: 'En PC puedes añadir mods, cambios hechos por fans que se cargan con tu ciudad. En una consola juegas la edición que vende esa plataforma, y el Workshop no forma parte de esa edición.',
    n1: 'El Workshop es la biblioteca de mods de Steam para Cities: Skylines en PC. Te suscribes a un mod allí y queda disponible en el juego.',
    opinion:
      'Compra la edición de PC si quieres el Workshop. Es la versión a la que los jugadores siguen añadiendo durante años. Una edición de consola es el juego publicado en esa plataforma, sin esa biblioteca.',
  },
  mods: {
    label: 'Tipos de mod',
    p0: 'Un mod es un cambio hecho por fans en Cities: Skylines: una calle extra, un edificio, una herramienta de mapa o un cambio en la simulación. Este capítulo es una lista corta para una sentada. La página del Workshop es la biblioteca completa.',
    p1: 'Los mods de este juego viven en Steam Workshop.',
    howTo: 'Cómo instalar un mod',
    s0: 'Abre el Steam Workshop de Cities: Skylines y suscríbete al mod.',
    s1: 'Inicia el juego y activa el mod.',
    s2: 'Si esas pantallas han cambiado, la página del Workshop enlazada arriba es la guía.',
    empty: 'Esta edición todavía no tiene una elección.',
    purposes: { traffic: 'Tráfico', graphics: 'Gráficos', gameplay: 'Jugabilidad' },
  },
  cheats: {
    label: 'Trucos y comandos',
    warning:
      'Los comandos y los mods de trucos pueden afectar a los logros y a las partidas guardadas. Lee esa nota en cada entrada antes de usarla.',
    commandWarning:
      'Las entradas de este grupo citan comandos que el jugador escribe. Pueden afectar a los logros y a las partidas guardadas.',
    empty: 'Cities: Skylines todavía no tiene entradas en este grupo.',
    modNote:
      'Los mods que cambian el dinero, los desbloqueos o la simulación se listan en el capítulo de mods cuando una elección está comprobada. Hasta entonces, este grupo sigue vacío.',
    saveNote: 'Esto puede afectar a los logros y a las partidas guardadas.',
    kinds: {
      builtIn: 'Opciones e hitos del juego',
      command: 'Comandos de desarrollador y de consola',
      mod: 'Mods',
    },
  },
  tips: {
    label: 'Cuando una ciudad empieza a fallar',
    budget: {
      title: 'Presupuesto',
      failure:
        'La ciudad se queda sin dinero cuando los servicios que colocaste cuestan cada mes más de lo que traen los impuestos.',
      tryThis:
        'Pausa la obra nueva y busca un servicio más grande que el número de personas que lo usan.',
    },
    traffic: {
      title: 'Tráfico',
      failure: 'Los atascos se acumulan donde demasiados viajes pasan por el mismo cruce.',
      tryThis: 'Dale a ese tráfico una segunda ruta, en lugar de ensanchar la misma calle otra vez.',
    },
    services: {
      title: 'Servicios',
      failure: 'Las casas se quejan cuando la electricidad, el agua o un servicio cercano no llega.',
      tryThis: 'Sigue los edificios insatisfechos hasta el hueco de cobertura y extiende el servicio por él.',
    },
  },
  reading: {
    wiki: 'Wiki de Cities: Skylines',
    patches: 'Notas de parche de Cities: Skylines',
  },
  figures: {
    credit: 'Captura oficial de la tienda. Colossal Order / Paradox Interactive.',
    shore: 'Casas y árboles en primer plano, y un horizonte de rascacielos al otro lado del agua.',
    skyline: 'Torres iluminadas en una calle junto al agua, de noche.',
    walkway: 'Un paso elevado entre árboles y edificios de altura media.',
    young: 'Una ciudad joven, de edificios bajos, caminos de tierra y árboles.',
    bus: 'Un autobús y coches en una parada, sobre una avenida ancha.',
    routes: 'El mapa de la ciudad con líneas de ruta de colores sobre las calles.',
    roads: 'Autopistas, una rotonda y manzanas vistas desde arriba.',
    station: 'Una estación de tren con un tren rojo, autobuses y pasarelas.',
    traffic: 'La vista de tráfico, con calles del verde al amarillo y al rojo.',
    nightRoad: 'Coches en una vía elevada de noche, con torres iluminadas detrás.',
  },
  colophon: {
    disclaimer:
      'Este sitio está hecho por fans. No está afiliado a Colossal Order ni a Paradox Interactive, ni las respalda, ni habla en su nombre.',
    imageRule:
      'Las imágenes de este libro se limitan a capturas del proyecto, material de prensa usado dentro de sus términos, o enlaces a páginas oficiales.',
    imageCredit: 'Las imágenes de esta edición son capturas oficiales de la tienda de Cities: Skylines.',
  },
}

export default es
