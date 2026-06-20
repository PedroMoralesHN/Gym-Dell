import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MoscowBadge } from '../../components/docs/Badge';
import { userStories } from '../../data/userStories';

export function UserStories() {
  const navigate = useNavigate();
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {/* BOTÓN PARA VOLVER A CONFIGURACIÓN */}
      <button 
        onClick={() => navigate('/configuracion')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors font-medium"
      >
        <ArrowLeft size={20} />
        Volver a Configuración
      </button>
      {userStories.map((story) => (
        <article
          key={story.id}
          className="rounded-lg bg-white p-5 shadow-dashboard ring-1 ring-slate-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="rounded-md bg-cyan-50 px-2.5 py-1 text-xs font-bold text-cyan-700">{story.id}</span>
              <h3 className="mt-4 text-lg font-bold text-slate-950">Historia de usuario</h3>
            </div>
            <MoscowBadge priority={story.priority} />
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-700">
            Como <strong>{story.role}</strong>, quiero <strong>{story.goal}</strong>, para{' '}
            <strong>{story.benefit}</strong>.
          </p>
        </article>
      ))}
    </section>
  );
}
