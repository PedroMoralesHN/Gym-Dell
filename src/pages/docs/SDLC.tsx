import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
const phases = [
  {
    name: 'Requisitos',
    accent: 'bg-blue-600',
    description: 'Se identifican actores (Administrador, Clientes, Instructores), necesidades operativas, reglas de negocio para gestión de planes, control de clases y registros.',
    outputs: ['Requisitos funcionales', 'Requisitos no funcionales', 'Historias Connextra', 'Criterios Gherkin'],
  },
  {
    name: 'Diseño',
    accent: 'bg-cyan-600',
    description: 'Se modela la solución mediante arquitectura UI/UX moderna (Clean UI), entidades principales y relaciones.',
    outputs: ['Arquitectura Frontend', 'Modelo ER del Dominio', 'Flujos Mermaid'],
  },
  {
    name: 'Implementación',
    accent: 'bg-emerald-600',
    description: 'Desarrollo modular en React con TypeScript y Tailwind CSS. Creación de los módulos (Dashboard, Clientes, Clases, Membresías, Configuración).',
    outputs: ['Componentes React', 'Persistencia en LocalStorage', 'Enrutamiento protegido'],
  },
  {
    name: 'Pruebas',
    accent: 'bg-amber-600',
    description: 'Validación de reactividad en tiempo real, persistencia de datos al recargar la página y seguridad del Login.',
    outputs: ['Pruebas de usabilidad', 'Validación de Hot Module Replacement (HMR)'],
  },
  {
    name: 'Despliegue',
    accent: 'bg-violet-600',
    description: 'Preparación del entorno de desarrollo con Vite.',
    outputs: ['Aplicación SPA', 'Servidor de desarrollo local'],
  },
  {
    name: 'Mantenimiento',
    accent: 'bg-slate-700',
    description: 'Ajustes de interfaz, refactorización de rutas y limpieza de deuda técnica.',
    outputs: ['Integración de documentación en el propio sistema'],
  },
];
export function SDLC() {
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
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Ciclo de vida del software</p>
        <h3 className="mt-3 text-2xl font-bold text-slate-950">Fases SDLC del Sistema Gym DELL</h3>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
          Vista visual del proceso de ingenieria usado para construir la plataforma Gym DELL.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {phases.map((phase, index) => (
          <article key={phase.name} className="rounded-lg bg-white p-5 shadow-dashboard ring-1 ring-slate-200">
            <div className="flex items-center gap-3">
              <span className={`grid h-11 w-11 place-items-center rounded-lg text-sm font-bold text-white ${phase.accent}`}>
                {index + 1}
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Fase</p>
                <h4 className="text-lg font-bold text-slate-950">{phase.name}</h4>
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-600">{phase.description}</p>

            <div className="mt-5 grid gap-2">
              {phase.outputs.map((output) => (
                <div key={output} className="rounded-md bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700">
                  {output}
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
