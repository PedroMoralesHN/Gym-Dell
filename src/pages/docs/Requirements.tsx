import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MoscowBadge, RequirementTypeBadge, StatusBadge } from '../../components/docs/Badge';
import { requirements } from '../../data/requirements';

export function Requirements() {
  const navigate = useNavigate();
  return (
    <section className="overflow-hidden rounded-lg bg-white shadow-dashboard ring-1 ring-slate-200">
      {/* BOTÓN PARA VOLVER A CONFIGURACIÓN */}
      <button 
        onClick={() => navigate('/configuracion')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors font-medium"
      >
        <ArrowLeft size={20} />
        Volver a Configuración
      </button>
      <div className="border-b border-slate-200 p-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Analisis funcional</p>
        <h3 className="mt-2 text-xl font-bold text-slate-950">Requisitos del sistema</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Matriz de requisitos funcionales y no funcionales del Sistema de Biblioteca Universitaria.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] border-separate border-spacing-0 text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3">ID</th>
              <th className="px-5 py-3">Tipo</th>
              <th className="px-5 py-3">Descripcion</th>
              <th className="px-5 py-3">Prioridad</th>
              <th className="px-5 py-3">Criterio de aceptacion</th>
              <th className="px-5 py-3">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {requirements.map((requirement) => (
              <tr key={requirement.id} className="align-top">
                <td className="px-5 py-4 font-bold text-slate-950">{requirement.id}</td>
                <td className="px-5 py-4">
                  <RequirementTypeBadge type={requirement.type} />
                  <p className="mt-2 text-xs text-slate-500">{requirement.type}</p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-900">{requirement.title}</p>
                  <p className="mt-1 leading-6 text-slate-600">{requirement.description}</p>
                </td>
                <td className="px-5 py-4">
                  <MoscowBadge priority={requirement.priority} />
                </td>
                <td className="px-5 py-4 leading-6 text-slate-600">{requirement.acceptanceCriterion}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={requirement.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
