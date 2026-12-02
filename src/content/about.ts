/**
 * "Sobre nosotros" content (team + history), migrated from the previous
 * altech.es WordPress site (/el-equipo/, /historia/). Spanish only; the old
 * site had no en/ca versions. Shaped for a future Payload collection/global.
 */

export interface TeamMember {
  name: string
  role: string
  /** Short C-level tag (CMO, CTO…), when the old site showed one. */
  tag?: string
  photo: string
}

export interface TeamContent {
  eyebrow: string
  intro: string[]
  groupPhoto: string
  members: TeamMember[]
}

export interface Milestone {
  /** A year ("2010") or a label ("Futuro"). */
  year: string
  image?: string
  items: Array<{ title: string; text: string }>
}

export interface HistoryContent {
  intro: string[]
  stat: string
  milestones: Milestone[]
}

export const team: TeamContent = {
  "eyebrow": "WE CREATE IT.",
  "intro": [
    "Tenemos claro que la clave de éxito está en las personas, y que nuestro principal activo es la experiencia y el conocimiento adquirido en cada uno de nuestros proyectos.",
    "Por este motivo, disponemos de una plantilla formada por gente comprometida, con una amplia experiencia en diferentes disciplinas, y con un espíritu innovador. Todo esto unido a nuestra fuerte vocación de servicio, nos permite trabajar junto a nuestros clientes para obtener los mejores resultados y su máxima satisfacción."
  ],
  "groupPhoto": "/old-site/team/team-2025.jpg",
  "members": [
    {
      "name": "Juan Carlos Muñoz",
      "role": "Director Comercial y Marketing",
      "tag": "CMO",
      "photo": "/old-site/team/juan-carlos.jpg"
    },
    {
      "name": "Thierry Andrieux",
      "role": "Director Depto. de Operaciones",
      "tag": "COO",
      "photo": "/old-site/team/thierry.jpg"
    },
    {
      "name": "Lluís Gener",
      "role": "Director Depto. de Ingeniería",
      "tag": "CTO",
      "photo": "/old-site/team/lluis.jpg"
    },
    {
      "name": "Toni Martínez",
      "role": "Director Depto. de Embedded Systems",
      "photo": "/old-site/team/toni.jpg"
    },
    {
      "name": "Magda Méndez",
      "role": "Directora Depto. de Proyectos",
      "tag": "CPO",
      "photo": "/old-site/team/magda.jpg"
    }
  ]
}

