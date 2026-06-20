import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { userStories } from '../../data/userStories';

function parseCriterion(criterion: string) {
  const match = criterion.match(/^Dado que (.*), Cuando (.*), Entonces (.*)\.$/);

  if (!match) {
    return {
      given: criterion,
      when: 'No definido',
      then: 'No definido',
    };
  }

  return {
    given: match[1],
    when: match[2],
    then: match[3],
  };
}

export function Gherkin() {
  const navigate = useNavigate();
  const scenarios = userStories.flatMap((story) =>
    story.acceptanceCriteria.map((criterion, index) => ({
      id: `${story.id}-ESC-${index + 1}`,
      storyId: story.id,
      role: story.role,
      ...parseCriterion(criterion),
    })),
  );

  return (
    <section className="space-y-4">
      {/* BOTÓN PARA VOLVER A CONFIGURACIÓN */}
      <button 
        onClick={() => navigate('/configuracion')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors font-medium"
      >
        <ArrowLeft size={20} />
        Volver a Configuración
      </button>
      {scenarios.map((scenario) => (
        <article
          key={scenario.id}
          className="rounded-lg bg-white p-5 shadow-dashboard ring-1 ring-slate-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
        >
          <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">{scenario.storyId}</p>
              <h3 className="mt-1 text-lg font-bold text-slate-950">{scenario.id}</h3>
            </div>
            <span className="w-fit rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
              {scenario.role}
            </span>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-blue-700">Given</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{scenario.given}</p>
            </div>
            <div className="rounded-lg border border-amber-100 bg-amber-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-amber-700">When</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{scenario.when}</p>
            </div>
            <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">Then</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{scenario.then}</p>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
