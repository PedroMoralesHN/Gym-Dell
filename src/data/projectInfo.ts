import type { FlowStep } from '../types';

export const projectSummary = {
  name: 'Sistema de Biblioteca Universitaria',
  tagline: 'Plataforma academica para gestionar catalogo, prestamos, reservas y usuarios bibliotecarios.',
  scope:
    'Documentar el analisis de un sistema web para que estudiantes, docentes y personal bibliotecario consulten recursos, gestionen prestamos, administren reservas y controlen disponibilidad de material academico.',
  generalObjective:
    'Disenar una plataforma web de documentacion que presente de forma clara el analisis, diseno y plan de construccion de un Sistema de Biblioteca Universitaria.',
  objectives: [
    'Centralizar la consulta del catalogo bibliografico universitario.',
    'Reducir trabajo manual en prestamos, devoluciones y reservas.',
    'Dar trazabilidad a disponibilidad, sanciones y vencimientos.',
    'Servir como blueprint de requisitos, arquitectura, UML, ER y flujos.',
  ],
  stakeholders: [
    'Direccion de biblioteca',
    'Bibliotecarios',
    'Estudiantes',
    'Docentes',
    'Coordinacion academica',
    'Equipo de TI',
  ],
  assumptions: [
    'La plataforma documenta el sistema, no ejecuta transacciones reales.',
    'Los datos se mantienen como mocks TypeScript sin backend.',
    'Los diagramas Mermaid representan el diseno propuesto.',
  ],
};

export const architectureLayers = [
  {
    name: 'Presentacion',
    description: 'Interfaz web para catalogo, reservas, prestamos, reportes y administracion bibliotecaria.',
  },
  {
    name: 'Dominio',
    description: 'Reglas de negocio para ejemplares, usuarios, prestamos, reservas, sanciones y disponibilidad.',
  },
  {
    name: 'Persistencia futura',
    description: 'Modelo ER preparado para una base de datos relacional cuando se agregue backend.',
  },
];

export const flowSteps: FlowStep[] = [
  {
    title: 'Busqueda',
    owner: 'Estudiante o docente',
    description: 'El usuario consulta el catalogo por titulo, autor, categoria, ISBN o disponibilidad.',
  },
  {
    title: 'Reserva',
    owner: 'Sistema',
    description: 'La plataforma registra una solicitud de reserva si existe al menos un ejemplar disponible.',
  },
  {
    title: 'Prestamo',
    owner: 'Bibliotecario',
    description: 'El personal valida identidad, entrega el ejemplar y asigna fecha de devolucion.',
  },
  {
    title: 'Devolucion',
    owner: 'Bibliotecario',
    description: 'Se registra la devolucion, se actualiza disponibilidad y se calculan sanciones si aplica.',
  },
];
