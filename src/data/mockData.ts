// ==========================================
// SISTEMA DE GESTIÓN DE GIMNASIO - GYM DELL
// ==========================================

export const REQUIREMENTS = {
  functional: [
    "1. El sistema debe permitir registrar nuevos clientes con sus datos personales y plan de membresía seleccionado.",
    "2. El sistema debe gestionar las reservas de clases grupales (Crossfit, Yoga, Spinning), validando el aforo máximo.",
    "3. El sistema debe procesar el pago de membresías (mensual/anual) y emitir comprobantes de pago digitales.",
    "4. El sistema debe notificar al usuario cuando su membresía esté a tres días de vencer.",
    "5. El sistema debe permitir a los entrenadores registrar el progreso de peso y medidas de los clientes."
  ],
  nonFunctional: [
    "1. Rendimiento: El sistema debe cargar cualquier página en menos de 2 segundos bajo una carga de 100 usuarios concurrentes.",
    "2. Seguridad: Todas las contraseñas deben estar encriptadas usando el algoritmo bcrypt.",
    "3. Disponibilidad: El sistema debe tener un uptime del 99.9% (máximo 8 horas de inactividad al año).",
    "4. Usabilidad: La interfaz debe ser responsive, adaptándose correctamente a dispositivos móviles y tablets.",
    "5. Mantenibilidad: El código fuente debe estar estructurado en componentes React reutilizables usando TypeScript."
  ]
};

export const USER_STORIES = [
  {
    id: "US01",
    role: "Cliente del gimnasio",
    action: "ver el horario de las clases disponibles de la semana",
    benefit: "poder organizar mi tiempo y planificar mis entrenamientos."
  },
  {
    id: "US02",
    role: "Recepcionista",
    action: "registrar el pago mensual de un cliente en el sistema",
    benefit: "mantener actualizado el estado de su membresía y permitirle el acceso."
  },
  {
    id: "US03",
    role: "Entrenador",
    action: "ver la lista de clientes inscritos en mi clase",
    benefit: "saber cuántas personas asistirán y preparar el equipo necesario."
  }
];

// Backlog priorizado con el método MoSCoW
export const BACKLOG_MOSCOW = {
  mustHave: [
    "Registro y autenticación de usuarios.",
    "Gestión de pagos de membresías.",
    "Reserva y cancelación de clases grupales.",
    "Control de acceso al gimnasio (validación de membresía activa)."
  ],
  shouldHave: [
    "Notificaciones automáticas de vencimiento de membresía.",
    "Seguimiento de peso y medidas corporales del cliente.",
    "Panel de control (Dashboard) para administradores con estadísticas."
  ],
  couldHave: [
    "Integración con pasarelas de pago online (Stripe/PayPal).",
    "Rutinas de entrenamiento personalizadas en la app.",
    "Tienda virtual para venta de suplementos y ropa deportiva."
  ],
  wontHave: [
    "Reconocimiento facial para control de acceso (para esta primera versión).",
    "App nativa en iOS/Android (se usará PWA inicialmente)."
  ]
};

// Escenarios en formato Gherkin (Given/When/Then)
export const GHERKIN_SCENARIOS = `
Feature: Reservar clase
  Scenario: Reserva exitosa de una clase con cupos disponibles
    Given que el cliente "Juan" tiene una membresía activa
    And la clase de "Crossfit" a las "18:00" tiene 2 cupos disponibles
    When Juan selecciona la clase de "Crossfit" y presiona "Reservar"
    Then el sistema confirma la reserva
    And la clase reduce sus cupos disponibles a 1
    And Juan recibe un correo de confirmación de reserva

Feature: Pago de membresía
  Scenario: Pago exitoso de membresía mensual en recepción
    Given que la membresía de "Ana" ha expirado
    And Ana se encuentra en la recepción para pagar en efectivo
    When el recepcionista registra un pago de "$50" por "1 mes"
    Then el sistema actualiza el estado de la membresía de Ana a "Activa"
    And la fecha de vencimiento se extiende por 30 días
      And se genera un recibo de pago digital a nombre de Ana
`;

// Definición de la interfaz
export interface Cliente {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  estado: 'Activo' | 'Inactivo';
  membresia: string;
  fechaRegistro: string;
}

// Datos simulados iniciales
export const mockClientes: Cliente[] = [
  {
    id: "CLI-001",
    nombre: "Ana García",
    email: "ana.garcia@email.com",
    telefono: "+504 9988-7766",
    estado: "Activo",
    membresia: "Premium Anual",
    fechaRegistro: "2026-01-15"
  },
  {
    id: "CLI-002",
    nombre: "Carlos López",
    email: "clopez@email.com",
    telefono: "+504 8877-6655",
    estado: "Activo",
    membresia: "Básica Mensual",
    fechaRegistro: "2026-03-10"
  },
  {
    id: "CLI-003",
    nombre: "María Rodríguez",
    email: "mrodriguez@email.com",
    telefono: "+504 3344-5566",
    estado: "Inactivo",
    membresia: "Ninguna",
    fechaRegistro: "2025-11-20"
  }
];
