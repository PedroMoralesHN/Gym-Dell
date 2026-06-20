import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { DiagramCard } from '../../components/docs/DiagramCard';

const classDiagram = `classDiagram
  class User {
    +string id
    +string name
    +string email
    +string status
  }
  class Role {
    +string id
    +string name
    +string permissions
  }
  class Book {
    +string isbn
    +string title
    +string author
    +string category
  }
  class Loan {
    +Date loanDate
    +Date dueDate
    +Date returnDate
    +markReturned()
  }
  class Reservation {
    +Date requestedAt
    +Date expiresAt
    +string status
  }
  class Fine {
    +number amount
    +string reason
    +string status
  }
  User "*" --> "1" Role
  User "1" --> "*" Loan
  User "1" --> "*" Reservation
  Book "1" --> "*" Loan
  Book "1" --> "*" Reservation
  Loan "0..1" --> "1" Fine`;

const useCaseDiagram = `flowchart LR
  student[Estudiante]
  teacher[Docente]
  librarian[Bibliotecario]
  admin[Administrador]

  search((Buscar libro))
  reserve((Reservar libro))
  requestLoan((Solicitar prestamo))
  registerLoan((Registrar prestamo))
  returnBook((Devolver libro))
  manageUsers((Administrar usuarios))
  reports((Consultar reportes))

  student --> search
  student --> reserve
  student --> requestLoan
  teacher --> search
  teacher --> reserve
  librarian --> registerLoan
  librarian --> returnBook
  admin --> manageUsers
  admin --> reports`;

const sequenceDiagram = `sequenceDiagram
  participant U as Usuario
  participant UI as Plataforma
  participant C as Catalogo
  participant L as Prestamos
  participant B as Bibliotecario

  U->>UI: Busca libro
  UI->>C: Consulta disponibilidad
  C-->>UI: Lista ejemplares disponibles
  U->>UI: Solicita prestamo
  UI->>L: Crea solicitud
  B->>L: Valida usuario y ejemplar
  L-->>B: Confirma prestamo
  B-->>U: Entrega libro`;

const stateDiagram = `stateDiagram-v2
  [*] --> Disponible
  Disponible --> Reservado: reservar libro
  Reservado --> Prestado: retirar ejemplar
  Reservado --> Disponible: expira reserva
  Disponible --> Prestado: prestamo directo
  Prestado --> Devuelto: devolver libro
  Devuelto --> Disponible: actualizar inventario
  Prestado --> Vencido: supera fecha limite
  Vencido --> DevueltoConMulta: devolver tarde
  DevueltoConMulta --> Disponible: pagar o registrar multa`;

export function UML() {
  const navigate = useNavigate();
  return (
    <div className="space-y-6">
      {/* BOTÓN PARA VOLVER A CONFIGURACIÓN */}
      <button 
        onClick={() => navigate('/configuracion')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors font-medium"
      >
        <ArrowLeft size={20} />
        Volver a Configuración
      </button>
      <DiagramCard
        title="Diagrama de clases"
        description="Modelo orientado a objetos para usuarios, roles, libros, prestamos, reservas y multas."
        chart={classDiagram}
      />
      <DiagramCard
        title="Diagrama de casos de uso"
        description="Interacciones principales entre estudiantes, docentes, bibliotecarios y administradores."
        chart={useCaseDiagram}
      />
      <DiagramCard
        title="Diagrama de secuencia"
        description="Flujo de solicitud y validacion de prestamo dentro del sistema bibliotecario."
        chart={sequenceDiagram}
      />
      <DiagramCard
        title="Diagrama de estados"
        description="Ciclo de vida de un ejemplar desde disponibilidad hasta devolucion y multa."
        chart={stateDiagram}
      />
    </div>
  );
}
