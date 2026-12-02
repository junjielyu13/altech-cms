/**
 * "Trabaja con nosotros" copy, migrated from the previous altech.es site.
 * Spanish only. The old page collected CVs through a WordPress form; the new
 * site has no form backend yet, so applications go by email (see `applyEmail`).
 */

export const careers = {
  intro: {
    title: '¿Qué buscamos?',
    paragraphs: [
      'En ALTECH ponemos a las personas en el centro de nuestra estrategia. Creemos firmemente en la retención del talento y la incorporación de personas con motivación por crecer y desarrollar su carrera profesional en el sector de las TIC.',
      'Si compartes nuestra visión y tienes ganas de incorporarte a una empresa en pleno crecimiento, que apuesta por la movilidad interna y la diversidad… ¡Inscríbete a una de nuestras ofertas!',
    ],
  },
  about: {
    title: '¿Quiénes somos?',
    text: 'ALTECH es una ingeniería tecnológica de alta especialización en el desarrollo e integración de soluciones TIC.',
  },
  benefitsTitle: '¡Únete a nuestro equipo!',
  benefits: [
    { title: 'Proyectos tecnológicos atractivos', text: '¡Nos gustan los retos! Participamos en proyectos tecnológicos con fuerte componente en I+D donde utilizamos las últimas tecnologías.' },
    { title: 'Conciliación familiar', text: 'Facilitamos la conciliación familiar ofreciendo un horario flexible y posibilidad de teletrabajo.' },
    { title: 'Formación continua', text: 'Impulsamos el crecimiento profesional ofreciendo acceso a plataformas de formación.' },
    { title: 'Paquete retributivo flexible', text: 'Retribución flexible ajustada a tus necesidades (ticket restaurante, transporte y guardería).' },
    { title: 'Compromiso con el medio ambiente y la calidad', text: 'Estamos certificados en la ISO 9001 y la 14001 reafirmando nuestro compromiso con el medioambiente y la calidad.' },
    { title: 'Crecimiento profesional', text: 'Ofrecemos crecimiento vertical y horizontal basado en tus inquietudes y motivaciones.' },
  ],
  /** TODO(human): confirm the address CVs should go to (old site used a form). */
  applyEmail: 'altech@altech.es',
  applyLabel: 'Envíanos tu CV',
  linkedin: 'https://www.linkedin.com/company/altech-sl/',
}
