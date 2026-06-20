import type { Requirement } from '../types/docs';

export const functionalRequirements: Requirement[] = [
  {
    id: 'RF-01',
    title: 'Dashboard Analítico',
    type: 'Funcional',
    priority: 'Must',
    status: 'Validado',
    description: 'El sistema debe mostrar métricas en tiempo real de clientes activos, clases y actividad reciente.',
    acceptanceCriterion: 'El dashboard muestra correctamente el total de clientes y clases.',
  },
  {
    id: 'RF-02',
    title: 'Gestión de Clientes (CRUD)',
    type: 'Funcional',
    priority: 'Must',
    status: 'Validado',
    description: 'El administrador debe poder registrar, editar, buscar y eliminar clientes.',
    acceptanceCriterion: 'Se puede agregar y eliminar clientes, reflejando los cambios en la UI.',
  },
  {
    id: 'RF-03',
    title: 'Gestión de Membresías',
    type: 'Funcional',
    priority: 'Must',
    status: 'Validado',
    description: 'El sistema debe permitir definir planes de precios, duración y beneficios.',
    acceptanceCriterion: 'Se pueden consultar y asignar planes a clientes.',
  },
  {
    id: 'RF-04',
    title: 'Agenda de Clases',
    type: 'Funcional',
    priority: 'Must',
    status: 'Validado',
    description: 'Se debe poder programar clases grupales asignando instructor, horario y capacidad máxima.',
    acceptanceCriterion: 'Las clases se visualizan y permiten la inscripción simulada.',
  },
  {
    id: 'RF-05',
    title: 'Autenticación Segura',
    type: 'Funcional',
    priority: 'Must',
    status: 'Validado',
    description: 'El acceso al panel de administración debe estar protegido por un Login.',
    acceptanceCriterion: 'Redirige a login si no hay token.',
  },
  {
    id: 'RF-06',
    title: 'Reset de Datos',
    type: 'Funcional',
    priority: 'Should',
    status: 'Validado',
    description: 'El sistema debe incluir una "Zona de Peligro" para borrar la base de datos local y reiniciar.',
    acceptanceCriterion: 'Al presionar reiniciar, se borran los datos del localStorage y recarga.',
  },
];

export const nonFunctionalRequirements: Requirement[] = [
  {
    id: 'RNF-01',
    title: 'Persistencia Local',
    type: 'No funcional',
    priority: 'Must',
    status: 'Validado',
    description: 'Los datos deben guardarse en el localStorage del navegador para no perderse al recargar.',
    acceptanceCriterion: 'Los datos sobreviven a un refresco del navegador.',
  },
  {
    id: 'RNF-02',
    title: 'UI/UX Responsiva',
    type: 'No funcional',
    priority: 'Must',
    status: 'Validado',
    description: 'La interfaz debe adaptarse a dispositivos móviles y escritorio usando Tailwind CSS.',
    acceptanceCriterion: 'Diseño legible en múltiples resoluciones.',
  },
  {
    id: 'RNF-03',
    title: 'Navegación SPA',
    type: 'No funcional',
    priority: 'Should',
    status: 'Validado',
    description: 'El cambio entre módulos debe ser instantáneo sin recargar el navegador (React Router).',
    acceptanceCriterion: 'Navegación sin flash de recarga de página.',
  },
  {
    id: 'RNF-04',
    title: 'Tipado Estricto',
    type: 'No funcional',
    priority: 'Must',
    status: 'Validado',
    description: 'El código debe estar escrito en TypeScript para prevenir errores en tiempo de ejecución.',
    acceptanceCriterion: 'Sin errores de tipado de TS en build.',
  },
];

export const requirements: Requirement[] = [...functionalRequirements, ...nonFunctionalRequirements];
