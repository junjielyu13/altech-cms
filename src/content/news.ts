/**
 * News articles migrated from the previous altech.es (WordPress) site — the 12
 * most recent posts listed on /noticias/. Slugs keep the old WordPress URLs
 * (old `altech.es/<slug>/` redirects to `/noticias/<slug>`). Spanish only.
 * Shaped to match the Payload `news` collection so it can be imported later.
 */

import type { TextBlock } from '@/content/pages'

export interface NewsArticle {
  slug: string
  title: string
  /** ISO date (YYYY-MM-DD) as published on the old site. */
  date: string
  image: string
  excerpt: string
  blocks: TextBlock[]
}

export const newsArticles: NewsArticle[] = [
  {
    "slug": "plataforma-logistica-park-guell",
    "title": "ALTECH automatiza la gestión del aparcamiento de la Plataforma Logística del Park Güell para B:SM",
    "date": "2026-05-10",
    "image": "/old-site/news/plataforma-logistica-park-guell.jpg",
    "excerpt": "B:SM implanta una solución tecnológica desarrollada por ALTECH para automatizar el control de accesos y la supervisión de la plataforma logística del Park Güell.",
    "blocks": [
      {
        "type": "p",
        "text": "B:SM implanta una solución tecnológica desarrollada por ALTECH para automatizar el control de accesos y la supervisión de la plataforma logística del Park Güell."
      },
      {
        "type": "p",
        "text": "El nuevo sistema de gestión y control de accesos implantado en la plataforma logística del Park Güell, permite automatizar el control de acceso a las 20 plazas de autocar y centralizar en tiempo real la supervisión del aparcamiento."
      },
      {
        "type": "p",
        "text": "El equipamiento suministrado permite gestionar la ocupación de la plataforma logística mediante analítica de vídeo y diferentes mecanismos de control. Además, posibilita una videovigilancia proactiva y una mejor información a los usuarios mediante diferentes paneles de información variable."
      },
      {
        "type": "p",
        "text": "La solución, desarrollada por ALTECH para Barcelona de Serveis Municipals (B:SM) y basada en su plataforma HERMES de seguridad y control de accesos, entra en funcionamiento como parte del plan de mejora de la movilidad turística en el entorno del parque."
      },
      {
        "type": "h3",
        "text": "Una aplicación pensada para todos los visitantes"
      },
      {
        "type": "p",
        "text": "La normativa municipal reserva el acceso a las 20 plazas de autocar —operativas de 8:00 a 18:45 h todos los días— exclusivamente a vehículos con reserva previa y un máximo de 90 minutos de estancia."
      },
      {
        "type": "p",
        "text": "La nueva plataforma digital mejora la antigua gestión manual de vigilancia con una monitorización en tiempo real de toda la actividad de acceso y estancia, resolviendo de raíz las incidencias en las verificaciones, los excesos de tiempo y los problemas de ocupación."
      },
      {
        "type": "p",
        "text": "La implantación de diferentes paneles informativos ofrece a los visitantes información en tiempo real, guiándolos desde su entrada hasta la plaza que deben ocupar. Pudiendo también mostrar diferente información de interés para los usuarios."
      },
      {
        "type": "h3",
        "text": "Automatización integral del acceso y la gestión operativa"
      },
      {
        "type": "p",
        "text": "En los viales de entrada y salida se han instalado barreras motorizadas de uso intensivo, lectores de matrícula OCR, lectores de QR, lazos inductivos de control de presencia, semáforos y un terminal de pago en la salida para gestionar excesos de tiempo."
      },
      {
        "type": "p",
        "text": "El proceso de acceso sigue una secuencia de verificación automatizada: el sistema lee la matrícula del vehículo al aproximarse a la barrera, la contrasta en tiempo real con las reservas confirmadas y gestiona la apertura o denegación de la barrera. En caso de discrepancia, el vehículo puede presentar el código QR de su reserva para completar la verificación."
      },
      {
        "type": "h3",
        "text": "Principales funcionalidades del sistema de gestión"
      },
      {
        "type": "p",
        "text": "La plataforma web Hermes es accesible desde ordenador y dispositivo móvil, y agrupa en un único entorno todas las herramientas de gestión operativa:"
      },
      {
        "type": "ul",
        "items": [
          "Mapa interactivo en tiempo real con el estado de cada plaza. Desde el mapa se puede modificar la plaza asignada, extender la estancia o forzar entrada/salida.",
          "Gestión de reservas con vista de tabla dinámica por franja horaria y vista de lista filtrable por estados, matrículas y fechas.",
          "Control remoto de las barreras: apertura, cierre y bloqueo desde la aplicación web, con programación de horarios automáticos por día de la semana.",
          "Videovigilancia en tiempo real con diferentes modos de visualización, para la detección automática de incidencias.",
          "Listas de vehículos autorizados y buscador instantáneo de matrículas."
        ]
      },
      {
        "type": "h3",
        "text": "Impacto en la movilidad y en la gestión del entorno"
      },
      {
        "type": "p",
        "text": "La automatización del acceso optimiza el uso del espacio, elimina colas en los viales, reduce la presencia de autocares en vía pública y libera al personal de vigilancia de las tareas repetitivas de verificación manual."
      },
      {
        "type": "p",
        "text": "Para B:SM, el proyecto supone un avance en la digitalización de sus operaciones y proporciona trazabilidad completa de cada movimiento en el aparcamiento, en línea con su estrategia de gestión urbana basada en datos."
      }
    ]
  },
  {
    "slug": "app-park-guell-visita-inclusiva",
    "title": "B:SM y ALTECH renuevan la app del PARK GÜELL para garantizar la accesibilidad universal a todos sus visitantes",
    "date": "2026-04-18",
    "image": "/old-site/news/app-park-guell-visita-inclusiva.jpg",
    "excerpt": "Barcelona de Serveis Municipals (B:SM), en colaboración con ALTECH, presenta la nueva aplicación móvil del Park Güell, una herramienta diseñada para transformar la experiencia de visita al emblemático parque de Antoni Ga",
    "blocks": [
      {
        "type": "p",
        "text": "Barcelona de Serveis Municipals (B:SM), en colaboración con ALTECH, presenta la nueva aplicación móvil del Park Güell, una herramienta diseñada para transformar la experiencia de visita al emblemático parque de Antoni Gaudí."
      },
      {
        "type": "p",
        "text": "Este proyecto refuerza la apuesta por la innovación tecnológica aplicada a entornos culturales, facilitando una experiencia más inclusiva, intuitiva y personalizada para todos los visitantes del parque."
      },
      {
        "type": "h3",
        "text": "Una aplicación pensada para todos los visitantes"
      },
      {
        "type": "p",
        "text": "La aplicación ha sido concebida con un enfoque centrado en el usuario, incorporando funcionalidades específicas que permiten adaptar la experiencia a distintas necesidades de accesibilidad, incluyendo diversidad funcional cognitiva, sensorial y de movilidad."
      },
      {
        "type": "p",
        "text": "Entre sus principales características destacan:"
      },
      {
        "type": "ul",
        "items": [
          "Adaptación de contenidos en distintos formatos (texto, audio, vídeo e imágenes)",
          "Lectura fácil y audioguías accesibles",
          "Uso de pictogramas y recursos visuales adaptados",
          "Configuración personalizada de accesibilidad desde el inicio de la experiencia"
        ]
      },
      {
        "type": "p",
        "text": "Esto permite que cualquier visitante, independientemente de sus capacidades, pueda disfrutar del Park Güell de forma autónoma y enriquecida."
      },
      {
        "type": "h3",
        "text": "Navegación inteligente y guiada dentro del parque"
      },
      {
        "type": "p",
        "text": "La aplicación integra un mapa digital interactivo que actúa como eje principal de la navegación. A través de él, los usuarios pueden: Ubicarse en tiempo real dentro del recinto, consultar puntos de interés, seguir itinerarios recomendados según su perfil o necesidades e identificar rutas accesibles o de menor dificultad."
      },
      {
        "type": "p",
        "text": "Además, el sistema permite visualizar diferentes capas de información, facilitando la orientación y mejorando la planificación de la visita."
      },
      {
        "type": "h3",
        "text": "Novedades exclusivas: Noticias, Agenda y Gestión de Tickets"
      },
      {
        "type": "p",
        "text": "Más allá de las funcionalidades de accesibilidad, la nueva app incorpora módulos inéditos que amplían considerablemente su utilidad:"
      },
      {
        "type": "ul",
        "items": [
          "Sección de Noticias y Agenda: La aplicación muestra automáticamente las últimas novedades relacionadas con el Park Güell (restauraciones, cambios de acceso, iniciativas culturales) así como el calendario completo de actividades y eventos: visitas guiadas temáticas, talleres, exposiciones, conciertos y celebraciones especiales.",
          "Gestión de Tickets: La app integra una sección específica para la consulta y adquisición de entradas. Informa de los diferentes tipos de entrada disponibles (general, visita guiada, grupos, etc.) y facilitar el acceso a la plataforma oficial de compra."
        ]
      },
      {
        "type": "h3",
        "text": "Tecnología sin fronteras ni desconexión"
      },
      {
        "type": "p",
        "text": "Para asegurar su utilidad en todo el recinto, la App cuenta con un modo offline completo, permitiendo el acceso a mapas, itinerarios y guías multimedia incluso sin conexión a internet. Además, su arquitectura modular permite la futura incorporación de tecnologías de Realidad Aumentada."
      }
    ]
  },
  {
    "slug": "sistema-its-gestion-grua-malaga",
    "title": "ALTECH implanta un sistema ITS para la gestión operativa de la grúa municipal en Málaga",
    "date": "2026-03-16",
    "image": "/old-site/news/sistema-its-gestion-grua-malaga.jpg",
    "excerpt": "La Sociedad Municipal de Aparcamientos y Servicios de Málaga (SMASSA) ha confiado en ALTECH para el desarrollo, implantación y mantenimiento de un Sistema de Transporte Inteligente (ITS) que permite una gestión más efici",
    "blocks": [
      {
        "type": "p",
        "text": "La Sociedad Municipal de Aparcamientos y Servicios de Málaga (SMASSA) ha confiado en ALTECH para el desarrollo, implantación y mantenimiento de un Sistema de Transporte Inteligente (ITS) que permite una gestión más eficiente, centralizada y trazable del servicio de grúa municipal."
      },
      {
        "type": "p",
        "text": "Este proyecto afianza la trayectoria de ALTECH como proveedor tecnológico especializado en soluciones ITS aplicadas a la movilidad urbana. La actuación se ha centrado en dotar a la ciudad de Málaga de una herramienta tecnológica avanzada para mejorar, en tiempo real, la eficiencia operativa de la flota de grúas, y con ello mejorar la movilidad tanto de los habitantes, como de los visitantes de la ciudad."
      },
      {
        "type": "h3",
        "text": "Una solución diseñada para la operativa urbana"
      },
      {
        "type": "p",
        "text": "El sistema desplegado está compuesto por dos entornos principales, vinculados entre sí:"
      },
      {
        "type": "ul",
        "items": [
          "La plataforma de backoffice basada en ARTEMIS, una solución desarrollada por ALTECH, que centraliza la gestión, seguimiento y planificación del servicio. Permite la monitorización en tiempo real de los recursos móviles, la asignación automatizada de tareas, el control de tiempos de respuesta y la trazabilidad completa de cada actuación.",
          "Aplicación móvil para operativos de campo, que facilita su gestión y comunicación en la vía pública. Esta App dispone de un motor OCR (Reconocimiento Óptico de Caracteres), que permite el reconocimiento automático de matrículas mediante captura de imágenes. La aplicación permite igualmente recibir notificaciones en tiempo real, consultar información georreferenciada, confirmar actuaciones y registrar evidencias con la máxima agilidad, mejorando la coordinación entre recursos de calle y la base operativa."
        ]
      },
      {
        "type": "p",
        "text": "Ambos componentes se integran en una arquitectura modular y escalable que permite su rápida adaptación a distintas realidades operativas, contemplando, incluso, futuras integraciones con otros servicios municipales."
      },
      {
        "type": "h3",
        "text": "Integración geoespacial como eje estratégico"
      },
      {
        "type": "p",
        "text": "El módulo de gestión cartográfica capaz de operar con datos geoespaciales en tiempo real, permite representar visualmente en el backoffice web y sobre un mapa, cualquier información georeferenciada relevante para el servicio (vehículos grúa, infracciones, bases operativas, etc.), también permite establecer áreas de interés y vincularles alarmas y eventos del sistema (entrada o salida de grúas de dicha área, tiempos de servicio…), reduciendo de esta forma tiempos de desplazamiento y optimizando la asignación de recursos."
      },
      {
        "type": "h3",
        "text": "Eficiencia operativa sin aumentar la presión sobre el sistema"
      },
      {
        "type": "p",
        "text": "Este proyecto persigue incrementar la eficiencia y la sostenibilidad del servicio en términos operativos, permitiendo a SMASSA gestionar mejor los recursos disponibles y, por tanto, la fluidez del tráfico y la convivencia en la vía pública."
      },
      {
        "type": "p",
        "text": "Gracias a esta solución, Málaga cuenta ahora con un sistema que permite actuar con mayor precisión, adaptabilidad y control, sobre los servicios asociados a la movilidad del municipio."
      },
      {
        "type": "h3",
        "text": "Un paso más en la transformación digital de la gestión municipal"
      },
      {
        "type": "p",
        "text": "Con esta implantación, ALTECH refuerza su posición como integrador tecnológico capaz de abordar con éxito proyectos ITS de alta complejidad."
      },
      {
        "type": "p",
        "text": "El éxito de este proyecto confirma la capacidad de ALTECH para diseñar e implementar soluciones tecnológicas que permiten alinear las estrategias de movilidad, sostenibilidad y eficiencia, de grandes ciudades como Málaga, con las directrices europeas y la agenda 2030."
      }
    ]
  },
  {
    "slug": "altech-recognition-future-fast-forwar",
    "title": "ALTECH recibe un reconocimiento en el encuentro de Future: Fast Forward por su contribución a la electromovilidad",
    "date": "2026-02-12",
    "image": "/old-site/news/altech-recognition-future-fast-forwar.jpeg",
    "excerpt": "En ALTECH hemos participado en la jornada Future: Fast Forward: acelera hacia la electromovilidad, organizada por la Agrupación Future: Fast Forward (F3), un encuentro estratégico para compartir avances, visión y próximo",
    "blocks": [
      {
        "type": "p",
        "text": "En ALTECH hemos participado en la jornada Future: Fast Forward: acelera hacia la electromovilidad, organizada por la Agrupación Future: Fast Forward (F3), un encuentro estratégico para compartir avances, visión y próximos retos en el ámbito de la movilidad eléctrica en España."
      },
      {
        "type": "p",
        "text": "La jornada estuvo presidida por Marc Riera, presidente de la Agrupación F3, junto al Secretario de Estado de Industria, Jordi García Brustenga, y el Subsecretario de Industria y Turismo, Pablo Garde Lobo, en un acto que reunió a empresas, instituciones y representantes clave del ecosistema industrial."
      },
      {
        "type": "p",
        "text": "Durante el evento se pusieron en valor los hitos alcanzados por la Agrupación y se analizaron los desafíos y oportunidades que afronta el sector para consolidar en España el liderazgo en vehículo eléctrico y conectado. Asimismo, se destacó la importancia de la colaboración público-privada como motor de transformación industrial."
      },
      {
        "type": "p",
        "text": "Uno de los momentos más relevantes fue la entrega de reconocimientos a empresas que forman parte del proyecto. En este contexto, ALTECH recibió un reconocimiento por su contribución a la iniciativa, un gesto que refuerza nuestro compromiso con el desarrollo de soluciones de movilidad inteligente, infraestructuras conectadas y tecnología aplicada a entornos industriales y urbanos."
      },
      {
        "type": "p",
        "text": "Formar parte de este ecosistema colaborativo nos permite seguir creciendo, aportar innovación real y trabajar de manera coordinada para acelerar la transformación del sector."
      },
      {
        "type": "p",
        "text": "Seguimos avanzando."
      }
    ]
  },
  {
    "slug": "nueva-plataforma-dum",
    "title": "Llega la nueva plataforma DUM para transformar la movilidad y la logística de los municipios catalanes",
    "date": "2026-01-05",
    "image": "/old-site/news/nueva-plataforma-dum.png",
    "excerpt": "ALTECH colabora con la ATM del área de Barcelona en el desarrollo de la nueva plataforma DUM (Distribución Urbana de Mercancías). Este proyecto nace como un hub de integración y consulta de datos sobre movilidad y logíst",
    "blocks": [
      {
        "type": "p",
        "text": "ALTECH colabora con la ATM del área de Barcelona en el desarrollo de la nueva plataforma DUM (Distribución Urbana de Mercancías). Este proyecto nace como un hub de integración y consulta de datos sobre movilidad y logística para los municipios catalanes."
      },
      {
        "type": "p",
        "text": "La herramienta, que evolucionará el actual VisorDUM, tiene previsto su lanzamiento durante el primer semestre de 2026. Su objetivo es ofrecer soluciones avanzadas tanto a ayuntamientos como a transportistas, consultoras y ciudadanos para mejorar la planificación del transporte de mercancías."
      },
      {
        "type": "h3",
        "text": "Innovación y arquitectura modular"
      },
      {
        "type": "p",
        "text": "La plataforma destaca por ser pionera en el país al utilizar los estándares internacionales de la Open Mobility Foundation (OMF). Su diseño se basa en una arquitectura modular y escalable que permite una integración sencilla con terceros sin comprometer la seguridad ni la usabilidad."
      },
      {
        "type": "p",
        "text": "Entre sus principales características técnicas se encuentran:"
      },
      {
        "type": "ul",
        "items": [
          "Gestión de datos personalizada: Cada entidad local será propietaria y gestora de su información mediante roles y jerarquías de usuario.",
          "Información en tiempo real: Visualización de los KPI más relevantes y el estado de la movilidad al instante.",
          "App para profesionales: Una aplicación móvil multiidioma (catalán, castellano, inglés) diseñada para que los transportistas optimicen sus rutas y entregas.",
          "Sinergias logísticas: Colaboración con CIMALSA para mejorar la información sobre aparcamientos de vehículos pesados"
        ]
      },
      {
        "type": "h3",
        "text": "¿Qué podrán consultar los usuarios?"
      },
      {
        "type": "p",
        "text": "A través de una interfaz interactiva, los usuarios podrán filtrar y visualizar parámetros críticos para la operativa diaria en la ubicación y franja horaria que deseen:"
      },
      {
        "type": "ul",
        "items": [
          "Zonas de carga y descarga (CiD/DUM) y áreas peatonales.",
          "Normativa vigente sobre limitaciones de acceso para furgonetas y camiones.",
          "Zonas de Bajas Emisiones (ZBE) e itinerarios de mercancías peligrosas.",
          "Cortes planificados, como obras, eventos o mercados ambulantes.",
          "Puntos de entrega y taquillas (lockers), además de mapas de calor de movilidad logística."
        ]
      },
      {
        "type": "p",
        "text": "El gran reto de este proyecto es la captación y armonización de datos de orígenes muy diversos para ofrecer una herramienta operativa, valiosa y perdurable para todos los agentes implicados."
      }
    ]
  },
  {
    "slug": "altech-implementa-con-exito-un-sistema-de-gestion-de-seguridad-de-la-informacion-sgsi",
    "title": "ALTECH implementa con éxito un Sistema de Gestión de Seguridad de la Información (SGSI)",
    "date": "2025-07-01",
    "image": "/old-site/news/altech-implementa-con-exito-un-sistema-de-gestion-de-seguridad-de-la-informacion-sgsi.jpg",
    "excerpt": "ALTECH implementa con éxito un Sistema de Gestión de Seguridad de la Información (SGSI), acorde a las certificaciones ENS e ISO 27001.",
    "blocks": [
      {
        "type": "p",
        "text": "ALTECH implementa con éxito un Sistema de Gestión de Seguridad de la Información (SGSI), acorde a las certificaciones ENS e ISO 27001."
      },
      {
        "type": "p",
        "text": "En un paso crucial para consolidar nuestra posición como socio tecnológico de confianza, anunciamos con orgullo la implementación de un SGSI y la obtención de las certificaciones del Esquema Nacional de Seguridad (ENS) y la norma internacional ISO/IEC 27001. Consolidamos de esta forma nuestra firme apuesta por la seguridad de la información, fundamental en entornos de desarrollo tecnológico con gestión de información sensible."
      },
      {
        "type": "p",
        "text": "La implementación de un SGSI, y la consecución de ambas certificaciones, es el resultado de nuestro compromiso, como empresa, con la mejora continua de nuestros procesos. El ENS establece el marco común de seguridad en el sector público español, garantizando la confidencialidad, integridad y disponibilidad de la información y los servicios que gestionamos para múltiples organismos públicos. Por su parte, la ISO 27001, es un estándar de referencia internacional, que avala la implementación de un robusto SGSI, basado en la evaluación y gestión continua de riesgos."
      },
      {
        "type": "h3",
        "text": "Apostamos por la prevención"
      },
      {
        "type": "p",
        "text": "La seguridad en el tratamiento de la información es clave para la tranquilidad de nuestros clientes, proveedores y socios tecnológicos. Para nuestros clientes, especialmente cuando se trata de administraciones públicas, esta doble certificación se traduce en:"
      },
      {
        "type": "ul",
        "items": [
          "Cumplimiento legal riguroso: Aseguramos la total observancia de los requisitos de seguridad legalmente exigidos para trabajar con datos e infraestructuras públicas.",
          "Gestión proactiva de riesgos: Identificamos y mitigamos amenazas de forma sistemática, protegiendo los datos sensibles de los usuarios contra ciberataques, pérdidas o accesos no autorizados."
        ]
      },
      {
        "type": "p",
        "text": "La transformación digital de los servicios públicos es una realidad, la “adopción” de estos nuevos escenarios, por parte de los usuarios, es imprescindible para la optimización de los recursos; proteger la seguridad de la información que se gestiona es clave para garantizar la confianza y un uso proactivo por parte de los usuarios."
      },
      {
        "type": "p",
        "text": "En ALTECH, entendemos que la seguridad no es negociable, y es un aspecto clave para garantizar el éxito de los proyectos. La implementación del SGSI es, para ALTECH, un paso más para consolidar la excelencia de nuestras soluciones, ofreciendo la máxima calidad, fiabilidad y seguridad."
      }
    ]
  },
  {
    "slug": "nuevo-sistema-de-control-de-accesos-para-el-muelle-de-baleares-del-puerto-de-tarragona",
    "title": "Nuevo sistema de control de accesos para el Muelle de Baleares del Puerto de Tarragona",
    "date": "2025-03-01",
    "image": "/old-site/news/nuevo-sistema-de-control-de-accesos-para-el-muelle-de-baleares-del-puerto-de-tarragona.jpg",
    "excerpt": "ALTECH refuerza la seguridad y eficiencia del Puerto de Tarragona con un nuevo sistema de control de accesos para el Muelle de Baleares.",
    "blocks": [
      {
        "type": "p",
        "text": "ALTECH refuerza la seguridad y eficiencia del Puerto de Tarragona con un nuevo sistema de control de accesos para el Muelle de Baleares."
      },
      {
        "type": "p",
        "text": "La Autoridad Portuaria de Tarragona (APT), confía nuevamente en ALTECH en su apuesta por la innovación tecnológica de sus infraestructuras, implantando un avanzado sistema de control de accesos en la terminal de cruceros, ubicada en el Muelle de Baleares. El objetivo: mejorar la seguridad del recinto portuario y optimizar el flujo de vehículos con soluciones inteligentes, robustas y fiables."
      },
      {
        "type": "p",
        "text": "El Puerto de Tarragona en una apuesta clara por la seguridad y la eficiencia, refuerza sus mecanismos de control ampliando en número de emplazamientos gestionados con la plataforma HERMES, solución diseñada y desarrollada por ALTECH específicamente para el control y la gestión de accesos."
      },
      {
        "type": "p",
        "text": "La solución implantada por ALTECH combina tanto elementos físicos de última generación, como una plataforma de software personalizable (HERMES). El nuevo sistema regula tanto la entrada y salida de vehículos, mediante el reconocimiento automático de matrículas (LPR), como el acceso de personas mediante tarjeta de acreditación RFID. La infraestructura de control incluye diferentes elementos y tecnologías: barreras de uso intensivo, puertas motorizadas, semáforos LED, paneles de mensaje variable y cámaras de seguridad."
      },
      {
        "type": "p",
        "text": "En ALTECH no solo hemos personalizado la solución HERMES para ceñirnos a las características y necesidades de la APT, también hemos llevado a cabo la obra civil y los trabajos de instalación necesarios, para asegurar la perfecta integración de todos los elementos tecnológicos en el entorno portuario."
      },
      {
        "type": "p",
        "text": "Esta actuación refuerza la seguridad del Puerto de Tarragona y permite una gestión más fluida, automatizada y trazable de los accesos, adaptándose a los estándares más exigentes."
      },
      {
        "type": "p",
        "text": "Tecnología al servicio de los usuarios."
      }
    ]
  },
  {
    "slug": "altech-equipa-a-la-ume-con-tecnologia-de-vanguardia-en-colaboracion-con-renault-trucks",
    "title": "ALTECH equipa a la UME con tecnología de vanguardia en colaboración con Renault Trucks",
    "date": "2024-12-01",
    "image": "/old-site/news/altech-equipa-a-la-ume-con-tecnologia-de-vanguardia-en-colaboracion-con-renault-trucks.jpg",
    "excerpt": "En un nuevo hito de innovación y compromiso con la seguridad nacional, ALTECH, en colaboración con Renault Trucks, ha suministrado e instalado 10 sistemas de posicionamiento 2.0 de última generación en vehículos VMI (Veh",
    "blocks": [
      {
        "type": "p",
        "text": "En un nuevo hito de innovación y compromiso con la seguridad nacional, ALTECH, en colaboración con Renault Trucks, ha suministrado e instalado 10 sistemas de posicionamiento 2.0 de última generación en vehículos VMI (Vehículos Medios de Intervención), de la Unidad Militar de Emergencias (UME)."
      },
      {
        "type": "p",
        "text": "Los nuevos sistemas embarcados, diseñados específicamente para entornos operativos extremos, cuentan con homologación militar y ofrecen una solución integral de comunicación y navegación, para la gestión avanzada del vehículo en situaciones críticas. Estos nuevos dispositivos cuentan entre otras funcionalidades con:"
      },
      {
        "type": "ul",
        "items": [
          "Geoposicionamiento de alta precisión.",
          "Telemetría en tiempo real.",
          "Comunicaciones multicanal (LTE, Tetrapol e INMARSAT).",
          "Base de datos táctica.",
          "Navegación asistida."
        ]
      },
      {
        "type": "p",
        "text": "Gracias a sus prestaciones la UME puede actuar con mayor rapidez, eficacia y coordinación durante intervenciones de emergencia, como desastres naturales o colapsos estructurales. La integración de estos sistemas supone un salto cualitativo en las capacidades operativas de la UME, facilitando la toma de decisiones y la coordinación eficiente entre equipos desplazados sobre el terreno."
      },
      {
        "type": "p",
        "text": "“En momentos, donde cada segundo cuenta, dotar a los equipos de intervención con tecnología robusta y fiable no es un lujo, es una necesidad”, afirma un portavoz de ALTECH."
      },
      {
        "type": "p",
        "text": "Gracias a la colaboración con Renault Trucks, los vehículos VMI no solo cuentan con una base mecánica robusta, sino también con un sistema de comunicación de última generación, eficiente y seguro."
      },
      {
        "type": "p",
        "text": "Con este proyecto, ALTECH reafirma su posición como referente en soluciones tecnológicas para los organismos encargados de garantizar la seguridad de la ciudadanía y el territorio."
      }
    ]
  },
  {
    "slug": "altech-pone-en-marcha-el-sistema-its-de-gestion-de-gruas-desarrollado-para-la-emt-de-madrid",
    "title": "ALTECH pone en marcha el sistema ITS de gestión de grúas desarrollado para la EMT de Madrid",
    "date": "2024-09-15",
    "image": "/old-site/news/altech-pone-en-marcha-el-sistema-its-de-gestion-de-gruas-desarrollado-para-la-emt-de-madrid.png",
    "excerpt": "La Empresa de Transportes de Madrid (EMT) ha depositado su confianza en ALTECH para el desarrollo, implantación y mantenimiento del nuevo Sistema de Transporte Inteligente (ITS) para la grúa municipal de la ciudad de Mad",
    "blocks": [
      {
        "type": "p",
        "text": "La Empresa de Transportes de Madrid (EMT) ha depositado su confianza en ALTECH para el desarrollo, implantación y mantenimiento del nuevo Sistema de Transporte Inteligente (ITS) para la grúa municipal de la ciudad de Madrid."
      },
      {
        "type": "p",
        "text": "Este proyecto aplica tecnología inteligente a los entornos urbanos, contribuyendo directamente a una movilidad más eficiente, trazable y sostenible en una de las principales capitales europeas."
      },
      {
        "type": "p",
        "text": "La solución personalizada para la EMT, permite la gestión integral y la optimización del servicio de grúa municipal. Basado en la plataforma tecnológica ARTEMIS diseñada y desarrollada por ALTECH, el sistema integra un backoffice avanzado, una app móvil diseñada con enfoque UX/UI y un núcleo de servicios centrales que conectan todos los puntos del ecosistema operativo."
      },
      {
        "type": "p",
        "text": "Con esta implantación, se facilita a la EMT una herramienta con un alto valor estratégico que mejora significativamente la trazabilidad de los servicios, la coordinación de equipos y la toma de decisiones en tiempo real. La solución ha sido concebida para adaptarse a las dinámicas propias del entorno urbano, con especial foco en la eficiencia, la agilidad de respuesta y la mejora de la convivencia en el espacio público."
      },
      {
        "type": "p",
        "text": "Una de las funcionalidades más destacadas del sistema es el cálculo inteligente de rutas, que permite a las grúas desplazarse de forma optimizada tanto a los servicios como a las bases, minimizando tiempos muertos y mejorando la planificación operativa. Asimismo, el sistema permite una comunicación directa, segura y eficaz entre el centro de control y los operativos de calle."
      },
      {
        "type": "p",
        "text": "El proyecto también contempla la gestión de imágenes y documentación asociada a cada servicio, facilitando un control exhaustivo y digital de las actuaciones. La migración desde el sistema anterior se ha realizado de forma escalonada, asegurando la continuidad del servicio en todo momento, y ha estado acompañada de un plan de formación y comunicación adaptado a cada perfil implicado en el proceso."
      },
      {
        "type": "p",
        "text": "En ALTECH entendemos la tecnología como un habilitador del cambio, y este proyecto es una muestra de cómo, mediante soluciones robustas y adaptadas, podemos mejorar tanto la operativa interna de los servicios públicos como la calidad de vida en las ciudades. Estamos convencidos de que esta colaboración con EMT no solo fortalece su capacidad de gestión, sino que también posiciona a Madrid en la vanguardia de la movilidad urbana."
      }
    ]
  },
  {
    "slug": "altech-desarrolla-el-nuevo-sistema-de-posicionamiento-de-los-vehiculos-de-la-ume",
    "title": "ALTECH desarrolla el nuevo sistema de posicionamiento de los vehículos de la UME",
    "date": "2024-09-05",
    "image": "/old-site/news/altech-desarrolla-el-nuevo-sistema-de-posicionamiento-de-los-vehiculos-de-la-ume.jpg",
    "excerpt": "La UME ha implantado un nuevo sistema de posicionamiento de flotas en sus nuevos vehículos. El sistema desarrollado por ALTECH permitirá conocer en tiempo real la ubicación de los efectivos móviles, mejorando la eficacia",
    "blocks": [
      {
        "type": "p",
        "text": "La UME ha implantado un nuevo sistema de posicionamiento de flotas en sus nuevos vehículos. El sistema desarrollado por ALTECH permitirá conocer en tiempo real la ubicación de los efectivos móviles, mejorando la eficacia y la seguridad durante los operativos de emergencias."
      },
      {
        "type": "p",
        "text": "ALTECH, en colaboración con la Unidad Médica de Emergencias (UME) ha desarrollado un sistema de posicionamiento de flotas para el sector de las emergencias compuesto por un equipo de geolocalización desarrollado y configurado por ALTECH y por una aplicación Tablet diseñada por el equipo de UX/UI para mejorar la experiencia de usuario. Estas soluciones, permitirán a la UME conocer la ubicación exacta de cada activo móvil que se encuentre gestionando una emergencia."
      },
      {
        "type": "p",
        "text": "El equipo de geolocalización AL10 de ALTECH, ha sido desarrollado y configurado para integrarse con el resto de sistemas y tecnologías que actualmente utiliza la UME. Dispone de tres vías de comunicación disponibles; LTE, Tetrapol e IsatData Pro, donde el firmware es capaz de elegir el canal óptimo según las políticas definidas. Esto garantiza una cobertura óptima en cualquier entorno y situación."
      },
      {
        "type": "p",
        "text": "La aplicación embarcada para Tablet, permitirá a los operadores de los vehículos de la UME monitorizar en todo momento el correcto funcionamiento del sistema de posicionamiento, y garantizar las comunicaciones locales y con el Puesto de Mando Central. Las principales funcionalidades de la aplicación son:"
      },
      {
        "type": "ul",
        "items": [
          "Sistema de autentificación para cada usuario, para garantizar la seguridad de acceso a la misma.",
          "Conectividad y supervisión constante del estado de las comunicaciones, tanto a nivel local como remoto.",
          "Mensajería. Permite el intercambio de mensajes, asegurando una comunicación fluida y eficiente en todas las etapas de la operación.",
          "Navegación asistida a los operadores para dirigir de manera precisa los vehículos, optimizando los tiempos de respuesta y la eficiencia en cada asistencia.",
          "Alarmas. Permite el envío de alarmas al centro de control para garantizar una respuesta rápida y coordinada ante situaciones críticas."
        ]
      },
      {
        "type": "p",
        "text": "En conjunto, la solución desarrollada por ALTECH, permitirá a la UME conocer la ubicación exacta de cada dispositivo móvil en cualquier momento y ante cualquier situación. Esta innovación reafirma el compromiso de ALTECH y de la UME con la excelencia y el servicio público."
      }
    ]
  },
  {
    "slug": "altech-actualiza-y-mejora-los-sistemas-de-control-de-acceso-del-puerto-de-tarragona",
    "title": "ALTECH actualiza y mejora los sistemas de control de acceso del Puerto de Tarragona",
    "date": "2023-11-01",
    "image": "/old-site/news/altech-actualiza-y-mejora-los-sistemas-de-control-de-acceso-del-puerto-de-tarragona.jpg",
    "excerpt": "ALTECH ha finalizado con éxito la actualización y mejora de los sistemas de control de acceso de Levante y de la Lonja de pescadores en el Puerto de Tarragona. Esta renovación ha supuesto una mejora significativa tanto e",
    "blocks": [
      {
        "type": "p",
        "text": "ALTECH ha finalizado con éxito la actualización y mejora de los sistemas de control de acceso de Levante y de la Lonja de pescadores en el Puerto de Tarragona. Esta renovación ha supuesto una mejora significativa tanto en la entrada como en la salida de vehículos y peatones, adaptándose a las nuevas tecnologías y a las distintas necesidades operativas del puerto en función del horario."
      },
      {
        "type": "p",
        "text": "Durante el horario diurno, el acceso cuenta con presencia de personal, mientras que en el horario nocturno el sistema opera de forma totalmente automatizada mediante un sistema desasistido de verificación, garantizando así seguridad y eficiencia las 24 horas del día."
      },
      {
        "type": "p",
        "text": "ALTECH ha suministrado tanto los elementos físicos del sistema (tótems, cámaras, semáforo, barreras…), como la solución tecnológica que los opera (HERMES). ALTECH ha desarrollado una plataforma de software diseñada para gestionar los accesos de forma inteligente y segura. Entre las funcionalidades más destacadas de HERMES se encuentra la identificación automática de personas (mediante tarjetas RFID, o datos biométricos) y el reconocimiento de vehículos (mediante la lectura de matrículas), herramientas clave para agilizar el paso de vehículos y personas autorizadas y reforzar los protocolos de seguridad. HERMES dispone de otras integraciones y características que la convierten en una solución fiable, flexible y escalable, para todo tipo de emplazamientos y accesos a infraestructuras críticas."
      },
      {
        "type": "p",
        "text": "“Con este proyecto reforzamos nuestro compromiso con la innovación tecnológica aplicada a la seguridad en infraestructuras críticas”, señalan desde ALTECH. La culminación con éxito de este proyecto representa un paso más en la consolidación de ALTECH como proveedor de soluciones tecnológicas altamente especializadas."
      }
    ]
  },
  {
    "slug": "altech-inaugura-sus-nuevas-oficinas-en-la-calle-alaba",
    "title": "ALTECH inaugura sus nuevas oficinas en la calle Àlaba del distrito 22@",
    "date": "2023-05-01",
    "image": "/old-site/news/altech-inaugura-sus-nuevas-oficinas-en-la-calle-alaba.jpg",
    "excerpt": "En ALTECH estamos de enhorabuena: estrenamos nuevas oficinas en la calle Àlaba, en pleno distrito tecnológico 22@ de Barcelona. Esta mudanza marca un hito en nuestra trayectoria y refuerza nuestro compromiso por seguir c",
    "blocks": [
      {
        "type": "p",
        "text": "En ALTECH estamos de enhorabuena: estrenamos nuevas oficinas en la calle Àlaba, en pleno distrito tecnológico 22@ de Barcelona. Esta mudanza marca un hito en nuestra trayectoria y refuerza nuestro compromiso por seguir creciendo e innovando en uno de los entornos tecnológicos más dinámicos de Europa."
      },
      {
        "type": "p",
        "text": "Nuestro recorrido comenzó en 2010, en unas primeras oficinas ubicadas en Sant Cugat. Aquel espacio, aunque breve en el tiempo, fue el germen de nuestra empresa y el inicio de un proyecto que no ha dejado de evolucionar. Con la incorporación de los primeros miembros del equipo, trasladamos nuestra sede a Barcelona. En 2015 consolidamos nuestra presencia en la ciudad condal con un nuevo traslado, esta vez a la calle Sancho de Ávila, ya en el emblemático distrito del 22@. Esta nueva oficina ha sido nuestra sede los últimos 8 años, durante los cuales el equipo no ha dejado de crecer. Hoy nuevamente nos trasladamos, aunque no muy lejos y sin abandonar el que ya consideramos nuestro “barrio”."
      },
      {
        "type": "p",
        "text": "Nuestras nuevas instalaciones de la calle Àlaba 140 dan la bienvenida al equipo con dos plantas amplias y luminosas, y un marcado carácter industrial; que ofrecen al equipo las mejores condiciones para fomentar la colaboración, la creatividad y la productividad. La excelente comunicación de la ubicación facilita el acceso a nuestro equipo, así como a colaboradores y clientes, reforzando nuestro objetivo de mantener un formato de trabajo “híbrido”, flexible y preparado para los desafíos del futuro"
      },
      {
        "type": "p",
        "text": "Desde ALTECH afrontamos esta nueva etapa con entusiasmo, convencidos de que este nuevo espacio nos permitirá crecer de forma orgánica hacia un futuro lleno de grandes logros y éxitos."
      }
    ]
  }
]

export function getNewsArticle(slug: string): NewsArticle | undefined {
  return newsArticles.find((a) => a.slug === slug)
}
