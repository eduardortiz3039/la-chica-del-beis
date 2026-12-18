// Contenido base del sitio. Las noticias de abajo están redactadas con hechos
// públicos de noviembre de 2026 (cada una cita su fuente). Para agregar una:
// copia un bloque, cambia id/título/texto y sube sus fotos a
// public/media/noticias/<id>/foto-1.jpg, foto-2.jpg, foto-3.jpg

export const featuredVideo = {
  ig: "reel/DbrPDoeICVA",
  title: "Unos jates cerquita del Estadio Panamericano",
  blurb: "Lo último de La Chica del Beis directo desde el estadio.",
};

export const news = [
  {
    
    "id": "mlb-cierre-patronal",
    "liga": "mlb",
    "ligaLabel": "Grandes Ligas",
    "featured": true,
    "title": "MLB y los jugadores llegan sin acuerdo a la cuenta regresiva del convenio",
    "excerpt": "El convenio colectivo vence el 1 de diciembre. Si no hay trato, el cierre patronal podría arrancar el 2 de diciembre y congelar las contrataciones de agentes libres.",
    "date": "27 de noviembre de 2026",
    "body": [
      "El convenio colectivo de Grandes Ligas vence el martes 1 de diciembre a las 11:59 p. m. (hora del este de EE. UU.). Si para entonces no hay acuerdo, los propietarios podrían decretar un cierre patronal a partir del miércoles 2 de diciembre.",
      "Un cierre patronal suspendería las contrataciones de agentes libres, los intercambios y el contacto de los clubes con los jugadores de sus plantillas de 40.",
      "La propuesta de los propietarios incluye un tope salarial de 258.2 millones de dólares por equipo y un piso de 180.2 millones, con inicio en la temporada 2028, y los ingresos repartidos 50% y 50% entre jugadores y dueños. El comisionado Manfred afirma que no aceptarán un convenio sin esos límites.",
      "El sindicato (MLBPA), por medio de su director ejecutivo interino, Bruce Meyer, rechaza el sistema: asegura que reduciría la paga de los jugadores y que el objetivo de los dueños es aumentar sus ganancias.",
      "Por ahora no se ha suspendido ningún partido: los entrenamientos de primavera están programados para el 19 de febrero de 2027. Si el conflicto se alarga hasta febrero o marzo, el arranque de la temporada podría verse afectado. Como referencia, el cierre patronal de 2021-2022 duró 99 días."
    ],
    "source": {
      "name": "El Imparcial (reporte del 19 de noviembre)",
      "url": "https://www.elimparcial.com/deporte/2026/11/19/grandes-ligas-se-encaminan-a-un-cierre-patronal-por-diferencias-salariales-y-la-temporada-2027-podria-verse-afectada/"
    },
    "photos": [
      {
        "src": "/media/noticias/mlb-cierre-patronal/Foto-1.jpg",
        "alt": "Portada: cierre patronal en MLB",
        "credit": "Foto: La Chica del Beis"
      },
      {
        "src": "/media/noticias/mlb-cierre-patronal/Foto-2.jpg",
        "alt": "Foto 2 de la nota",
        "credit": "Foto: La Chica del Beis"
      },
      {
        "src": "/media/noticias/mlb-cierre-patronal/Foto-3.jpg",
        "alt": "Foto 3 de la nota",
        "credit": "Foto: La Chica del Beis"
      }
    ]
  },
  {
    "id": "mlb-jojo-romero-padres",
    "liga": "mlb",
    "ligaLabel": "Grandes Ligas",
    "featured": true,
    "title": "JoJo Romero, con raíces jaliscienses, se va a los Padres por 21 millones",
    "excerpt": "El zurdo, campeón de la Serie Mundial con Cerveceros, llegó a un acuerdo por tres temporadas con San Diego, según reportes del 25 de noviembre.",
    "date": "27 de noviembre de 2026",
    "body": [
      "El relevista zurdo JoJo Romero llegó a un acuerdo con los Padres de San Diego por tres temporadas y 21 millones de dólares, unos 7 millones por año. El contrato todavía debe completar exámenes médicos y trámites administrativos.",
      "Romero es campeón de la Serie Mundial con los Cerveceros de Milwaukee, equipo al que fue transferido en 2026. Antes jugó con los Phillies y los Cardenales.",
      "Tiene 30 años, nació en Camarillo, California, y tiene raíces familiares en Jalisco. Jugó con México en el Clásico Mundial de 2023.",
      "En Grandes Ligas acumula 18 victorias, 14 derrotas, 12 salvamentos y efectividad de 3.51 en 252 apariciones, todas como relevista. En 2026 tuvo efectividad de 3.36 en 55 juegos."
    ],
    "source": {
      "name": "El Informador, 27 de noviembre",
      "url": "https://informador.mx/estilo/jojo-romero-consigue-21-millones-y-arozarena-va-por-una-fortuna-20261127-0072.html"
    },
    "photos": [
      {
        "src": "/media/noticias/mlb-jojo-romero-padres/Foto-1.jpg",
        "alt": "Portada: JoJo Romero",
        "credit": "Foto: La Chica del Beis"
      },
      {
        "src": "/media/noticias/mlb-jojo-romero-padres/Foto-2.jpg",
        "alt": "Foto 2 de la nota",
        "credit": "Foto: La Chica del Beis"
      },
      {
        "src": "/media/noticias/mlb-jojo-romero-padres/Foto-3.jpg",
        "alt": "Foto 3 de la nota",
        "credit": "Foto: La Chica del Beis"
      }
    ]
  },
  {
    "id": "mlb-arozarena-agencia-libre",
    "liga": "mlb",
    "ligaLabel": "Grandes Ligas",
    "featured": false,
    "title": "Arozarena rechazó la oferta de Seattle y busca un contrato multianual",
    "excerpt": "El jardinero, con nacionalidad mexicana, dijo no a los 23.15 millones por un año y espera mejor propuesta. Toronto y Filis aparecen como interesados.",
    "date": "27 de noviembre de 2026",
    "body": [
      "Randy Arozarena, nacido en Cuba y con nacionalidad mexicana por naturalización, rechazó el 17 de noviembre la oferta calificada de los Marineros de Seattle por 23,150,000 dólares por una sola temporada (2027).",
      "El jardinero busca un contrato de varios años. Según MLB.com, otros clubes interesados son los Azulejos de Toronto y los Filis, que también consideran a Seiya Suzuki. Por ahora no hay acuerdo, y su llegada a San Diego es solo una posibilidad; tampoco se descarta que regrese a Seattle en otra negociación.",
      "Arozarena tiene 31 años. En 2026 registró un OPS ajustado de 148 y completó su sexta temporada consecutiva con al menos 20 jonrones y 20 bases robadas.",
      "Todo ocurre con el reloj del convenio colectivo corriendo: si hay cierre patronal, las negociaciones de agentes libres se detendrían."
    ],
    "source": {
      "name": "El Informador, 27 de noviembre",
      "url": "https://informador.mx/estilo/jojo-romero-consigue-21-millones-y-arozarena-va-por-una-fortuna-20261127-0072.html"
    },
    "photos": [
      {
        "src": "/media/noticias/mlb-arozarena-agencia-libre/Foto-1.jpg",
        "alt": "Portada: Randy Arozarena",
        "credit": "Foto: La Chica del Beis"
      },
      {
        "src": "/media/noticias/mlb-arozarena-agencia-libre/Foto-2.jpg",
        "alt": "Foto 2 de la nota",
        "credit": "Foto: La Chica del Beis"
      },
      {
        "src": "/media/noticias/mlb-arozarena-agencia-libre/Foto-3.jpg",
        "alt": "Foto 3 de la nota",
        "credit": "Foto: La Chica del Beis"
      }
    ]
  },
  {
    "id": "lmb-calendario-2027",
    "liga": "lmb",
    "ligaLabel": "Liga Mexicana de Béisbol",
    "featured": true,
    "title": "La LMB presenta su calendario 2027: Dorados abre ante Tecos",
    "excerpt": "La LMB Banorte ya dio a conocer cómo arrancará la temporada 2027. Dorados abrirá la campaña ante los Tecos y Saraperos abrirá en casa ante Yucatán.",
    "date": "Noviembre de 2026",
    "body": [
      "La LMB Banorte lanzó el calendario de la temporada 2027. Según los anuncios de la liga, Dorados de Chihuahua abrirá la campaña ante los Tecos de los Dos Laredos.",
      "Saraperos de Saltillo, por su parte, abrirá en casa ante Leones de Yucatán.",
      "El calendario completo está disponible en PDF en el sitio oficial de la liga (lmb.com.mx). Aquí iremos sumando las fechas clave conforme se acerque el arranque."
    ],
    "source": {
      "name": "LMB Banorte (lmb.com.mx)",
      "url": "https://lmb.com.mx/noticias/lmb-banorte-lanza-calendario-2027-dorados-abrira-la-campana-ante-los-tecos"
    },
    "photos": [
      {
        "src": "/media/noticias/lmb-calendario-2027/Foto-1.jpg",
        "alt": "Portada: calendario 2027 de la LMB",
        "credit": "Foto: La Chica del Beis"
      },
      {
        "src": "/media/noticias/lmb-calendario-2027/Foto-2.jpg",
        "alt": "Foto 2 de la nota",
        "credit": "Foto: La Chica del Beis"
      },
      {
        "src": "/media/noticias/lmb-calendario-2027/Foto-3.jpg",
        "alt": "Foto 3 de la nota",
        "credit": "Foto: La Chica del Beis"
      },
      {
        "src": "/media/noticias/lmb-calendario-2027/Foto-4.jpg",
        "alt": "Foto 2 de la nota",
        "credit": "Foto: La Chica del Beis"
      }
    ]
  },
  {
    "id": "lmp-segunda-vuelta",
    "liga": "lmp",
    "ligaLabel": "Liga Mexicana del Pacífico",
    "featured": false,
    "title": "Charros arranca la segunda vuelta con triunfo y busca meterse al top 6",
    "excerpt": "Jalisco venció 3-1 a Águilas y está en el séptimo lugar con 18-17. Hermosillo manda la tabla con 21-14.",
    "date": "25 de noviembre de 2026",
    "body": [
      "Charros de Jalisco inició la segunda vuelta de la LMP con el pie derecho: venció 3-1 a Águilas de Mexicali. Con ese triunfo llegó a 18 ganados y 17 perdidos y se ubica en el séptimo lugar de la tabla.",
      "En la misma jornada, Tomateros ganó 7-4 a Mayos, Algodoneros 4-2 a Cañeros, Yaquis 7-1 a Venados y Naranjeros aplastó 10-2 a Jaguares.",
      "Hermosillo lidera con 21-14, seguido por Guasave (19-13), Mexicali (20-15), Culiacán (19-16) y Los Mochis (19-16). Obregón está a una victoria de Charros, con 18-17.",
      "Charros jugaba la siguiente serie en Mexicali."
    ],
    "source": {
      "name": "PSN, 25 de noviembre",
      "url": "https://psn.si/lmp-juegos-posiciones-rm-114/2026/11/25/"
    },
    "photos": [
      {
        "src": "/media/noticias/lmp-segunda-vuelta/Foto-1.jpg",
        "alt": "Portada: Charros de Jalisco",
        "credit": "Foto: La Chica del Beis"
      },
      {
        "src": "/media/noticias/lmp-segunda-vuelta/Foto-2.jpg",
        "alt": "Foto 2 de la nota",
        "credit": "Foto: La Chica del Beis"
      },
      {
        "src": "/media/noticias/lmp-segunda-vuelta/Foto-3.jpg",
        "alt": "Foto 3 de la nota",
        "credit": "Foto: La Chica del Beis"
      }
    ]
  }
];

