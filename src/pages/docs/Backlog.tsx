import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MoscowBadge, StatusBadge } from '../../components/docs/Badge';
import { backlog } from '../../data/backlog';
import type { MoscowPriority } from '../../types/docs';

const groups: Array<{ label: string; priority: MoscowPriority }> = [
  { label: 'Must Have', priority: 'Must' },
  { label: 'Should Have', priority: 'Should' },
  { label: 'Could Have', priority: 'Could' },
  { label: 'Won\'t Have', priority: 'Won\'t' },
];

export function Backlog() {
  const navigate = useNavigate();
  return (
    <div className="space-y-5">
      {/* BOTÓN PARA VOLVER A CONFIGURACIÓN */}
      <button 
        onClick={() => navigate('/configuracion')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors font-medium"
      >
        <ArrowLeft size={20} />
        Volver a Configuración
      </button>
      {groups.map((group) => {
        const items = backlog.filter((item) => item.priority === group.priority);

        return (
          <section key={group.priority} className="overflow-hidden rounded-lg bg-white shadow-dashboard ring-1 ring-slate-200">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">MoSCoW</p>
                <h3 className="mt-1 text-lg font-bold text-slate-950">{group.label}</h3>
              </div>
              <div className="flex items-center gap-2">
                <MoscowBadge priority={group.priority} />
                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                  {items.length} items
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-separate border-spacing-0 text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3">ID</th>
                    <th className="px-5 py-3">Elemento</th>
                    <th className="px-5 py-3">Sprint</th>
                    <th className="px-5 py-3">Esfuerzo</th>
                    <th className="px-5 py-3">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {items.length > 0 ? (
                    items.map((item) => (
                      <tr key={item.id}>
                        <td className="px-5 py-4 font-bold text-slate-950">{item.id}</td>
                        <td className="px-5 py-4 font-medium text-slate-700">{item.title}</td>
                        <td className="px-5 py-4 text-slate-600">{item.sprint}</td>
                        <td className="px-5 py-4 text-slate-600">{item.effort} puntos</td>
                        <td className="px-5 py-4">
                          <StatusBadge status={item.status} />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td className="px-5 py-4 text-slate-500" colSpan={5}>
                        No hay elementos en esta prioridad.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}
    </div>
  );
}