export const history: HistoryContent = {
  "intro": [
    "Por allá el año 2010, cuatro amigos con la misma motivación decidimos crear una ingeniería de proyectos, con el ánimo de construir soluciones innovadoras, y desarrollar sistemas de calidad que aporten valor al mercado.",
    "Desde nuestras primeras oficinas en Sant Cugat del Vallés, hasta nuestra implantación en el distrito tecnológico 22@ de Barcelona, numerosos proyectos de alta responsabilidad nos han identificado como empresa de referencia para nuestros clientes, entre los cuales se encuentran organizaciones tanto del ámbito público como privado.",
    "Nuestra posición en el mercado se basa en un profundo conocimiento de las necesidades del sector y de cada cliente en particular, lo que ha permitido entregar soluciones innovadoras y específicamente adaptadas a necesidades concretas.",
    "A día de hoy, y tras haber superado muchos obstáculos, podemos definirnos de forma orgullosa como una ingeniería tecnológica de alta especialización en el desarrollo e integración de soluciones TIC"
  ],
  "stat": "+ 10 Años colaborando con empresas públicas y privadas como proveedor tecnológico",
  "milestones": [
    {
      "year": "2010",
      "items": [
        {
          "title": "Se funda Altech",
          "text": "Cuatro socios deciden crear una ingeniería de proyectos con el ánimo de construir soluciones innovadoras, y desarrollar sistemas de calidad que aporten valor al mercado."
        }
      ]
    },
    {
      "year": "2011",
      "items": [
        {
          "title": "Lanzamiento de la Plataforma ARTEMIS",
          "text": "Desarrollo de plataforma de gestión de flotas multicomunicaciones."
        },
        {
          "title": "Certificación EADS (Airbus)",
          "text": "Homologación de tecnología ALTECH para la transmisión de datos sobre red TETRAPOL"
        },
        {
          "title": "Primeras oficinas en Barcelona",
          "text": "Altech establece sus primeras oficinas en las tres torres de Avenida Meridiana."
        }
      ],
      "image": "/old-site/history/2011.jpeg"
    },
    {
      "year": "2012",
      "items": [
        {
          "title": "Lanzamiento Plataforma HERMES",
          "text": "Desarrollo de solución software para la seguridad y el control de accesos, y nueva línea de equipamientos hardware de fabricación propia."
        },
        {
          "title": "Participación en proyecto europeo MACICO",
          "text": "Altech forman parte del consorcio español, junto con Cellnex y Genaker, que participa en el proyecto europeo MACICO (Multi-Agency Cooperation In Cross-border Operations) para la interoperabilidad de Organismos y Cuerpos de Seguridad."
        }
      ],
      "image": "/old-site/history/2012.jpg"
    },
    {
      "year": "2013",
      "items": [
        {
          "title": "Lanzamiento Solución embarcada para Emergencias",
          "text": "Desarrollo de plataforma embarcada ARTEMIS Mobile para la gestión de servicios de ambulancias y bomberos."
        }
      ]
    },
    {
      "year": "2014",
      "items": [
        {
          "title": "Consolidación en el sector de la seguridad",
          "text": "Se dota al Puerto de Tarragona de la solución de seguridad y control de accesos HERMES."
        },
        {
          "title": "Consolidación en el sector de las emergencias",
          "text": "Se equipa la flota de ambulancias del SUMMA 112 y del SEM con la solución de Altech para la gestión de emergencias."
        }
      ]
    },
    {
      "year": "2015",
      "items": [
        {
          "title": "Traslado a 22@",
          "text": "Altech crece rápidamente y se traslada al distrito tecnológico 22@ de Barcelona."
        },
        {
          "title": "ALTECH se afianza en el sector de la movilidad",
          "text": "Desarrollo e implantación de un sistema de información y gestión para el servicio de la grúa municipal de la ciudad de Barcelona."
        }
      ],
      "image": "/old-site/history/2015.jpeg"
    },
    {
      "year": "2016",
      "items": [
        {
          "title": "ALTECH entra en el sector medioambiental",
          "text": "Desarrollo de un sistema para la gestión del servicio de limpieza viaria y recogida de residuos en núcleos urbanos o rurales."
        },
        {
          "title": "Desarrollo de soluciones IoT y Smart Cities",
          "text": "Altech desarrolla y fabrica una gama de equipos IoT dirigididos al sector de la sensorización y telemetría en el ámbito de las Smart Cities."
        }
      ],
      "image": "/old-site/history/2016.jpg"
    },
    {
      "year": "2017",
      "items": [
        {
          "title": "Consolidación en el sector de la movilidad",
          "text": "Desarrollo y lanzamiento de una solución integral para la gestión de la Mobilidad Urbana (Gestión de grúa, Inspección O.R.A., Gestión de depósitos y Residentes)."
        }
      ]
    },
    {
      "year": "2018",
      "items": [
        {
          "title": "Lanzamiento de solución para localización indoor",
          "text": "Altech aúna sus conocimientos en el ámbito de la movilidad, localización, comunicaciones e IoT, y desarrolla una solución de localización indoor."
        }
      ]
    },
    {
      "year": "2019",
      "items": [
        {
          "title": "Gran paso en el sector de Defensa",
          "text": "ALTECH diseña e implanta un sistema embarcado multicomunicaciones para la flota de vehículos de la Unidad Militar de Emergencias (UME)."
        },
        {
          "title": "Nuevos productos en el ámbito de la movilidad",
          "text": "Se incorpora al portfolio de soluciones de Altech sistemas ANPR en entornos móviles, mediante cámaras embarcadas en vehículo y motores OCR en dispositivos móviles."
        }
      ],
      "image": "/old-site/history/2019.jpg"
    },
    {
      "year": "2020",
      "items": [
        {
          "title": "Reestructuración de la compañía",
          "text": "ALTECH incrementa su plantilla en un 25% y se estructura en 4 unidades de negocio: Transporte y Logística, Defensa y Seguridad, Emergencias y Servicios Urbanos."
        },
        {
          "title": "Certificaciones de Calidad",
          "text": "ALTECH obtiene las certificaciones de calidad ISO 9001:2015 y de gestión medioambiental ISO 14001:2015."
        }
      ],
      "image": "/old-site/history/2020.png"
    },
    {
      "year": "2021",
      "items": [
        {
          "title": "Consolidación en el desarrollo de aplicaciones móviles",
          "text": "Altech se afianza en el desarrollo de aplicaciones móviles con sistema operativo iOS y Android con una tecnología que permite optimizar los tiempos y costes de desarrollo."
        },
        {
          "title": "Participación en el proyecto Battery Station",
          "text": "ALTECH participa en el proyecto Battery Station, desarrollando un dispositivo loT para gestionar en tiempo real tanto las estaciones de carga como los servicios de swapping realizados por los usuarios."
        }
      ]
    },
    {
      "year": "2022",
      "items": [
        {
          "title": "Participación en el proyecto PERTE",
          "text": "ALTECH participó como empresa asociada en el proyecto PERTE para el Vehículo Eléctrico y Conectado (VEC), liderado por el Grupo Volkswagen y SEAT S.A."
        },
        {
          "title": "Consolidación en la solución de gestión de flotas",
          "text": "Más de 2000 vehículos ya utilizan la solución de gestión de flotas desarrollada por ALTECH."
        }
      ],
      "image": "/old-site/history/2022.jpg"
    },
    {
      "year": "2023",
      "items": [
        {
          "title": "¡Seguimos creciendo!",
          "text": "Gracias al crecimiento experimentado en los últimos años, ALTECH se traslada a unas nuevas oficinas de más de 1000 m2 ubicadas a 200 metros de las anteriores, también dentro del distrito tecnológico 22@ de Barcelona."
        },
        {
          "title": "Nueva imagen corporativa",
          "text": "ALTECH actualiza su imagen corporativa, renovando el logotipo y las líneas maestras de su identidad visual corporativa con el objetivo de reforzar y modernizar su imagen de marca."
        }
      ],
      "image": "/old-site/history/2023.jpeg"
    },
    {
      "year": "2024",
      "items": [
        {
          "title": "Comprometidos con la Seguridad",
          "text": "ALTECH obtiene dos certificaciones clave en materia de seguridad de la información: ISO 27001 y Conformidad ENS (Esquema Nacional de Seguridad). Estas certificaciones reflejan nuestro firme compromiso con la seguridad, confidencialidad, integridad y disponibilidad de la información, consolidándonos como proveedor de confianza tanto en el ámbito público como privado."
        },
        {
          "title": "Nuevas plataformas basadas en ARTEMIS",
          "text": "Entidades de referencia en sus sectores como SERVEO, ALSA y EMT Madrid, confían en ALTECH para el desarrollo de nuevas plataformas para la gestión de las ambulancias de Urgencia en la Comunidad de Madrid, y la gestión de la grúa municipal de la ciudad de Madrid."
        }
      ]
    },
    {
      "year": "2025",
      "items": [
        {
          "title": "Año de celebración",
          "text": "Cumplimos 15 años como empresa apostando por la innovación y las personas. Con un equipo de profesionales clave de nuestro éxito y trayectoria, seguimos creciendo sin perder nuestra esencia."
        }
      ]
    },
    {
      "year": "Futuro",
      "items": [
        {
          "title": "Nuevas soluciones innovadoras",
          "text": "Desde sus inicios ALTECH ha creado un amplio abanico de soluciones, y ejecutado proyectos que han sido referentes en múltiples ámbitos y sectores, la experiencia y el talento de sus profesionales posibilitarán avanzar en esta dirección."
        }
      ]
    }
  ]
}
