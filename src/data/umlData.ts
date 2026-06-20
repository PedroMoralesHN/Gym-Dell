export interface DiagramTab {
  id: string;
  name: string;
  chart: string;
}

export interface UMLItem {
  id: string;
  title: string;
  description: string;
  chart?: string;
  tabs?: DiagramTab[];
}

export interface UMLCategory {
  id: string;
  title: string;
  items: UMLItem[];
}

export const UML_CATEGORIES: UMLCategory[] = [
  {
    id: "structural",
    title: "ESTRUCTURALES",
    items: [
      {
        id: "class",
        title: "Diagrama de Clases",
        description: "Muestra la estructura estática del sistema, incluyendo clases, atributos, métodos y sus relaciones.",
        chart: `classDiagram
    class Cliente {
        +String id
        +String nombre
        +String email
        +String telefono
        +Membresia membresiaActiva
        +registrar()
        +pagarMembresia()
        +reservarClase()
    }
    class Membresia {
        +String tipo
        +Date fechaInicio
        +Date fechaFin
        +Float precio
        +Estado estado
        +renovar()
        +cancelar()
    }
    class Clase {
        +String nombre
        +String horario
        +Int aforoMax
        +Int cuposDisponibles
        +Entrenador entrenador
        +inscribirCliente()
    }
    class Entrenador {
        +String especialidad
        +Float salario
        +asignarClase()
    }
    Cliente "1" -- "1" Membresia : tiene >
    Cliente "0..*" -- "0..*" Clase : reserva >
    Entrenador "1" -- "0..*" Clase : dicta >`
      },
      {
        id: "object",
        title: "Diagrama de Objetos",
        description: "Muestra una vista estática y completa de los objetos de un sistema en un instante de tiempo específico (instancias de las clases).",
        chart: `classDiagram
    object "juan: Cliente" as juan {
      id = "C001"
      nombre = "Juan Pérez"
      email = "juan@mail.com"
    }
    object "membresiaJuan: Membresia" as memJuan {
      tipo = "Anual"
      estado = "Activa"
    }
    object "claseCrossfit: Clase" as crossfit {
      nombre = "Crossfit"
      horario = "18:00"
      cuposDisponibles = 5
    }
    juan -- memJuan : posee
    juan -- crossfit : reservado`
      },
      {
        id: "component",
        title: "Diagrama de Componentes",
        description: "Muestra la organización y las dependencias entre un conjunto de componentes físicos del sistema.",
        chart: `flowchart LR
    UI[Frontend React] --> API[Backend API Rest]
    API --> Auth[Módulo Auth]
    API --> Res[Módulo Reservas]
    API --> Pagos[Módulo Pagos]
    Auth -.-> DB[(Base de Datos\nPostgreSQL)]
    Res -.-> DB
    Pagos -.-> Gateway[Gateway Stripe]
    
    style UI fill:#3b82f6,color:#fff
    style API fill:#8b5cf6,color:#fff
    style DB fill:#10b981,color:#fff`
      },
      {
        id: "deployment",
        title: "Diagrama de Despliegue",
        description: "Modela la arquitectura física del sistema, mostrando los nodos de hardware y el software que corre en ellos.",
        chart: `flowchart TD
    subgraph "Cliente"
        Browser("Navegador Web")
        Mobile("Dispositivo Móvil")
    end
    
    subgraph "Cloud (AWS / Vercel)"
        CDN("CDN (Vercel Edge)")
        LB("Load Balancer")
        Node("Servidor Node.js")
    end
    
    subgraph "Database Server"
        DB[("PostgreSQL\n(Supabase)")]
    end
    
    Browser --> CDN
    Mobile --> CDN
    CDN --> LB
    LB --> Node
    Node --> DB`
      },
      {
        id: "package",
        title: "Diagrama de Paquetes",
        description: "Organiza elementos del modelo en grupos lógicos, mostrando las dependencias entre estos paquetes.",
        chart: `flowchart TD
    subgraph "com.gymdell.core"
        Core[Dominio Core]
    end
    subgraph "com.gymdell.users"
        Users[Gestión Usuarios]
    end
    subgraph "com.gymdell.billing"
        Billing[Facturación]
    end
    subgraph "com.gymdell.scheduling"
        Sched[Horarios y Clases]
    end
    
    Users -.-> Core
    Billing -.-> Core
    Billing -.-> Users
    Sched -.-> Core
    Sched -.-> Users`
      },
      {
        id: "composite",
        title: "Estructura Compuesta",
        description: "Muestra la estructura interna de un clasificador estructurado o una colaboración, incluyendo sus puertos y partes internas.",
        chart: `flowchart LR
    subgraph "Sistema Gestión Gym"
        subgraph "GestorReservas"
            P1((Port in)) --> Validador[Validador de Aforo]
            Validador --> Registro[Registro en DB]
            Registro --> P2((Port out))
        end
    end
    Cliente --> P1
    P2 --> Notificador[Notificaciones Email]`
      },
      {
        id: "profile",
        title: "Diagrama de Perfil",
        description: "Un diagrama de perfil (representado como diagrama de clases extendido) permite adaptar UML para dominios específicos mediante estereotipos.",
        chart: `classDiagram
    class Cliente {
        <<Entity>>
        +String nombre
    }
    class RegistroController {
        <<Controller>>
        +POST()
    }
    class ClienteRepository {
        <<Repository>>
        +save()
    }
    RegistroController --> Cliente
    ClienteRepository --> Cliente`
      }
    ]
  },
  {
    id: "behavioral",
    title: "COMPORTAMIENTO",
    items: [
      {
        id: "usecase",
        title: "Diagrama de Casos de Uso",
        description: "Representa las interacciones entre los actores externos (usuarios, sistemas) y el sistema en sí para alcanzar un objetivo.",
        chart: `flowchart LR
    Actor1(Cliente)
    Actor2(Recepcionista)
    Actor3(Entrenador)
    
    subgraph "Sistema Gym DELL"
        UC1([Registrarse])
        UC2([Pagar Membresía])
        UC3([Reservar Clase])
        UC4([Ver Horarios])
        UC5([Registrar Asistencia])
        UC6([Ver Clientes Inscritos])
    end
    
    Actor1 --> UC1
    Actor1 --> UC2
    Actor1 --> UC3
    Actor1 --> UC4
    
    Actor2 --> UC1
    Actor2 --> UC2
    Actor2 --> UC5
    
    Actor3 --> UC4
    Actor3 --> UC6`
      },
      {
        id: "sequence",
        title: "Diagrama de Secuencia",
        description: "Muestra cómo los objetos interactúan entre sí en un orden secuencial (a través del tiempo). Contiene 7 flujos distintos para el gimnasio.",
        tabs: [
          {
            id: "seq-login",
            name: "1. Login",
            chart: `sequenceDiagram
    actor C as Cliente
    participant UI as Frontend
    participant Auth as AuthAPI
    participant DB as Base de Datos

    C->>UI: Ingresa email y password
    UI->>Auth: POST /api/login (credenciales)
    Auth->>DB: Buscar usuario(email)
    DB-->>Auth: Retorna hash password
    Auth->>Auth: Validar hash(bcrypt)
    alt Credenciales válidas
        Auth-->>UI: Retorna JWT Token
        UI-->>C: Redirige al Dashboard
    else Credenciales inválidas
        Auth-->>UI: Error 401 Unauthorized
        UI-->>C: Muestra mensaje de error
    end`
          },
          {
            id: "seq-reserva",
            name: "2. Reserva de Clase",
            chart: `sequenceDiagram
    actor C as Cliente
    participant UI as Frontend
    participant API as API Reservas
    participant DB as Base de Datos

    C->>UI: Selecciona clase "Crossfit"
    UI->>API: POST /api/reservar (claseId, clienteId)
    API->>DB: Consultar cupos disponibles
    DB-->>API: Cupos = 2
    API->>DB: Insertar registro de reserva
    API->>DB: Actualizar cupos (Cupos - 1)
    DB-->>API: Éxito
    API-->>UI: 200 OK (Reserva confirmada)
    UI-->>C: Muestra confirmación`
          },
          {
            id: "seq-pago",
            name: "3. Pago Membresía",
            chart: `sequenceDiagram
    actor C as Cliente
    participant UI as Frontend
    participant P as Módulo Pagos
    participant G as Stripe Gateway
    participant DB as Base de Datos

    C->>UI: Pagar membresía Anual ($500)
    UI->>P: Procesar pago(tarjeta)
    P->>G: Crear intento de cargo(Stripe)
    G-->>P: Pago exitoso (TransactionID)
    P->>DB: Actualizar fecha de vencimiento
    DB-->>P: Ok
    P-->>UI: Recibo generado
    UI-->>C: Descargar PDF recibo`
          },
          {
            id: "seq-asistencia",
            name: "4. Asistencia",
            chart: `sequenceDiagram
    actor R as Recepcionista
    participant UI as Sistema Recepción
    participant API as API Gym
    participant DB as Base de Datos

    R->>UI: Escanea QR de Cliente
    UI->>API: GET /api/validar-acceso(qrCode)
    API->>DB: Obtener estado membresía
    alt Estado == Activa
        DB-->>API: Membresía Válida
        API->>DB: Registrar log entrada
        API-->>UI: Acceso Permitido (Luz Verde)
    else Estado == Vencida
        DB-->>API: Membresía Expirada
        API-->>UI: Acceso Denegado (Luz Roja)
    end`
          },
          {
            id: "seq-cancelar",
            name: "5. Cancelar Reserva",
            chart: `sequenceDiagram
    actor C as Cliente
    participant UI as Frontend
    participant API as API Reservas
    participant DB as Base de Datos

    C->>UI: Cancelar reserva de "Yoga"
    UI->>API: DELETE /api/reservas/{id}
    API->>DB: Eliminar registro reserva
    API->>DB: Aumentar cupos (Cupos + 1)
    DB-->>API: Éxito
    API-->>UI: 200 OK
    UI-->>C: Reserva cancelada exitosamente`
          },
          {
            id: "seq-reporte",
            name: "6. Reporte Admin",
            chart: `sequenceDiagram
    actor A as Administrador
    participant UI as Admin Dashboard
    participant API as Reportes API
    participant DB as Data Warehouse

    A->>UI: Solicitar ingresos mensuales
    UI->>API: GET /api/reportes/ingresos?mes=actual
    API->>DB: Query sumatoria pagos (GROUP BY dia)
    DB-->>API: Dataset resultados
    API-->>UI: JSON Datos formateados
    UI-->>A: Renderiza Gráfico de barras`
          },
          {
            id: "seq-notificacion",
            name: "7. Notificación Vencimiento",
            chart: `sequenceDiagram
    participant CR as Cron Job (Diario)
    participant API as Sistema Notificaciones
    participant DB as Base de Datos
    participant Email as Servicio Email (SendGrid)

    CR->>API: Disparar revisión de vencimientos
    API->>DB: Buscar clientes con vencimiento < 3 días
    DB-->>API: Lista de 50 clientes
    loop Por cada cliente
        API->>Email: Enviar(plantilla_vencimiento, emailCliente)
        Email-->>API: Enviado OK
    end`
          }
        ]
      },
      {
        id: "communication",
        title: "Diagrama de Comunicación",
        description: "Similar al de secuencia pero se enfoca en las relaciones entre objetos en lugar del tiempo.",
        chart: `flowchart TD
    Cliente((1: Solicitar \n Reserva)) --> UI[Frontend]
    UI((2: Enviar Datos)) --> API[API Rest]
    API((3: Validar Cupo)) --> Val[Validador]
    API((4: Guardar)) --> DB[(Base Datos)]
    DB((5: Ok)) -.-> API
    API((6: Confirmar)) -.-> UI`
      },
      {
        id: "state",
        title: "Diagrama de Estados",
        description: "Muestra los diferentes estados por los que puede pasar un objeto durante su ciclo de vida (6 estados de membresía).",
        chart: `stateDiagram-v2
    [*] --> Inactiva : Registro nuevo
    Inactiva --> Activa : Realizar Pago
    Activa --> PorVencer : Faltan 3 días
    PorVencer --> Activa : Renovar
    PorVencer --> Vencida : Pasa fecha fin
    Activa --> Congelada : Solicitar pausa
    Congelada --> Activa : Reanudar
    Vencida --> Cancelada : No renueva en 30 días
    Cancelada --> [*]`
      },
      {
        id: "activity",
        title: "Diagrama de Actividades",
        description: "Representa flujos de trabajo paso a paso o la lógica de negocio (contiene 4 flujos).",
        tabs: [
          {
            id: "act-reserva",
            name: "1. Flujo de Reserva",
            chart: `flowchart TD
    Start((Inicio)) --> Login{¿Logueado?}
    Login -- No --> FormLogin[Ir a Login]
    Login -- Sí --> Lista[Ver Clases Disponibles]
    Lista --> Seleccionar[Seleccionar Clase]
    Seleccionar --> Check{¿Hay cupos?}
    Check -- No --> Espera[Añadir a lista de espera]
    Check -- Sí --> Confirmar[Confirmar Reserva]
    Confirmar --> Notificar[Enviar Email Confirmación]
    Notificar --> End((Fin))`
          },
          {
            id: "act-registro",
            name: "2. Registro Nuevo Cliente",
            chart: `flowchart TD
    Start((Inicio)) --> Datos[Llenar Formulario Personal]
    Datos --> Membresia[Seleccionar Tipo Membresia]
    Membresia --> Pago[Procesar Pago]
    Pago --> CheckPago{¿Pago Exitoso?}
    CheckPago -- No --> Error[Mostrar Error y Reintentar]
    CheckPago -- Sí --> Crear[Crear Cuenta en DB]
    Crear --> Alta[Activar Membresia]
    Alta --> Bienvenida[Enviar Email Bienvenida]
    Bienvenida --> End((Fin))`
          },
          {
            id: "act-ingreso",
            name: "3. Ingreso al Local",
            chart: `flowchart TD
    Start((Inicio)) --> Escanear[Escanear Código QR]
    Escanear --> Validar[Consultar Base de Datos]
    Validar --> CheckEstado{Estado Membresía}
    CheckEstado -- Activa --> Permitir[Abrir Torniquete Verde]
    CheckEstado -- Vencida --> Bloquear[Bloqueo Torniquete Rojo]
    CheckEstado -- Congelada --> Bloquear
    Permitir --> Log[Registrar Asistencia]
    Log --> End((Fin))
    Bloquear --> Info[Mostrar a Recepción] --> End`
          },
          {
            id: "act-cierre",
            name: "4. Cierre de Caja (Recepcionista)",
            chart: `flowchart TD
    Start((Inicio)) --> Init[Iniciar Cierre 22:00]
    Init --> Sumar[Sumar pagos efectivo]
    Sumar --> SumarT[Sumar pagos tarjeta]
    SumarT --> Cuadre{¿Cuadra con Sistema?}
    Cuadre -- Sí --> Generar[Generar Reporte Diario]
    Cuadre -- No --> Revision[Revisión Manual Transacciones]
    Revision --> Generar
    Generar --> Enviar[Enviar a Gerencia]
    Enviar --> End((Fin))`
          }
        ]
      },
      {
        id: "interaction",
        title: "Vista de Interacción",
        description: "Una visión global que engloba secuencias y comunicaciones. En Mermaid se representa a menudo como flujos de interacción de alto nivel.",
        chart: `flowchart LR
    C[Cliente] -- "1. Solicita Reserva" --> S[Sistema]
    S -- "2. Valida" --> DB[(Base de Datos)]
    DB -- "3. Retorna Data" --> S
    S -- "4. Email" --> N[Notificador]
    S -- "5. Respuesta" --> C`
      },
      {
        id: "timing",
        title: "Diagrama de Tiempo",
        description: "Muestra el comportamiento de los objetos en un período de tiempo estricto. (Simulado mediante Gantt en Mermaid).",
        chart: `gantt
    title Tiempos de Carga y Procesamiento del Gym DELL
    dateFormat  s
    axisFormat  %S
    
    section Usuario
    Click Reserva       :a1, 0, 1s
    Espera UI           :a2, after a1, 2s
    
    section API Rest
    Recibe Request      :b1, after a1, 0.5s
    Valida Reglas       :b2, after b1, 0.5s
    
    section Database
    Query Cupos         :c1, after b2, 0.5s
    Insert Reserva      :c2, after c1, 0.5s`
      }
    ]
  }
];
