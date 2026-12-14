/**
 * =====================================================================
 *  KINESIOLOGÍA PALERMO  ·  DATOS DEL NEGOCIO
 *  Editá SOLO este archivo para actualizar todo el sitio: WhatsApp,
 *  dirección, horarios, textos, profesionales, fotos y SEO.
 *  Los links de WhatsApp, el mapa y el JSON-LD se generan desde acá.
 * =====================================================================
 */

export const site = {
  nombre: 'Kinesiología Palermo',
  nombreCompleto: 'Kinesiología Palermo – Centro de Rehabilitación',
  url: 'https://kinesiopalermo.com.ar',
  email: 'hola@kinesiopalermo.com.ar',
  anio: 2026,
  precioRango: '$$',

  seo: {
    titulo: 'Kinesiología en Palermo | Centro de Rehabilitación',
    descripcion: 'Kinesiología y rehabilitación en Palermo, CABA. Tratamos lesiones, dolor de espalda y post-quirúrgicos. Atendemos obras sociales. Sacá tu turno por WhatsApp.',
    ogImagen: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1200&h=630&q=75',
    ogImagenAlt: 'Sesión de kinesiología en el consultorio de Palermo, Buenos Aires',
  },

  whatsapp: { numero: '5491112345678', visible: '+54 9 11 1234-5678' },

  direccion: {
    calle: 'Av. Santa Fe 3500',
    barrio: 'Palermo',
    ciudad: 'Ciudad Autónoma de Buenos Aires',
    ciudadCorta: 'CABA',
    provincia: 'Ciudad Autónoma de Buenos Aires',
    cp: 'C1425',
    pais: 'AR',
    lat: -34.5797,
    lng: -58.4243,
    mapsQuery: 'Av. Santa Fe 3500, Palermo, Ciudad Autónoma de Buenos Aires',
  },

  horarios: [
    { dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], resumen: 'Lunes a viernes', detalle: '8 a 20 h', abre: '08:00', cierra: '20:00' },
    { dias: ['Saturday'], resumen: 'Sábados', detalle: '9 a 13 h', abre: '09:00', cierra: '13:00' },
  ],

  instagram: { handle: '@kinesiopalermo', url: 'https://www.instagram.com/kinesiopalermo/' },

  google: {
    rating: '4,9',
    ratingValue: 4.9,
    resenas: 87,
    url: 'https://www.google.com/maps/search/?api=1&query=Kinesiolog%C3%ADa%20Palermo%20Av.%20Santa%20Fe%203500%20CABA',
  },

  mensajes: {
    turno: 'Hola! Quiero sacar un turno de kinesiología',
    consulta: 'Hola! Quería hacerles una consulta',
    obrasSociales: 'Hola! Quiero consultar por la cobertura de mi obra social',
  },

  hero: {
    badge: 'Kinesiología y rehabilitación en Palermo',
    parrafo: 'Atención personalizada, uno a uno, en un consultorio luminoso a metros de Plaza Italia. Trabajamos con técnicas basadas en la evidencia para que vuelvas a moverte sin dolor.',
    confianza: [
      { valor: '+10 años', etiqueta: 'de experiencia' },
      { valor: '4,9 ★', etiqueta: 'en Google' },
      { valor: 'Obras sociales', etiqueta: 'y prepagas' },
    ],
  },  servicios: [
    {
      id: 'traumatologica',
      icono: 'Bone',
      titulo: 'Rehabilitación traumatológica',
      desc: 'Esguinces, fracturas y lesiones musculares. Recuperás movilidad y fuerza con un plan progresivo que se mide sesión a sesión.',
      mensaje: 'Hola! Quiero consultar por rehabilitación traumatológica',
    },
    {
      id: 'deportiva',
      icono: 'Dumbbell',
      titulo: 'Kinesiología deportiva',
      desc: 'Prevención y recuperación de lesiones deportivas. Volvés a entrenar con seguridad, con criterios claros de alta.',
      mensaje: 'Hola! Quiero consultar por kinesiología deportiva',
    },
    {
      id: 'rpg',
      icono: 'PersonStanding',
      titulo: 'RPG (Reeducación Postural Global)',
      desc: 'Dolores de espalda y posturas sostenidas en el tiempo: trabajamos con posturas activas y respiración para estirar lo que está acortado.',
      mensaje: 'Hola! Quiero consultar por RPG (Reeducación Postural Global)',
    },
    {
      id: 'pilates',
      icono: 'HeartPulse',
      titulo: 'Pilates terapéutico',
      desc: 'Grupos reducidos de hasta 4 personas, con supervisión kinesiológica en cada movimiento. Fortalecés el centro del cuerpo y ganás estabilidad.',
      mensaje: 'Hola! Quiero consultar por pilates terapéutico',
    },
    {
      id: 'post-quirurgica',
      icono: 'Stethoscope',
      titulo: 'Rehabilitación post-quirúrgica',
      desc: 'Te acompañamos después de una cirugía con seguimiento semanal y coordinación con tu médico de cabecera.',
      mensaje: 'Hola! Quiero consultar por rehabilitación post-quirúrgica',
    },
    {
      id: 'drenaje',
      icono: 'Droplets',
      titulo: 'Drenaje linfático',
      desc: 'Edemas y retención de líquidos: maniobras suaves que activan la circulación y ayudan a bajar la inflamación.',
      mensaje: 'Hola! Quiero consultar por drenaje linfático',
    },
  ],

  pasos: [
    { titulo: 'Evaluación inicial', desc: 'Escuchamos tu historia, evaluamos la lesión y medimos tu punto de partida. Sin apuro y con explicaciones claras.' },
    { titulo: 'Plan personalizado', desc: 'Definimos objetivos realistas y armamos un plan de sesiones a tu medida, con ejercicios para hacer en casa.' },
    { titulo: 'Tratamiento', desc: 'Sesiones uno a uno de 45 minutos: terapia manual, ejercicio terapéutico y educación sobre tu lesión.' },
    { titulo: 'Seguimiento y alta', desc: 'Medimos avances, ajustamos el plan y te damos las herramientas para que no vuelvas a lesionarte.' },
  ],

  equipo: [
    {
      nombre: 'Lic. Martín Gómez',
      matricula: 'MN 12345',
      rol: 'Kinesiólogo · Rehabilitación deportiva',
      bio: 'Especialista en lesiones deportivas y rehabilitación post-quirúrgica de rodilla y hombro. Acompaña a runners y jugadores amateur en su vuelta a la cancha.',
      foto: 'photo-1612349317150-e413f6a5b16d',
      fotoAlt: 'Retrato del Lic. Martín Gómez, kinesiólogo especialista en rehabilitación deportiva',
    },
    {
      nombre: 'Lic. Laura Fernández',
      matricula: 'MN 23456',
      rol: 'Kinesióloga · RPG y pilates terapéutico',
      bio: 'Formada en Reeducación Postural Global y pilates terapéutico. Trabaja con dolor lumbar y cervical, y con personas que pasan muchas horas sentadas.',
      foto: 'photo-1559839734-2b71ea197ec2',
      fotoAlt: 'Retrato de la Lic. Laura Fernández, kinesióloga especialista en RPG y pilates terapéutico',
    },
  ],

  obrasSociales: ['OSDE', 'Swiss Medical', 'Galeno', 'Medifé', 'OMINT', 'IOMA'],
  obrasNota: 'Trabajamos con las principales obras sociales y prepagas. Consultanos por la tuya: te confirmamos la cobertura y el coseguro antes de que vengas.',

  opiniones: [
    { nombre: 'Lucía G.', contexto: 'Rehabilitación de rodilla', estrellas: 5, texto: 'Llegué con la rodilla inflamada después de un esguince y en seis semanas ya estaba corriendo de nuevo. Me explicaron cada paso del tratamiento.' },
    { nombre: 'Diego M.', contexto: 'Dolor lumbar', estrellas: 5, texto: 'Años de dolor de espalda por estar sentado todo el día. Con RPG y los ejercicios para hacer en casa mejoré muchísimo. El trato es excelente.' },
    { nombre: 'Sofía R.', contexto: 'Post-operatorio de hombro', estrellas: 5, texto: 'Me operé el hombro y necesitaba alguien que siguiera el protocolo del cirujano. Fueron súper profesionales y muy cuidadosos con los tiempos.' },
    { nombre: 'Federico P.', contexto: 'Kinesiología deportiva', estrellas: 5, texto: 'Volví a jugar al fútbol después de la rotura de isquiotibiales. El plan fue progresivo, con mediciones en cada etapa. Recomendadísimo.' },
  ],

  faqs: [
    { pregunta: '¿Necesito una orden médica para atenderme?', respuesta: 'No es obligatoria para la primera consulta: podés venir directamente y evaluamos tu caso. Si tu obra social o prepaga la exige para reintegrar la sesión, te avisamos qué necesitás antes de empezar.' },
    { pregunta: '¿Atienden obras sociales y prepagas?', respuesta: 'Sí. Trabajamos con las principales obras sociales y prepagas (OSDE, Swiss Medical, Galeno, Medifé, OMINT e IOMA, entre otras). Escribinos con tu plan y te confirmamos la cobertura y el coseguro.' },
    { pregunta: '¿Cuánto dura cada sesión de kinesiología?', respuesta: 'Las sesiones individuales duran 45 minutos y son siempre uno a uno con el kinesiólogo, sin derivaciones a ayudantes. La primera consulta de evaluación puede extenderse a 60 minutos.' },
    { pregunta: '¿Qué tengo que llevar a la primera sesión?', respuesta: 'Traé ropa cómoda, los estudios o imágenes que tengas (radiografías, resonancias) y, si contás con ella, la orden médica. Si tuviste una cirugía, también el protocolo del cirujano.' },
    { pregunta: '¿Cómo saco un turno y qué pasa si no puedo ir?', respuesta: 'Escribinos por WhatsApp y coordinamos el horario en el momento. Si no podés asistir, avisanos con al menos 4 horas de anticipación para reprogramar sin cargo.' },
  ],

  imagenes: {
    hero: {
      id: 'photo-1512290923902-8a9f81dc236c',
      alt: 'Kinesióloga tratando la pierna de un paciente en camilla durante una sesión de rehabilitación',
    },
    pilates: {
      id: 'photo-1544367567-0f2fcb009e0b',
      alt: 'Paciente haciendo ejercicios de pilates terapéutico sobre una colchoneta en el consultorio',
    },
  },
}

export default site