export const leaguePanorama = [
  {
    liga: "mlb",
    ligaLabel: "Grandes Ligas",
    heading: "Cierre patronal: el año cierra sin acuerdo",
    body:
      "Los dueños decretaron el cierre patronal el 2 de diciembre, al vencer el convenio colectivo sin acuerdo. El tope salarial que buscan los propietarios es el punto central del choque con el sindicato. La última sesión del año terminó el 17 de diciembre sin avances y sin fecha para volver a reunirse.",
    tag: "Cierre patronal desde el 2 de diciembre",
    tableTitle: "Fechas clave",
    tableNote: "Según reportes al 18 de diciembre",
    columns: ["Fecha", "Evento"],
    rows: [
      ["1 dic", "Vence el convenio colectivo sin acuerdo"],
      ["2 dic", "Inicia el cierre patronal (12:01 a. m., hora del este)"],
      ["17 dic", "Última sesión del año, sin avances"],
      ["24 mar '27", "Inicio programado de la temporada"],
    ],
  },
  {
    liga: "lmb",
    ligaLabel: "Liga Mexicana de Béisbol",
    heading: "La LMB abre la puerta a peloteros de MLB",
    body:
      "Ante el cierre patronal, la Asamblea de Dueños aprobó que cada una de las 20 franquicias pueda firmar hasta seis peloteros de los rosters de 40 de MLB para 2027. Los campeones Toros de Tijuana abrirán la temporada 102 el 15 de abril, en casa, contra Algodoneros de Unión Laguna.",
    tag: "Temporada 2027 arranca el 15 de abril",
    tableTitle: "Lo esencial de 2027",
    tableNote: "Según reportes del 15 y 16 de diciembre",
    columns: ["Dato", "Detalle"],
    rows: [
      ["15 abr", "Arranca la temporada: Toros vs. Unión Laguna, en Tijuana"],
      ["Hasta 6", "Peloteros de MLB por equipo, sin draft"],
      ["38 a 44", "Jugadores en las listas de reserva"],
      ["5 ago", "Termina el rol regular (93 juegos)"],
    ],
  },
  {
    liga: "lmp",
    ligaLabel: "Liga Mexicana del Pacífico",
    heading: "Guasave lidera en la recta final",
    body:
      "A pocos días de que cierre la temporada regular (30 de diciembre), Algodoneros de Guasave encabeza la tabla con medio juego sobre Cañeros de Los Mochis. Los primeros cinco lugares están separados por cuatro juegos.",
    tag: "Tabla al 17 de diciembre",
    tableTitle: "Posiciones — récord de la temporada",
    tableNote: "Fuente: MLB.com, 17 de diciembre",
    columns: ["Equipo", "G", "P"],
    rows: [
      ["Algodoneros de Guasave", "32", "20"],
      ["Cañeros de Los Mochis", "33", "22"],
      ["Tomateros de Culiacán", "32", "23"],
      ["Águilas de Mexicali", "32", "23"],
      ["Naranjeros de Hermosillo", "29", "25"],
      ["Yaquis de Obregón", "28", "26"],
      ["Charros de Jalisco", "27", "28"],
      ["Venados de Mazatlán", "19", "32"],
      ["Jaguares de Nayarit", "20", "34"],
      ["Mayos de Navojoa", "18", "37"],
    ],
  },
];

