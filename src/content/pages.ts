/**
 * Long-form page content migrated from the previous altech.es (WordPress) site:
 * legal texts and the quality policy. Spanish only — the old site had no
 * en/ca versions, and legal texts are not machine-translated.
 *
 * Shaped as simple rich-text blocks so it can later move to a Payload
 * `pages` collection (richText field) without changing the presentation.
 */

export type TextBlock =
  | { type: 'h' | 'h3' | 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'table'; rows: string[][] }

export interface TextPage {
  title: string
  /** "Última actualización" date as printed on the old site. */
  updated?: string | null
  blocks: TextBlock[]
}

export interface DownloadLink {
  label: string
  href: string
}

export const legalPages: Record<string, TextPage> = {
  "aviso-legal": {
    "title": "Aviso legal",
    "updated": "01 de julio de 2025",
    "blocks": [
      {
        "type": "h",
        "text": "Introducción"
      },
      {
        "type": "p",
        "text": "En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), ALTECH SOLUTIONS AND CONSULTING SL informa que es titular del sitio web. De acuerdo con la exigencia del artículo 10 de la citada Ley, ALTECH SOLUTIONS AND CONSULTING SL informa de los siguientes datos:"
      },
      {
        "type": "ul",
        "items": [
          "RAZÓN SOCIAL: ALTECH SOLUTIONS AND CONSULTING S.L.",
          "NIF: B65288078",
          "DIRECCIÓN POSTAL: C/ Àlaba 140, Planta 7ª, 08018 Barcelona (España)",
          "DIRECCIÓN ELECTRÓNICA: altech@altech.es",
          "TELÉFONOS: 935 019 844",
          "REGISTRO MERCANTIL: Sociedad Inscrita en el Registro Mercantil de Barcelona, Tomo 41772, folio 98, hoja 396564",
          "OBJETO PRINCIPAL: Diseño, desarrollo e integración de sistemas y soluciones en el ámbito de las Tecnologías de la Información y la Comunicación (TIC)"
        ]
      },
      {
        "type": "h",
        "text": "Usuario y régimen de responsabilidades"
      },
      {
        "type": "p",
        "text": "La navegación, acceso y uso por el sitio web de ALTECH SOLUTIONS AND CONSULTING SL confiere la condición de usuario, por la que se aceptan, desde la navegación por el sitio web de ALTECH SOLUTIONS AND CONSULTING SL, todas las condiciones de uso aquí establecidas sin perjuicio de la aplicación de la correspondiente normativa de obligado cumplimiento legal según el caso."
      },
      {
        "type": "p",
        "text": "El sitio web de ALTECH SOLUTIONS AND CONSULTING SL proporciona gran diversidad de información, servicios y datos. El usuario asume su responsabilidad en el uso correcto del sitio web. Esta responsabilidad se extenderá a:"
      },
      {
        "type": "ul",
        "items": [
          "La veracidad y licitud de las informaciones aportadas por el usuario en los formularios extendidos por ALTECH SOLUTIONS AND CONSULTING SL para el acceso a ciertos contenidos o servicios ofrecidos por el web.",
          "El uso de la información, servicios y datos ofrecidos por ALTECH SOLUTIONS AND CONSULTING SL contrariamente a lo dispuesto por las presentes condiciones, la Ley, la moral, las buenas costumbres o el orden público, o que de cualquier otro modo puedan suponer lesión de los derechos de terceros o del mismo funcionamiento del sitio web."
        ]
      },
      {
        "type": "h",
        "text": "Política de enlaces y exenciones de responsabilidad"
      },
      {
        "type": "p",
        "text": "ALTECH SOLUTIONS AND CONSULTING SL no se hace responsable del contenido de los sitios web a los que el usuario pueda acceder a través de los enlaces establecidos en su sitio web y declara que en ningún caso procederá a examinar o ejercitar ningún tipo de control sobre el contenido de otros sitios de la red. Asimismo, tampoco garantizará la disponibilidad técnica, exactitud, veracidad, validez o legalidad de sitios ajenos a su propiedad a los que se pueda acceder por medio de los enlaces."
      },
      {
        "type": "p",
        "text": "ALTECH SOLUTIONS AND CONSULTING SL declara haber adoptado todas las medidas necesarias para evitar cualquier daño a los usuarios de su sitio web, que pudieran derivarse de la navegación por su sitio web. En consecuencia, ALTECH SOLUTIONS AND CONSULTING SL no se hace responsable, en ningún caso, de los eventuales daños que por la navegación por Internet pudiera sufrir el usuario."
      },
      {
        "type": "h",
        "text": "Modificaciones"
      },
      {
        "type": "p",
        "text": "ALTECH SOLUTIONS AND CONSULTING SL se reserva el derecho a realizar las modificaciones que considere oportunas, sin aviso previo, en el contenido de su sitio web. Tanto en lo referente a los contenidos del sitio web, como en las condiciones de uso del mismo, o en las condiciones generales de contratación. Dichas modificaciones podrán realizarse a través de su sitio web por cualquier forma admisible en derecho y serán de obligado cumplimiento durante el tiempo en que se encuentren publicadas en el web y hasta que no sean modificadas válidamente por otras posteriores."
      },
      {
        "type": "h",
        "text": "Propiedad intelectual e industrial"
      },
      {
        "type": "p",
        "text": "ALTECH SOLUTIONS AND CONSULTING SL por sí misma o como cesionaria, es titular de todos los derechos de propiedad intelectual e industrial de su página web, así como de los elementos contenidos en la misma (a título enunciativo, imágenes, sonido, audio, vídeo, software o textos; marcas o logotipos, combinaciones de colores, estructura y diseño, selección de materiales usados, programas de ordenador necesarios para su funcionamiento, acceso y uso, etc.), titularidad de ALTECH SOLUTIONS AND CONSULTING SL. Serán, por consiguiente, obras protegidas como propiedad intelectual por el ordenamiento jurídico español, siéndoles aplicables tanto la normativa española y comunitaria en este campo, como los tratados internacionales relativos a la materia y suscritos por España."
      },
      {
        "type": "p",
        "text": "Todos los derechos reservados. En virtud de lo dispuesto en la Ley de Propiedad Intelectual, quedan expresamente prohibidas la reproducción, la distribución y la comunicación pública, incluida su modalidad de puesta a disposición, de la totalidad o parte de los contenidos de esta página web, con fines comerciales, en cualquier soporte y por cualquier medio técnico, sin la autorización de ALTECH SOLUTIONS AND CONSULTING SL."
      },
      {
        "type": "p",
        "text": "El usuario se compromete a respetar los derechos de Propiedad Intelectual e Industrial titularidad de ALTECH SOLUTIONS AND CONSULTING SL. Podrá visualizar los elementos del portal e incluso imprimirlos, copiarlos y almacenarlos en el disco duro de su ordenador o en cualquier otro soporte físico siempre y cuando sea, única y exclusivamente, para su uso personal y privado. El usuario deberá abstenerse de suprimir, alterar, eludir o manipular cualquier dispositivo de protección o sistema de seguridad que estuviera instalado en las páginas de ALTECH SOLUTIONS AND CONSULTING SL."
      },
      {
        "type": "h",
        "text": "Acciones legales, legislación aplicable y jurisdicción"
      },
      {
        "type": "p",
        "text": "ALTECH SOLUTIONS AND CONSULTING SL se reserva, asimismo, la facultad de presentar las acciones civiles o penales que considere oportunas por la utilización indebida de su sitio web y contenidos, o por el incumplimiento de las presentes condiciones."
      },
      {
        "type": "p",
        "text": "La relación entre el usuario y el prestador se regirá por la normativa vigente y de aplicación en el territorio español. De surgir cualquier controversia las partes podrán someter sus conflictos a arbitraje o acudir a la jurisdicción ordinaria cumpliendo con las normas sobre jurisdicción y competencia al respecto. ALTECH SOLUTIONS AND CONSULTING SL tiene su domicilio en BARCELONA, España."
      },
      {
        "type": "p",
        "text": "Los contratos celebrados por vía electrónica en los que intervenga como parte un consumidor se presumirán celebrados en el lugar en que éste tenga su residencia habitual."
      },
      {
        "type": "p",
        "text": "Los contratos electrónicos entre empresarios o profesionales, en defecto de pacto entre las partes, se presumirán celebrados en el lugar en que esté establecido el prestador de servicios."
      }
    ]
  },
  "politica-de-cookies": {
    "title": "Política de cookies",
    "updated": "01 de julio de 2025",
    "blocks": [
      {
        "type": "p",
        "text": "Conforme a lo dispuesto en el artículo 22.2 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE) vigente, ALTECH SOLUTIONS AND CONSULTING SL debe cumplir con la obligación de informar sobre las cookies que utiliza y sus finalidades."
      },
      {
        "type": "p",
        "text": "Este sitio web utiliza cookies y/o tecnologías similares que almacenan y recuperan información cuando navegas. Las cookies permiten a una página web, entre otras cosas, almacenar y recuperar información sobre los hábitos de navegación de un Usuario o de su equipo y, dependiendo de la información que contenga y de la forma en que utilice su equipo, pueden utilizarse para reconocer al Usuario."
      },
      {
        "type": "p",
        "text": "Las cookies son esenciales para el funcionamiento de internet, aportando innumerables ventajas en la prestación de servicios interactivos, facilitándole al Usuario la navegación y usabilidad de nuestra web."
      },
      {
        "type": "p",
        "text": "Puede ver, modificar o revocar las preferencias sobre cookies seleccionadas previamente pulsando en Configurar cookies."
      },
      {
        "type": "p",
        "text": "La información que le proporcionamos a continuación, le ayudará a comprender los diferentes tipos de cookies:"
      },
      {
        "type": "table",
        "rows": [
          [
            "TIPOS DE COOKIES"
          ],
          [
            "SEGÚN LA ENTIDAD QUE LAS GESTIONE",
            "Cookies propias",
            "Son aquellas que se envían al equipo terminal del usuario desde un equipo o dominio gestionado por el propio editor y desde el que se presta el servicio solicitado por el usuario."
          ],
          [
            "Cookies de tercero",
            "Son aquellas que se envían al equipo terminal del usuario desde un equipo o dominio que no es gestionado por el editor, sino por otra entidad que trata los datos obtenidos a través de las cookies"
          ],
          [
            "SEGÚN EL PLAZO DE TIEMPO QUE PERMANEZCAN ACTIVADAS",
            "Cookies de sesión",
            "Son aquellas diseñadas para recabar y almacenar datos mientras el usuario accede a una página web. Se suelen emplear para almacenar información que solo interesa conservar para la prestación del servicio solicitado por el usuario en una sola ocasión (por ejemplo, una lista de productos adquiridos) y desaparecen al terminar la sesión."
          ],
          [
            "Cookies persistentes",
            "Son aquellas en las que los datos siguen almacenados en el terminal y pueden ser accedidos y tratados durante un periodo definido por el responsable de la cookie, y que puede ir de unos minutos a varios años."
          ],
          [
            "SEGÚN SU FINALIDAD",
            "Cookies técnicas",
            "Son aquellas que permiten al usuario la navegación a través de una página web, plataforma o aplicación y la utilización de las diferentes opciones o servicios que en ella existan."
          ],
          [
            "Cookies de personalización",
            "Permiten aplicar características propias para la navegación del usuario por el website (p.e. idioma)."
          ],
          [
            "Cookies de análisis",
            "Son aquellas que permiten al responsable de las mismas el seguimiento y análisis del comportamiento de los usuarios de los sitios web a los que están vinculadas, incluida la cuantificación de los impactos de los anuncios. La información recogida mediante este tipo de cookies se utiliza en la medición de la actividad de los sitios web, aplicación o plataforma, con el fin de introducir mejoras en función del análisis de los datos de uso que hacen los usuarios del servicio."
          ],
          [
            "Cookies publicitarias",
            "Permiten al editor incluir en la web, espacios publicitarios, según el contenido de la propia web."
          ],
          [
            "Cookies de publicidad comportamental",
            "Son aquellas que almacenan información del comportamiento de los usuarios obtenida a través de la observación continuada de sus hábitos de navegación, lo que permite desarrollar un perfil específico para mostrar publicidad en función del mismo."
          ]
        ]
      },
      {
        "type": "p",
        "text": "Adicionalmente, ALTECH SOLUTIONS AND CONSULTING SL informa de manera más detallada de las cookies que utiliza, sus titulares, el uso o finalidad concreta, así como los plazos de conservación de cada una de ellas utilizadas en nuestra página web:"
      },
      {
        "type": "h",
        "text": "Cookies de terceros"
      },
      {
        "type": "h3",
        "text": "Técnicas / Necesarias"
      },
      {
        "type": "table",
        "rows": [
          [
            "TITULAR",
            "NOMBRE",
            "DESCRIPCIÓN",
            "CADUCIDAD"
          ],
          [
            "WebToffee",
            "cookielawinfo-checkbox-analitica",
            "Esta cookie se utiliza para almacenar el consentimiento del usuario para las cookies en la categoría «Análisis»",
            "1 año"
          ],
          [
            "WebToffee",
            "cookielawinfo-checkbox-necesarias",
            "La cookie se utiliza para almacenar el consentimiento del usuario para las cookies en la categoría «Necesarias».",
            "1 año"
          ],
          [
            "WebToffee",
            "cookielawinfo-checkbox-publicidad",
            "La cookie se utiliza para almacenar el consentimiento del usuario para las cookies en la categoría «Publicidad».",
            "1 año"
          ],
          [
            "Elementor",
            "elementor",
            "Esta cookie es utilizada por el tema de WordPress del sitio web. Permite al propietario del sitio web implementar o cambiar el contenido del sitio web en tiempo real.",
            "Persistente"
          ]
        ]
      },
      {
        "type": "h3",
        "text": "Análisis"
      },
      {
        "type": "table",
        "rows": [
          [
            "TITULAR",
            "NOMBRE",
            "DESCRIPCIÓN",
            "CADUCIDAD"
          ],
          [
            "Youtube",
            "CONSENT",
            "YouTube establece esta cookie a través de videos de youtube incrustados y registra datos estadísticos anónimos.",
            "2 años"
          ]
        ]
      },
      {
        "type": "h3",
        "text": "Publicidad / publicidad comportamental"
      },
      {
        "type": "table",
        "rows": [
          [
            "TITULAR",
            "NOMBRE",
            "DESCRIPCIÓN",
            "CADUCIDAD"
          ],
          [
            "doubleclick.net",
            "IDE",
            "Las cookies de Google DoubleClick IDE se utilizan para almacenar información sobre cómo el usuario utiliza el sitio web para presentarle anuncios relevantes y de acuerdo con el perfil del usuario.",
            "1 año 24 días"
          ],
          [
            "doubleclick.net",
            "Test_cookie",
            "Las cookies de Google DoubleClick Test_cookie se utilizan para determinar si el navegador del usuario admite cookies.",
            "15 minutos"
          ],
          [
            "Youtube",
            "VISITOR_INFO1_LIVE",
            "Cookie establecida por YouTube para medir el ancho de banda que determina si el usuario obtiene la interfaz del reproductor nueva o antigua.",
            "5 meses 27 días"
          ],
          [
            "Youtube",
            "YSC",
            "Youtube establece la cookie YSC que se utiliza para realizar el seguimiento de reproducciones de los videos incrustados en la página web.",
            "Sesión"
          ],
          [
            "Youtube",
            "yt-remote-connected-devices",
            "YouTube establece esta cookie para almacenar las preferencias de video del usuario que usa el video incrustado de YouTube.",
            "Persistente"
          ],
          [
            "Youtube",
            "yt-remote-device-id",
            "YouTube establece esta cookie para almacenar las preferencias de video del usuario que usa el video incrustado de YouTube.",
            "Persistente"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Puede informarse de las transferencias internacionales a terceros países que, en su caso, realizan los TERCEROS identificados en esta política de cookies en sus correspondientes políticas (hacer click encima del titular de la cookie)."
      },
      {
        "type": "p",
        "text": "Téngase en cuenta que, si acepta las cookies de terceros, si desea eliminarlas puede hacerlo desde las opciones del navegador o desde el sistema ofrecido por el propio tercero."
      },
      {
        "type": "p",
        "text": "A continuación, le proporcionamos los enlaces de diversos navegadores, a través de los cuales podrá realizar dicha configuración:"
      },
      {
        "type": "ul",
        "items": [
          "Firefox: http://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-que-los-sitios-we",
          "Chrome: http://support.google.com/chrome/bin/answer.py?hl=es&answer=95647",
          "Explorer: http://windows.microsoft.com/es-es/internet-explorer/delete-manage-cookies#ie=ie-10",
          "Safari: https://support.apple.com/kb/ph17191?locale=es_ES",
          "Opera: https://help.opera.com/en/latest/web-preferences/#cookies"
        ]
      },
      {
        "type": "p",
        "text": "Para conocer más información sobre el tratamiento de datos personales, puede visitar nuestro apartado Política de Privacidad"
      }
    ]
  },
  "politica-de-privacidad": {
    "title": "Política de privacidad",
    "updated": "01 de julio de 2025",
    "blocks": [
      {
        "type": "h3",
        "text": "Datos del propietario de la web"
      },
      {
        "type": "p",
        "text": "RAZÓN SOCIAL: ALTECH SOLUTIONS AND CONSULTING S.L."
      },
      {
        "type": "h3",
        "text": "NIF: B65288078"
      },
      {
        "type": "p",
        "text": "DIRECCIÓN POSTAL: C/ Àlaba 140, Planta 7ª, 08018 Barcelona (España)"
      },
      {
        "type": "h3",
        "text": "DIRECCIÓN ELECTRÓNICA: altech@altech.es"
      },
      {
        "type": "h3",
        "text": "TELÉFONOS: 935 019 844"
      },
      {
        "type": "p",
        "text": "REGISTRO MERCANTIL: Sociedad Inscrita en el Registro Mercantil de Barcelona, Tomo 41772, folio 98, hoja 396564"
      },
      {
        "type": "p",
        "text": "OBJETO PRINCIPAL: Diseño, desarrollo e integración de sistemas y soluciones en el ámbito de las Tecnologías de la Información y la Comunicación (TIC)"
      },
      {
        "type": "h3",
        "text": "Protección de datos"
      },
      {
        "type": "p",
        "text": "De conformidad con la normativa vigente y aplicable en protección de datos de carácter personal, le informamos que sus datos serán incorporados al sistema de tratamiento titularidad de ALTECH SOLUTIONS AND CONSULTING SL con NIF B65288078 y domicilio social sito en C/ Àlaba 140, Planta 7ª, 08018 Barcelona (España), y que a continuación se relacionan sus respectivas finalidades, plazos de conservación y bases legitimadoras. Para aquellos tratamientos que lo requieran, se informa también de la posible elaboración de perfiles y decisiones automatizadas, así como las posibles cesiones y las transferencias internacionales que ALTECH SOLUTIONS AND CONSULTING SL tiene previsto realizar:"
      },
      {
        "type": "h",
        "text": "Tratamientos realizados"
      },
      {
        "type": "p",
        "text": "Gestión de la página web:"
      },
      {
        "type": "ul",
        "items": [
          "Finalidad: Tratamiento y gestión de los datos necesarios para la funcionalidad de la página web",
          "Plazo de conservación: mientras perdure el consentimiento prestado",
          "Base legítima: El consentimiento del interesado",
          "Tipología de Datos: Datos meramente identificativos",
          "Cesiones: No se prevén",
          "Transferencias internacionales: No se prevén",
          "Elaboraciones de perfiles: No se prevén"
        ]
      },
      {
        "type": "h3",
        "text": "Formulario web"
      },
      {
        "type": "ul",
        "items": [
          "Finalidad: Atender sus consultas y/o solicitudes",
          "Plazo de conservación: mientras perdure el consentimiento prestado",
          "Base legítima: El consentimiento del interesado",
          "Tipología de Datos: Datos meramente identificativos",
          "Cesiones: Ninguna",
          "Transferencias internacionales: No se prevén",
          "Elaboraciones de perfiles: No se prevén"
        ]
      },
      {
        "type": "h3",
        "text": "Gestión del cumplimiento normativo"
      },
      {
        "type": "ul",
        "items": [
          "Finalidad: Gestión y tramitación de las obligaciones y deberes que se deriven del cumplimiento de la normativa a la cual está sujeta la entidad",
          "Plazo de conservación: Conservación de las copias de los documentos hasta que prescriban las acciones para reclamarle una posible responsabilidad",
          "Base legítima: El cumplimiento de una ley",
          "Tipología de Datos: Datos meramente identificativos",
          "Cesiones: sus datos serán comunicados en caso de ser necesario a Organismos y/o administración pública con competencia en la materia con la finalidad de cumplir con las obligaciones establecidas en la normativa aplicable. Además, se informa que la base legitimadora de la cesión es cumplir con las obligaciones establecidas en la normativa aplicable",
          "Transferencias internacionales: No se prevén",
          "Elaboraciones de perfiles: No se prevén"
        ]
      },
      {
        "type": "h3",
        "text": "Acciones Comerciales"
      },
      {
        "type": "ul",
        "items": [
          "Finalidad: Captación, registro y tratamiento de datos con finalidades de publicidad y prospección comercial de nuestros productos y/o servicios",
          "Plazo de conservación: mientras perdure el consentimiento prestado",
          "Base legítima: El consentimiento del interesado",
          "Tipología de Datos: Datos meramente identificativos",
          "Cesiones: Ninguna",
          "Transferencias internacionales: No se prevén",
          "Elaboraciones de perfiles: No se prevén"
        ]
      },
      {
        "type": "h3",
        "text": "Derechos de los interesados"
      },
      {
        "type": "p",
        "text": "ALTECH SOLUTIONS AND CONSULTING SL informa a los Usuarios que, podrán ejercer los derechos de acceso, rectificación, limitación, supresión, portabilidad y oposición al tratamiento de sus datos de carácter personal ante el Responsable del Tratamiento, así como a la retirada del consentimiento prestado."
      },
      {
        "type": "ul",
        "items": [
          "Derecho de Acceso: Es el derecho del usuario a obtener información sobre sus datos concretos de carácter personal y del tratamiento que se haya realizado o realice, así como de la información disponible sobre el origen de dichos datos y las comunicaciones realizadas o previstas de los mismos.",
          "Derecho de Rectificación: Es el derecho del afectado a que se modifiquen los datos que resulten ser inexactos o incompletos. Sólo podrá satisfacerse en relación a aquella información que se encuentre bajo el control de ALTECH SOLUTIONS AND CONSULTING SL, por ejemplo, eliminar comentarios publicados en la propia página, imágenes o contenidos web donde consten datos de carácter personal del usuario.",
          "Derecho a la Limitación de tratamiento: Es el derecho a que se limiten los fines del tratamiento previstos de forma original por el responsable del tratamiento.",
          "Derecho de Supresión: Es el derecho a suprimir los datos de carácter personal del usuario, a excepción de lo previsto en el propio RGPD o en otras normativas aplicables que determinen la obligatoriedad de la conservación de los mismos, en tiempo y forma.",
          "Derecho de portabilidad: El derecho a recibir los datos personales que el usuario, haya facilitado, en un formato estructurado, de uso común y lectura mecánica, y a transmitirlos a otro responsable.",
          "Derecho de Oposición: Es el derecho del usuario a que no se lleve a cabo el tratamiento de sus datos de carácter personal o se cese el tratamiento de los mismos por parte de ALTECH SOLUTIONS AND CONSULTING SL."
        ]
      },
      {
        "type": "p",
        "text": "Para poder ejercer cualquiera de los derechos descritos anteriormente deberá cumplir con los siguientes requisitos:"
      },
      {
        "type": "ul",
        "items": [
          "Presentación de un escrito a la dirección C/ Àlaba 140, Planta 7ª, 08018 Barcelona (España) (a la atención de ALTECH SOLUTIONS AND CONSULTING SL) o bien a través del correo electrónico altech@altech.es.",
          "El escrito remitido por el titular de los datos que solicite el ejercicio deberá de cumplir los siguientes requisitos legales:",
          "Nombre, apellidos del interesado y copia del DNI/NIE o cualquier documento identificativo. En los excepcionales casos en que se admita la representación, será también necesaria la identificación por el mismo medio de la persona que le representa, así como el documento acreditativo de la representación. La fotocopia del DNI podrá ser sustituida siempre que se acredite la identidad por cualquier otro medio válido en derecho.",
          "Petición en que se concreta la solicitud. (Ejercicio en el que se solicita la información a la que se quiere acceder). Si no hace referencia a un fichero concreto se le facilitará toda la información que se tenga con sus datos de carácter personal. Si solicita información de un fichero en concreto, sólo la información de este fichero. Si solicita información relativa a un tercero nunca se podrá facilitar. Si lo solicita por teléfono se le indicará que lo haga por escrito y se le informará de cómo lo puede hacer y la dirección a la que tiene que enviarlo. Nunca se le dará información por teléfono.",
          "Domicilio a efectos de notificaciones.",
          "Fecha y firma del solicitante.",
          "Documentos acreditativos de la petición que formula.",
          "El interesado debe utilizar cualquier medio que permita acreditar el envío y la recepción de la solicitud."
        ]
      },
      {
        "type": "p",
        "text": "Por último, le informamos que Usted tiene derecho a presentar una reclamación ante la Agencia Española de Protección de Datos en caso de que tenga conocimiento o considere que un hecho pueda suponer un incumplimiento de la normativa aplicable en materia de protección de datos."
      },
      {
        "type": "p",
        "text": "ALTECH SOLUTIONS AND CONSULTING SL se compromete a adoptar las medidas técnicas y organizativas necesarias, acorde al nivel de riesgos que acompañan los tratamientos realizados por éstas e indicados en el apartado de los términos y condiciones de uso, de forma que garanticen su integridad, confidencialidad y disponibilidad."
      }
    ]
  },
  "politica-de-privacidad-rrss": {
    "title": "Política de privacidad RRSS",
    "updated": "01 de julio de 2025",
    "blocks": [
      {
        "type": "p",
        "text": "De conformidad con lo establecido en la normativa vigente y aplicable en Protección de Datos de Carácter Personal (RGPD) y la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), ALTECH SOLUTIONS AND CONSULTING SL informa a los usuarios, que ha procedido a crear un perfil en la Red Social Linkedin y Youtube, con la finalidad principal de publicitar sus productos y servicios."
      },
      {
        "type": "p",
        "text": "Datos de ALTECH SOLUTIONS AND CONSULTING SL:"
      },
      {
        "type": "ul",
        "items": [
          "CIF: B65288078",
          "DIRECCIÓN: C/ Àlaba 140, Planta 7ª, 08018 Barcelona (España)",
          "CORREO ELECTRÓNICO: altech@altech.es",
          "DOMINIO WEB: www.altech.es"
        ]
      },
      {
        "type": "p",
        "text": "El usuario dispone de un perfil en la misma Red Social y ha decidido unirse a la página creada por ALTECH SOLUTIONS AND CONSULTING SL, mostrando así interés en la información que se publicite en la Red. Al unirse a nuestra página, nos facilita su consentimiento para el tratamiento de aquellos datos personales publicados en su perfil."
      },
      {
        "type": "p",
        "text": "El usuario puede acceder en todo momento a las políticas de privacidad de la propia Red Social, así como configurar su perfil para garantizar su privacidad."
      },
      {
        "type": "p",
        "text": "ALTECH SOLUTIONS AND CONSULTING SL tiene acceso y trata aquella información pública del usuario, en especial, su nombre de contacto. Estos datos, sólo son utilizados dentro de la propia Red Social. No son incorporados a ningún sistema de tratamiento."
      },
      {
        "type": "h3",
        "text": "Derechos de los interesados"
      },
      {
        "type": "p",
        "text": "En relación a los derechos de acceso, rectificación, limitación de tratamiento, supresión, portabilidad y oposición al tratamiento de sus datos de carácter personal, de los que usted dispone y que pueden ser ejercitados ante ALTECH SOLUTIONS AND CONSULTING SL, de acuerdo con la RGPD, debe tener en cuenta los siguientes matices:"
      },
      {
        "type": "ul",
        "items": [
          "Derecho de Acceso:Es el derecho del usuario a obtener información sobre sus datos concretos de carácter personal y del tratamiento que se haya realizado o realice, así como de la información disponible sobre el origen de dichos datos y las comunicaciones realizadas o previstas de los mismos.",
          "Derecho de Rectificación:Es el derecho del afectado a que se modifiquen los datos que resulten ser inexactos o incompletos. Sólo podrá satisfacerse en relación a aquella información que se encuentre bajo el control de ALTECH SOLUTIONS AND CONSULTING SL, por ejemplo, eliminar comentarios publicados en la propia página, imágenes o contenidos web donde consten datos de carácter personal del usuario.",
          "Derecho a la Limitación de tratamiento:Es el derecho a que se limiten los fines del tratamiento previstos de forma original por el responsable del tratamiento.",
          "Derecho de Supresión:Es el derecho a suprimir los datos de carácter personal del usuario, a excepción de lo previsto en el propio RGPD o en otras normativas aplicables que determinen la obligatoriedad de la conservación de los mismos, en tiempo y forma.",
          "Derecho de portabilidad:El derecho a recibir los datos personales que el usuario, haya facilitado, en un formato estructurado, de uso común y lectura mecánica, y a transmitirlos a otro responsable.",
          "Derecho de Oposición:Es el derecho del usuario a que no se lleve a cabo el tratamiento de sus datos de carácter personal o se cese el tratamiento de los mismos por parte de ALTECH SOLUTIONS AND CONSULTING SL."
        ]
      },
      {
        "type": "p",
        "text": "ALTECH SOLUTIONS AND CONSULTING SL realizará las siguientes actuaciones:"
      },
      {
        "type": "ul",
        "items": [
          "Acceso a la información pública del perfil.",
          "Publicación en el perfil del usuario de toda aquella información ya publicada en la página de ALTECH SOLUTIONS AND CONSULTING SL.",
          "Enviar mensajes personales e individuales a través de los canales de la Red Social.",
          "Actualizaciones del estado de la página que se publicarán en el perfil del usuario."
        ]
      },
      {
        "type": "p",
        "text": "El usuario siempre puede controlar sus conexiones, eliminar los contenidos que dejen de interesarle y restringir con quién comparte sus conexiones, para ello deberá acceder a su configuración de privacidad."
      },
      {
        "type": "h3",
        "text": "Publicaciones"
      },
      {
        "type": "p",
        "text": "El usuario, una vez unido a la página de ALTECH SOLUTIONS AND CONSULTING SL, podrá publicar en ésta última comentarios, enlaces, imágenes o fotografías o cualquier otro tipo de contenido multimedia soportado por la Red Social. El usuario, en todos los casos, debe ser el titular de los mismos, gozar de los derechos de autor y de propiedad intelectual o contar con el consentimiento de los terceros afectados. Se prohíbe expresamente cualquier publicación en la página, ya sean textos, gráficos, fotografías, vídeos, etc. Que atenten o sean susceptibles de atentar contra la moral, la ética, el buen gusto o el decoro, y/o que infrinjan, violen o quebranten los derechos de propiedad intelectual o industrial, el derecho a la imagen o la Ley. En estos casos, ALTECH SOLUTIONS AND CONSULTING SL se reserva el derecho a retirar de inmediato el contenido, pudiendo solicitar el bloqueo permanente del usuario."
      },
      {
        "type": "p",
        "text": "ALTECH SOLUTIONS AND CONSULTING SL no se hará responsable de los contenidos que libremente ha publicado un usuario."
      },
      {
        "type": "p",
        "text": "El usuario debe tener presente que sus publicaciones serán conocidas por los otros usuarios, por lo que él mismo es el principal responsable de su privacidad."
      },
      {
        "type": "p",
        "text": "Las imágenes que puedan publicarse en la página no serán almacenadas en ningún sistema de tratamiento por parte de ALTECH SOLUTIONS AND CONSULTING SL, pero sí que permanecerán en la Red Social."
      },
      {
        "type": "h3",
        "text": "Concursos y promociones"
      },
      {
        "type": "p",
        "text": "ALTECH SOLUTIONS AND CONSULTING SL se reserva el derecho a realizar concursos y promociones, en los que podrá participar el usuario unido a su página. Las bases de cada uno de ellos, cuando se utilice para ello la plataforma de la Red Social, serán publicadas en la misma. Cumpliendo siempre con la LSSI-CE y con cualquier otra norma que le sea de aplicación."
      },
      {
        "type": "p",
        "text": "La Red Social no patrocina, avala ni administra, de modo alguno, ninguna de nuestras promociones, ni está asociada a ninguna de ellas."
      },
      {
        "type": "h3",
        "text": "Publicidad"
      },
      {
        "type": "p",
        "text": "ALTECH SOLUTIONS AND CONSULTING SL utilizará la Red Social para publicitar sus productos y servicios, en todo caso, si decide tratar sus datos de contacto para realizar acciones directas de prospección comercial, será siempre, cumpliendo con las exigencias legales de la RGPD y de la LSSI-CE."
      },
      {
        "type": "p",
        "text": "No se considerará publicidad el hecho de recomendar a otros usuarios la página de ALTECH SOLUTIONS AND CONSULTING SL para que también ellos puedan disfrutar de las promociones o estar informados de su actividad."
      },
      {
        "type": "p",
        "text": "A continuación, detallamos el enlace a la política de privacidad de la Red Social:"
      },
      {
        "type": "ul",
        "items": [
          "Linkedin: http://www.linkedin.com/legal/privacy-policy?trk=hb_ft_priv",
          "Youtube: https://www.youtube.com/yt/policyandsafety/es/"
        ]
      }
    ]
  },
  "politica-seguridad-informacion": {
    "title": "Política de Seguridad de la Información",
    "updated": "24 de abril de 2026",
    "blocks": [
      {
        "type": "p",
        "text": "ALTECH, empresa dedicada, según su alcance a: ‘Los sistemas de información utilizados para dar soporte a las soluciones y servicios de control de flotas, control de accesos, movilidad y telemetría’."
      },
      {
        "type": "p",
        "text": "Por dicho motivo, ha implantado un sistema de gestión seguridad de la información en el seno de la organización, cuyo principal objetivo es alcanzar los objetivos del negocio y la satisfacción de sus clientes garantizando en todo momento la seguridad de la información a través de unos procesos establecidos y fundamentados en un proceso de mejora continua, garantizando la continuidad de los sistemas de información minimizando los riesgos de daño y asegurando el cumplimiento de los objetivos fijados para asegurar en todo momento la confidencialidad, integridad y disponibilidad de la información."
      },
      {
        "type": "p",
        "text": "Para ello asume su compromiso con la seguridad de la información según la norma de referencia ISO/IEC 27001 y el Real Decreto 311/2022, de 3 de mayo, por el que se regula el Esquema Nacional de Seguridad, por lo que la Dirección General establece los siguientes principios:"
      },
      {
        "type": "ul",
        "items": [
          "Competencia y liderazgo por parte de la dirección como compromiso para desarrollar el sistema de Gestión de la Seguridad de la Información.",
          "Determinar las partes interesadas internas y externas que son pertinentes para el sistema de gestión de la Seguridad de la Información y cumplir con sus requisitos.",
          "Entender el contexto de la organización y determinar las oportunidades y los riesgos de la misma respecto a la seguridad de la información como base para la planificación de acciones para abordarlos, asumirlos o tratarlos.",
          "Velar por garantizar la satisfacción de nuestros clientes, incluyendo las partes interesadas en los resultados de la empresa, en todo lo referente a la realización de nuestras actividades y su repercusión en la sociedad.",
          "Establecer objetivos y metas enfocados hacia la evaluación del desempeño en materia de Seguridad de la Información, así como a la mejora continua en nuestras actividades, reguladas en el Sistema de Gestión que desarrolla esta política.",
          "Cumplimiento de los requisitos de la legislación aplicable y reglamentaria a nuestra actividad, los compromisos adquiridos con los clientes y las partes interesadas y todas aquellas normas internas o pautas de actuación a los que se someta la empresa.",
          "Asegurar la confidencialidad de los datos gestionados por la empresa y la disponibilidad de los sistemas de información, tanto en los servicios ofrecidos a los clientes como en la gestión interna, evitando alteraciones indebidas en la información.",
          "Asegurar la capacidad de respuesta ante situaciones de emergencia, restableciendo el funcionamiento de los servicios críticos en el menor tiempo posible.",
          "Establecer las medidas oportunas para el tratamiento de los riesgos derivados de la identificación y evaluación de activos.",
          "Motivar y formar a todo el personal que trabaja en la organización, tanto para el correcto desempeño de su puesto de trabajo como para actuar conforme a los requisitos impuestos por la Norma de referencia, proporcionando un ambiente adecuado para la operación de los procesos.",
          "Mantenimiento de una comunicación fluida tanto a nivel interno, entre los distintos estamentos de la empresa, como con clientes.",
          "Evaluar y garantizar la competencia técnica del personal para el desempeño de sus funciones, así como asegurar la motivación adecuada de éste para su participación en la mejora continua de nuestros procesos.",
          "Garantizar el correcto estado de las instalaciones y el equipamiento adecuado, de forma tal que estén en correspondencia con la actividad, objetivos y metas de la empresa",
          "Garantizar un análisis de manera continua de todos los procesos relevantes, estableciéndose las mejoras pertinentes en cada caso, en función de los resultados obtenidos y de los objetivos establecidos."
        ]
      },
      {
        "type": "p",
        "text": "Estos principios son asumidos por la Dirección General, quien dispone los medios necesarios y dota a sus empleados de los recursos suficientes para su cumplimiento, plasmándolos y poniéndolos en público conocimiento a través de la presente Política de Seguridad de la Información."
      }
    ]
  }
}

export const qualityPolicy: TextPage & { downloads: DownloadLink[] } = {
  "title": "Política de calidad y medio ambiente",
  "blocks": [
    {
      "type": "p",
      "text": "Firmemente comprometidos con la calidad de nuestros productos y servicios, integramos un Sistema de Gestión de la Calidad, y aplicamos un conjunto de buenas prácticas y recomendaciones fruto de nuestra experiencia y nuestro saber hacer."
    },
    {
      "type": "p",
      "text": "También aplicamos un Sistema de Gestión Medioambiental con el objetivo de reducir el posible impacto ambiental asociado a nuestras actividades, y respetar el medio ambiente y nuestro entorno."
    },
    {
      "type": "h3",
      "text": "Nuestro objetivo"
    },
    {
      "type": "ul",
      "items": [
        "Conseguir la máxima satisfacción de nuestros clientes, esforzándonos por comprender sus necesidades y proporcionarles productos y servicios de calidad.",
        "Innovación y formación continua para crear nuevos productos y soluciones, fomentando la creatividad y el trabajo en equipo.",
        "Valorar y promover la honestidad, la ética y la transparencia en todas las acciones y decisiones comerciales.",
        "Una apuesta clara por la excelencia y la profesionalidad, a todos los niveles y en todas las áreas de la empresa.",
        "Adaptación al cambio y flexibilidad para cumplir con los requisitos de nuestros clientes, y los nuevos retos que puedan surgir.",
        "Desarrollar políticas de desarrollo sostenible y respeto por el medio ambiente."
      ]
    }
  ],
  "downloads": [
    {
      "label": "Política de Calidad y Medio Ambiente",
      "href": "/old-site/docs/politica-calidad-medio-ambiente.pdf"
    },
    {
      "label": "Certificado de Conformidad con el Esquema Nacional de Seguridad",
      "href": "https://gobernanza.ccn-cert.cni.es/amparo/API/public/certificaciones/12905/download/10588"
    },
    {
      "label": "ISO 9001:2015 — Sistemas de Gestión de la Calidad",
      "href": "/old-site/docs/certificado-iso-9001.pdf"
    },
    {
      "label": "ISO 14001:2015 — Sistemas de Gestión Medioambiental",
      "href": "/old-site/docs/certificado-iso-14001.pdf"
    },
    {
      "label": "ISO 27001:2022 — Sistema de Gestión de Seguridad de la Información",
      "href": "/old-site/docs/certificado-iso-27001.pdf"
    }
  ]
}
