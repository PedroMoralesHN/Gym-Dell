import type { UserStory } from '../types/docs';

export const userStories: UserStory[] = [
  {
    id: 'HU-01',
    role: 'Administrador',
    goal: 'Registrar un nuevo cliente',
    benefit: 'llevar el control de los asistentes al gimnasio',
    priority: 'Must',
    acceptanceCriteria: [
      'Dado que el administrador está en la vista Clientes, Cuando llena el formulario y guarda, Entonces el nuevo cliente aparece en la tabla dinámicamente.',
    ],
  },
  {
    id: 'HU-02',
    role: 'Administrador',
    goal: 'Crear una clase grupal',
    benefit: 'organizar los horarios del gimnasio',
    priority: 'Must',
    acceptanceCriteria: [
      'Dado que el administrador accede a Clases, Cuando define una clase (ej. Yoga) con su capacidad e instructor, Entonces la clase queda disponible en la agenda.',
    ],
  },
  {
    id: 'HU-03',
    role: 'Administrador',
    goal: 'Visualizar el estado general del negocio en un solo lugar',
    benefit: 'tener un control rápido de las métricas',
    priority: 'Must',
    acceptanceCriteria: [
      'Dado que hay datos registrados, Cuando el administrador entra al Inicio, Entonces ve el cálculo automático de clientes activos y próximas clases.',
    ],
  },
  {
    id: 'HU-04',
    role: 'Administrador',
    goal: 'Proteger el acceso al sistema',
    benefit: 'evitar acceso no autorizado a los datos',
    priority: 'Must',
    acceptanceCriteria: [
      'Dado que un usuario no autorizado intenta entrar a /clientes, Cuando presiona Enter, Entonces el sistema lo redirige a la pantalla de Login.',
    ],
  },
];
