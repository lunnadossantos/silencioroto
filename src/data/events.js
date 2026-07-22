import event1 from '../assets/img/event1.webp';
import event3 from '../assets/img/event3.webp';
import event4 from '../assets/img/event4.webp';

export const CATALOGO_ACTIVIDADES = [

  {
    id: 1,
    destacado: true,
    imagen: event1,
    tipo: 'Coloquio',
    titulo: 'La verdad y su relato',
    invitado: 'Beatriz Vicente',
    profesion: 'Criminóloga | Abogada',
    fecha: '16/10/2026',
    hora: '18:00',
    lugar: 'La Térmica',
    descripcion: 'Explora el espacio intermedio entre la realidad del hecho y su construcción narrativa, donde se define lo que se recuerda y lo que se olvida.'
  },

  {
    id: 2,
    destacado: false,
    tipo: 'Mesa redonda',
    titulo: 'Cuando el crimen se convierte en noticia',
    profesion: 'Especialistas invitados',
    fecha: '17/10/2026',
    hora: '16:30',
    lugar: 'Centro Cultural La Malagueta',
    descripcion: 'Profesionales de distintas disciplinas analizan cómo los medios construyen y transforman los casos criminales en fenómenos culturales.'
  },

  {
    id: 3,
    destacado: true,
    imagen: event3,
    tipo: 'Masterclass',
    titulo: 'Reconstruir la realidad',
    invitado: 'Laura García',
    profesion: 'Documentalista',
    fecha: '18/10/2026',
    hora: '11:00',
    lugar: 'La Térmica',
    descripcion: 'Una sesión dedicada al uso del archivo audiovisual y la investigación documental para reconstruir historias lo más parecidas a la realidad posible.'
  },

  {
    id: 4,
    destacado: true,
    imagen: event4,
    tipo: 'Encuentro',
    titulo: 'Investigar para contar',
    invitado: 'Pablo Trincia',
    profesion: 'Periodista | Investigador',
    fecha: '17/10/2026',
    hora: '18:00',
    lugar: 'La Térmica',
    descripcion: 'Una conversación sobre los límites éticos del periodismo de investigación y el impacto de los relatos criminales en la opinión pública.'
  },

  {
    id: 5,
    destacado: false,
    tipo: 'Taller',
    titulo: 'Del caso al relato',
    profesion: 'Actividad participativa',
    fecha: '18/10/2026',
    hora: '16:00',
    lugar: 'Centro Cultural La Malagueta',
    descripcion: 'Taller práctico sobre la construcción de relatos documentales, desde la investigación inicial hasta el montaje final.'
  },

  {
    id: 6,
    destacado: false,
    tipo: 'Proyección comentada',
    titulo: 'La mirada del espectador',
    profesion: 'Análisis audiovisual',
    fecha: '16/10/2026',
    hora: '21:00',
    lugar: 'Centro Cultural La Malagueta',
    descripcion: 'Proyección especial seguida de un análisis sobre cómo el lenguaje cinematográfico construye la tensión y la percepción de los hechos.'
  },

  {
    id: 7,
    destacado: false,
    tipo: 'Debate',
    titulo: 'Ética, espectáculo y audiencia',
    profesion: 'Periodistas y criminólogos',
    fecha: '17/10/2026',
    hora: '20:30',
    lugar: 'Centro Cultural La Malagueta',
    descripcion: 'Un debate abierto sobre la responsabilidad ética de creadores, plataformas y espectadores ante historias basadas en crímenes reales.'
  },

  {
    id: 8,
    destacado: false,
    tipo: 'Clausura',
    titulo: 'Lo que permanece',
    profesion: 'Equipo Silencio Roto',
    fecha: '18/10/2026',
    hora: '20:00',
    lugar: 'Centro Cultural La Malagueta',
    descripcion: 'Encuentro abierto para reflexionar sobre los temas abordados durante el festival y compartir conclusiones con el público.'
  },

];