import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
const principles = [
  {
    name: 'SSOT',
    title: 'Single Source of Truth',
    explanation: 'El estado principal de cada vista se inicializa leyendo la base local y actualizando la UI de forma sincronizada.',
    example: 'Estados locales con lectura inicial de localStorage.',
  },
  {
    name: 'SOC',
    title: 'Separation of Concerns',
    explanation: 'El contenedor principal (Layout) maneja la estructura estructural visual, mientras que Outlet inyecta la lógica de cada página independiente.',
    example: 'Layout con Sidebar y Outlet.',
  },
  {
    name: 'Lazy Init',
    title: 'Lazy Initialization',
    explanation: 'Uso de funciones flecha en useState(() => localStorage.getItem(...)) para evitar borrados accidentales de datos durante el renderizado inicial de React.',
    example: 'useState(() => getInitialData())',
  },
  {
    name: 'Guard Pattern',
    title: 'Protección de Rutas',
    explanation: 'Uso de un componente wrapper que evalúa la existencia de un token de sesión antes de renderizar componentes privados.',
    example: 'ProtectedRoute verifica el token antes de <Outlet />.',
  },
];

export function SolidPatterns() {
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
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Diseno orientado a objetos</p>
        <h3 className="mt-3 text-2xl font-bold text-slate-950">Patrones y Buenas Prácticas en Gym DELL</h3>
        <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">
          Estos principios ayudan a mantener la aplicación React ordenada, optimizada y segura.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {principles.map((principle) => (
          <article key={principle.name} className="rounded-lg bg-white p-5 shadow-dashboard ring-1 ring-slate-200">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                  {principle.name}
                </span>
                <h4 className="mt-4 text-lg font-bold text-slate-950">{principle.title}</h4>
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">{principle.explanation}</p>
            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Ejemplo</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{principle.example}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
