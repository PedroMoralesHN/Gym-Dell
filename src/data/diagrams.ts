export const diagrams = {
  architecture: `flowchart LR
    ADM[Administrador] --> UI[Aplicacion React]
    UI --> C[Modulo Clientes]
    UI --> P[Modulo Membresias]
    UI --> R[Modulo Clases]
    UI --> A[Modulo Dashboard]
    C --> LS[LocalStorage]
    P --> LS
    R --> LS
    A --> LS`,
  uml: `classDiagram
    class Cliente {
      +string id
      +string nombre
      +string telefono
      +string email
    }
    class Membresia {
      +string id
      +string nombre
      +float precio
      +string duracion
    }
    class Clase {
      +string id
      +string nombre
      +string instructor
      +int capacidad
      +string horario
    }
    Cliente "*" --> "1" Membresia`,
  er: `erDiagram
    GIMNASIO ||--o{ MEMBRESIA : ofrece
    GIMNASIO ||--o{ CLASE : programa
    MEMBRESIA ||--o{ CLIENTE : asignada_a
    CLIENTE ||--o{ CLASE : reserva_cupo
    INSTRUCTOR ||--o{ CLASE : imparte
    
    CLIENTE {
        string id
        string nombre
        string email
        string telefono
        string estado
    }
    MEMBRESIA {
        string id
        string nombre
        float precio
        string duracion
    }
    CLASE {
        string id
        string nombre
        string instructor
        int capacidad
        string horario
    }`,
  flows: `sequenceDiagram
    participant ADM as Administrador
    participant UI as Interfaz (React)
    participant ROUTER as React Router
    participant LS as LocalStorage (DB)
    
    ADM->>UI: Ingresa Credenciales
    UI->>LS: Genera Token de Sesión
    LS-->>UI: Acceso Concedido
    UI->>ROUTER: Redirige a Dashboard (/)
    ROUTER->>LS: Consulta estadísticas globales
    LS-->>ROUTER: Retorna datos de Clientes y Clases
    ROUTER-->>ADM: Muestra Panel Analítico
    ADM->>UI: Abre Módulo de Clientes
    UI->>ADM: Muestra Tabla de Usuarios
    ADM->>UI: Agrega Nuevo Cliente
    UI->>LS: Persiste datos del Cliente
    LS-->>UI: Confirma guardado
    UI-->>ADM: Actualiza Tabla en tiempo real`,
};
