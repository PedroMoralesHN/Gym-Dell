import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { DiagramCard } from '../../components/docs/DiagramCard';

const erDiagram = `erDiagram
  roles ||--o{ users : assigns
  users ||--o{ loans : requests
  users ||--o{ reservations : creates
  books ||--o{ loans : loaned_as
  books ||--o{ reservations : reserved_as
  loans ||--o| fines : generates

  roles {
    string id PK
    string name
    string description
  }
  users {
    string id PK
    string role_id FK
    string full_name
    string email
    string status
  }
  books {
    string id PK
    string isbn
    string title
    string author
    string category
    int available_copies
  }
  loans {
    string id PK
    string user_id FK
    string book_id FK
    date loan_date
    date due_date
    date return_date
    string status
  }
  reservations {
    string id PK
    string user_id FK
    string book_id FK
    date requested_at
    date expires_at
    string status
  }
  fines {
    string id PK
    string loan_id FK
    decimal amount
    string reason
    string status
  }`;

export function ERDiagram() {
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
      <section className="rounded-lg bg-white p-6 shadow-dashboard ring-1 ring-slate-200">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Modelo de datos</p>
        <h3 className="mt-3 text-2xl font-bold text-slate-950">Diagrama entidad-relacion</h3>
        <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">
          Estructura relacional propuesta para usuarios, roles, libros, prestamos, reservas y multas del sistema.
        </p>
      </section>

      <DiagramCard
        title="ER Biblioteca Universitaria"
        description="Relaciones principales entre users, roles, books, loans, reservations y fines."
        chart={erDiagram}
      />
    </div>
  );
}
