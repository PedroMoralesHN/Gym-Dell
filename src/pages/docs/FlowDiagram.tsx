import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { DiagramCard } from '../../components/docs/DiagramCard';

const libraryFlow = `flowchart TD
  A[Login] --> B{Credenciales validas?}
  B -- No --> C[Mostrar error]
  C --> A
  B -- Si --> D[Buscar libro]
  D --> E[Solicitar prestamo]
  E --> F[Validar disponibilidad]
  F -- No disponible --> G[Ofrecer reserva o nueva busqueda]
  G --> D
  F -- Disponible --> H[Registrar prestamo]
  H --> I[Entregar libro]
  I --> J[Devolver libro]
  J --> K{Hay retraso?}
  K -- No --> L[Cerrar prestamo]
  K -- Si --> M[Calcular multa]
  M --> N[Registrar multa]
  N --> L
  L --> O[Actualizar disponibilidad]`;

export function FlowDiagram() {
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
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Flujo operativo</p>
        <h3 className="mt-3 text-2xl font-bold text-slate-950">Proceso de prestamo y devolucion</h3>
        <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">
          Flujo completo desde login y busqueda de libro hasta registro de prestamo, devolucion y calculo de multa si
          existe retraso.
        </p>
      </section>

      <DiagramCard
        title="Flujo principal de biblioteca"
        description="Incluye login, busqueda, solicitud de prestamo, validacion, registro, devolucion y calculo de multa."
        chart={libraryFlow}
      />
    </div>
  );
}
