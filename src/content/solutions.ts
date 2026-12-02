/**
 * Static content for the solution detail pages, transcribed from the Figma
 * "ALTECH - Diseño Web" board (node 4025:1599 = Transporte y logística).
 *
 * Kept as typed, structured data (like `home.ts` / `site.ts`) so it can later
 * be swapped for Payload data — e.g. an expanded `solutions` collection with a
 * blocks-based body — without touching the presentation components.
 *
 * `transporte-y-logistica` is the Figma-designed page; the other three areas
 * (emergencias, defensa-y-seguridad, servicios-urbanos) carry the copy migrated
 * from the old altech.es site until their Figma frames are finalised. A slug without an entry returns a 404.
 */

import type { SolutionArea } from '@/content/home'

export interface SolutionFeatureSection {
  /** Section heading. */
  title: string
  /** Lead paragraph under the heading. */
  body: string
  /** Capability bullets (red check). */
  features: string[]
  /** Benefit bullets shown under the "Ventajas" eyebrow. */
  advantages: string[]
  /** Photo for the section. */
  image: string
  imageAlt: string
  /** Which side the photo sits on (sections alternate in the design). */
  imageSide: 'left' | 'right'
  /** Extra body paragraphs (pages migrated from the old site use these
   *  instead of feature/advantage bullets). */
  paragraphs?: string[]
}

export interface SolutionDetail {
  slug: string
  area: SolutionArea
  /** Small uppercase label above the hero title. */
  eyebrow: string
  title: string
  subtitle: string
  /** Hero background photo (sits under the red gradient wash). */
  heroImage: string
  /** Optional downloadable datasheet; the hero "Descargar PDF" button. */
  pdfHref?: string
  sections: SolutionFeatureSection[]
}