export const clips = [
  { id: 1, title: "El tope salarial y el posible paro en MLB", ig: "p/Dfh2GIOhvsV" },
  { id: 2, title: "El Matador Benjamín Gil, nuevo manager de Diablos Rojos", ig: "p/Dehs7MUhWQv" },
  { id: 3, title: "Abriendo cartas de MLB con The Mex Collector", ig: "p/Dd1yQX9Pu6o" },
  { id: 4, title: "Quaker State y el Mexico City Game 2026", ig: "p/DfoD5X4s0tN" },
  { id: 5, title: "Unos jates cerquita del Estadio Panamericano", ig: "reel/DbrPDoeICVA" },
];

export const collabs = [
  {
    id: "wings-army",
    brand: "Wings Army",
    body: "Probamos las alitas de temporada mientras platicamos de los playoffs. Video completo en TikTok.",
  },
  {
    id: "starbucks",
    brand: "Starbucks",
    body: "Bebida de temporada y charla sobre los prospectos mexicanos que hay que seguir este año.",
  },
  {
    id: "tu-marca",
    brand: "Tu marca aquí",
    body: "¿Buscas llegar a la afición del béisbol en México? Este espacio es para tu próxima colaboración.",
    isCta: true,
  },
];

export const socialLinks = [
  { id: "instagram", label: "Instagram", href: "#" },
  { id: "tiktok", label: "TikTok", href: "#" },
  { id: "youtube", label: "YouTube", href: "#" },
  { id: "x", label: "X", href: "#" },
];

export const marqueeTeams = [
  "Cerveceros", "Dodgers", "Rays", "Bravos", "Astros", "Filis",
  "Toros de Tijuana", "Olmecas de Tabasco", "Diablos Rojos",
  "Charros de Jalisco", "Jaguares de Nayarit", "Tomateros de Culiacán",
  "Águilas de Mexicali",
];

export const navItems = [
  { to: "/", label: "Inicio" },
  { to: "/noticias", label: "Noticias" },
  { to: "/quien-es", label: "Quién es La Chica del Beis" },
  { to: "/contacto", label: "Contacto" },
];
