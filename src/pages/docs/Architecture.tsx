import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MermaidDiagram } from '../../components/docs/MermaidDiagram';

const cleanArchitectureDiagram = `flowchart TB
  UI[Presentation / UI\\nReact views, forms, dashboard] --> APP[Application / Use Cases\\nBuscar libro, reservar ejemplar, registrar prestamo]
  APP --> DOMAIN[Domain / Entities\\nUsuario, Libro, Ejemplar, Prestamo, Reserva, Sancion]
  INFRA[Infrastructure / Database\\nRepositorios, API futura, base de datos] --> APP
  APP --> PORTS[Repository Interfaces\\nBookRepository, LoanRepository, UserRepository]
  PORTS -. implementadas por .-> INFRA
  DOMAIN -. reglas puras .-> APP`;

const layers = [
  {
    name: 'Views/Pages',
    responsibility: 'Componentes principales que representan pantallas (Home.tsx, Clientes.tsx, Login.tsx).',
    examples: ['Home', 'Clientes', 'Login', 'Configuración'],
  },
  {
    name: 'Components/UI',
    responsibility: 'Elementos reutilizables de la interfaz.',
    examples: ['Sidebar', 'Layout', 'Modales'],
  },
  {
    name: 'Routing (App.tsx)',
    responsibility: 'Orquestador de navegación (react-router-dom) con protección de rutas.',
    examples: ['ProtectedRoute', 'BrowserRouter', 'Routes'],
  },
  {
    name: 'Data/Persistence',
    responsibility: 'Lógica de acceso a datos simulada mediante localStorage y useEffect hooks para mantener el estado sincronizado.',
    examples: ['LocalStorage API', 'useState', 'useEffect'],
  },
];

export function Architecture() {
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
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Clean Architecture</p>
        <h3 className="mt-3 text-2xl font-bold text-slate-950">Arquitectura propuesta para Biblioteca Universitaria</h3>
        <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">
          La solucion se organiza separando interfaz, casos de uso, reglas de negocio e infraestructura. Esta separacion
          permite cambiar la base de datos, la API o la interfaz sin reescribir las reglas centrales de prestamos,
          reservas y disponibilidad.
        </p>
      </section>

      <section className="grid gap-4 lg:grid-cols-4">
        {layers.map((layer) => (
          <article key={layer.name} className="rounded-lg bg-white p-5 shadow-dashboard ring-1 ring-slate-200">
            <h4 className="text-base font-bold text-slate-950">{layer.name}</h4>
            <p className="mt-3 text-sm leading-6 text-slate-600">{layer.responsibility}</p>
            <div className="mt-4 space-y-2">
              {layer.examples.map((example) => (
                <div key={example} className="rounded-md bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600">
                  {example}
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="rounded-lg bg-white p-6 shadow-dashboard ring-1 ring-slate-200">
        <h4 className="mb-4 text-xl font-bold text-slate-950">Diagrama de capas</h4>
        <MermaidDiagram chart={cleanArchitectureDiagram} />
      </section>
    </div>
  );
}