export const solutionDetails: Record<string, SolutionDetail> = {
  'transporte-y-logistica': {
    slug: 'transporte-y-logistica',
    area: 'transport-logistics',
    eyebrow: 'Transporte y logística',
    title: 'Sistemas y soluciones para transporte, logística y movilidad',
    subtitle:
      'Altech diseña, fabrica e integra hardware y software a medida para los tres grandes verticales del sector: transporte público de viajeros, logística de mercancías e infraestructura viaria.',
    heroImage: '/figma/sol-hero-transporte.png',
    pdfHref: '/old-site/docs/transporte-y-logistica.pdf',
    sections: [
      {
        title: 'Sistemas embarcados de localización y telemetría',
        body: 'Amplio abanico de equipos multifabricante que cubre cualquier flota — desde localización y sensorización básica hasta sistemas complejos de comunicaciones e informática embarcada que dotan al vehículo de capacidades diferenciales.',
        features: [
          'Posicionamiento y sensorización de alta precisión',
          'Multicomunicaciones GPRS, 3G/LTE, NB-IoT, Tetra, Tetrapol y satélite',
          'ECO-Drive, navegación asistida y análisis de estilos de conducción',
          'Gestión de vídeo embarcado y sistemas LPR',
        ],
        advantages: [
          'Mayor control de la actividad diaria',
          'Monitorización del mantenimiento de la flota',
          'Mayor seguridad en el transporte',
        ],
        image: '/figma/sol-transporte-1.png',
        imageAlt: 'Camión de transporte equipado con sistemas embarcados Altech',
        imageSide: 'left',
      },
      {
        title: 'Soluciones para la gestión y control de flotas',
        body: 'Plataforma tecnológica propia para implementar Centros de Control a medida. Arquitectura modular con análisis en tiempo real y diferido de toda la información operativa del sistema.',
        features: [
          'Geolocalización y monitorización de vehículos en tiempo real',
          'Gestión dinámica de rutas, servicios y estados operativos',
          'Gestión de fotografías y vídeo embarcado',
          'Cuadros de mando, gráficos dinámicos e informes a medida',
        ],
        advantages: [
          'Optimización de rutas y de recursos',
          'Información disponible en tiempo real',
          'Obtención de métricas e indicadores',
        ],
        image: '/figma/sol-transporte-2.png',
        imageAlt: 'Flota de vehículos gestionada desde el Centro de Control',
        imageSide: 'right',
      },
      {
        title: 'Soluciones altamente integrables',
        body: 'Gran capacidad de integración con equipos embarcados de múltiples tecnologías. APIs e interfaces que permiten coexistir con plataformas corporativas, organismos públicos y cualquier actor de la cadena de suministro.',
        features: [
          'Compatible con trackers, GPS, tacógrafos digitales, termógrafos y sensores',
          'APIs e interfaces hacia plataformas corporativas y organismos públicos',
          'Despliegues en la nube o sobre infraestructura propia',
          'Solución modular totalmente personalizable a cada entorno',
        ],
        advantages: [
          'Sistema embarcado adaptado a cada entorno',
          'Solución modular totalmente personalizable',
          'Soluciones flexibles y configurables',
        ],
        image: '/figma/sol-transporte-3.png',
        imageAlt: 'Buque de carga integrado en la cadena de suministro',
        imageSide: 'left',
      },
    ],
  },
  // Migrated from the previous altech.es site (Spanish only).

  "emergencias": {
    "slug": "emergencias",
    "area": "emergency-management",
    "eyebrow": "Emergencias",
    "title": "Altech diseña, desarrolla e integra sistemas y soluciones en el ámbito de las emergencias.",
    "subtitle": "Especializada en soluciones para la gestión de emergencias médicas y bomberos, Altech ha desarrollado diferentes sistemas de comunicaciones e informática embarcada y de centro de control, que ofrecen la máxima disponibilidad e inmediatez de la información. Todas las soluciones de Altech son altamente personalizables, y disponen de un diseño modular y escalable para adaptarse a cada ámbito de actuación.",
    "heroImage": "/old-site/solutions/IMG_Emergenicas.jpg",
    "pdfHref": "/old-site/docs/emergencias.pdf",
    "sections": [
      {
        "title": "Sistema embarcado para emergencias médicas",
        "body": "Solución embarcada y de centro de control para la gestión remota de vehículos asistenciales tipo UVI, UAD o VIR.",
        "paragraphs": [
          "Altech ha desarrollado un conjunto de aplicaciones y equipamiento hardware que permite la gestión y control de la flota de vehículos de emergencias, optimizar los recursos disponibles y minimizar los tiempos de respuesta de la asistencia médica."
        ],
        "features": [],
        "advantages": [],
        "image": "/old-site/solutions/IMG_Ambulancia.jpg",
        "imageAlt": "Sistema embarcado para emergencias médicas",
        "imageSide": "left"
      },
      {
        "title": "Soluciones para servicio de Bomberos",
        "body": "Altech ha desarrollado un conjunto de aplicaciones y herramientas para la gestión del servicio de Bomberos.",
        "paragraphs": [
          "Soluciones modulares de informática y comunicaciones embarcada que se adaptan a la operativa de cada tipo de vehículo. También dispone de una plataforma tecnológica de centro de control y aplicaciones móviles, para la gestión de la flota y la operativa propia de los parques de bomberos."
        ],
        "features": [],
        "advantages": [],
        "image": "/old-site/solutions/IMG_Bomberos.jpg",
        "imageAlt": "Soluciones para servicio de Bomberos",
        "imageSide": "right"
      },
      {
        "title": "Plataforma de centro de control para gestión de Emergencias",
        "body": "Altech ha desarrollado una plataforma de gestión de emergencias totalmente personalizable, y con capacidad para integrar equipamientos de múltiples fabricantes y tecnologías.",
        "paragraphs": [
          "El diseño modular y escalable de esta plataforma, posibilita el intercambio de información con sistemas y aplicaciones corporativas, y permite confeccionar una solución a la medida de cada servicio de emergencia."
        ],
        "features": [],
        "advantages": [],
        "image": "/old-site/solutions/IMG_CallCenter.jpg",
        "imageAlt": "Plataforma de centro de control para gestión de Emergencias",
        "imageSide": "left"
      }
    ]
  },
  "defensa-y-seguridad": {
    "slug": "defensa-y-seguridad",
    "area": "defense-security",
    "eyebrow": "Defensa y seguridad",
    "title": "Altech diseña, desarrolla e integra sistemas y soluciones en el ámbito de la vigilancia y la seguridad de territorios, personas e infraestructuras críticas.",
    "subtitle": "Como especialista en el desarrollo software y la integración de comunicaciones, Altech ha llevado a cabo la implantación de sistemas en entornos móviles y fijos, con capacidad para la detección, identificación y actuación sobre potenciales amenazas o riesgos en tiempo real. Todas las soluciones de Altech disponen de un diseño modular y escalable, y se adaptan a las necesidades y criticidad de cada entorno, por tierra, mar o aire.",
    "heroImage": "/old-site/solutions/IMG_Defensa.jpg",
    "pdfHref": "/old-site/docs/defensa-y-seguridad.pdf",
    "sections": [
      {
        "title": "Sistemas para entorno militar",
        "body": "Altech ha desarrollado un conjunto de aplicaciones y herramientas para las fuerzas armadas, con los más altos niveles de robustez y fiabilidad.",
        "paragraphs": [
          "Estas soluciones de informática y comunicaciones han sido diseñadas para el entorno militar, y engloban desde la vigilancia y control de fronteras, hasta el seguimiento y localización de las unidades móviles en suelo nacional, o en territorios dónde están desplegados."
        ],
        "features": [],
        "advantages": [],
        "image": "/old-site/solutions/IMG_Ejercito.jpg",
        "imageAlt": "Sistemas para entorno militar",
        "imageSide": "left"
      },
      {
        "title": "Sistemas para fuerzas y cuerpos de seguridad",
        "body": "Altech ha desarrollado un conjunto de productos y soluciones para fuerzas y cuerpos de seguridad del estado.",
        "paragraphs": [
          "La experiencia de Altech en comunicaciones seguras y sistemas embarcados de altas prestaciones, le ha permitido implantar soluciones para cuerpos policiales de ámbito estatal, autonómico o local, con características y prestaciones adaptadas a las competencias de cada entorno."
        ],
        "features": [],
        "advantages": [],
        "image": "/old-site/solutions/IMG_Policia.jpg",
        "imageAlt": "Sistemas para fuerzas y cuerpos de seguridad",
        "imageSide": "right"
      },
      {
        "title": "Sistemas de videovigilancia y control de acceso",
        "body": "Altech ha desarrollado un sistema de gestión y control de accesos que permite integrar múltiples tecnologías y definir diferentes niveles de seguridad en función de las necesidades de cada entorno.",
        "paragraphs": [
          "El diseño modular y escalable de esta plataforma y la experiencia de Altech como integrador tecnológico, permite utilizar diferentes sistemas y equipamientos para la protección y control de infraestructuras críticas."
        ],
        "features": [],
        "advantages": [],
        "image": "/old-site/solutions/DSC01084-ed.jpg",
        "imageAlt": "Sistemas de videovigilancia y control de acceso",
        "imageSide": "left"
      }
    ]
  },
  "servicios-urbanos": {
    "slug": "servicios-urbanos",
    "area": "urban-services",
    "eyebrow": "Servicios urbanos",
    "title": "Altech ha desarrollado una solución integral para la gestión de todos los servicios urbanos disponibles en la ciudad.",
    "subtitle": "Esta visión global permite gestionar la ciudad de forma eficiente y sostenible, pudiendo adaptarse la solución a las necesidades y realidad existente en cada núcleo urbano.",
    "heroImage": "/old-site/solutions/IMG_ServiosUrbanos.jpg",
    "pdfHref": "/old-site/docs/servicios-urbanos.pdf",
    "sections": [
      {
        "title": "Gestión del aparcamiento regulado (ORA)",
        "body": "Solución de movilidad para la inspección y gestión de la zona azul, zonas de residentes, zonas DUM y zonas Bus.",
        "paragraphs": [
          "Altech ha desarrollado un conjunto de aplicaciones y herramientas que permiten la supervisión y gestión de las rutas de inspección, así como el análisis de la información obtenida de la vía pública."
        ],
        "features": [],
        "advantages": [],
        "image": "/old-site/solutions/IMG_Aparcamiento.jpg",
        "imageAlt": "Gestión del aparcamiento regulado (ORA)",
        "imageSide": "left"
      },
      {
        "title": "Sistema de gestión del servicio de grúa y depósitos municipales",
        "body": "Solución de movilidad para la gestión y control de la retirada de vehículos en la vía pública, y custodia en depósitos municipales.",
        "paragraphs": [
          "Altech ha desarrollado una aplicación para dispositivos móviles que permite llevar a cabo el seguimiento y registro de la actividad de la grúa, y una plataforma de centro de control para la gestión y análisis de toda la información del servicio y de los depósitos municipales."
        ],
        "features": [],
        "advantages": [],
        "image": "/old-site/solutions/IMG_Grua.jpg",
        "imageAlt": "Sistema de gestión del servicio de grúa y depósitos municipales",
        "imageSide": "right"
      },
      {
        "title": "Sistema de gestión medioambiental",
        "body": "Solución de movilidad para la gestión del servicio de limpieza viaria y recogida de residuos en núcleos urbanos o rurales.",
        "paragraphs": [
          "Altech ha desarrollado un sistema para el control y supervisión de estos servicios en el ámbito de las smart cities, integrando múltiples tecnologías de la información y comunicación, con el objetivo de aumentar la calidad de nuestras ciudades y municipios."
        ],
        "features": [],
        "advantages": [],
        "image": "/old-site/solutions/IMG_Medioambiente.jpg",
        "imageAlt": "Sistema de gestión medioambiental",
        "imageSide": "left"
      }
    ]
  },
}
