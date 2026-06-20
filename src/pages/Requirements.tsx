import { REQUIREMENTS, USER_STORIES, GHERKIN_SCENARIOS, BACKLOG_MOSCOW } from '../data/mockData';
import { CheckSquare, Info, LayoutTemplate, Terminal, ListTodo } from 'lucide-react';

const Requirements = () => {
  const getMoscowBadge = (type: string) => {
    switch (type) {
      case 'must':
        return <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase border border-red-200">Must Have</span>;
      case 'should':
        return <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase border border-blue-200">Should Have</span>;
      case 'could':
        return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase border border-green-200">Could Have</span>;
      case 'wont':
        return <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase border border-gray-200">Won't Have</span>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Ingeniería de Requisitos</h1>
        <p className="text-gray-500 mt-2 text-lg">Especificaciones, Historias de Usuario y Criterios de Aceptación.</p>
      </div>

      {/* Grid de Requisitos */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        
        {/* Requisitos Funcionales y No Funcionales */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden">
            <div className="bg-blue-600 p-4 text-white flex items-center gap-2">
              <CheckSquare className="w-5 h-5" />
              <h2 className="font-bold">Requisitos Funcionales</h2>
            </div>
            <ul className="divide-y divide-gray-50">
              {REQUIREMENTS.functional.map((req, idx) => (
                <li key={idx} className="p-4 hover:bg-gray-50 transition-colors text-sm text-gray-700 leading-relaxed">
                  {req}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden">
            <div className="bg-purple-600 p-4 text-white flex items-center gap-2">
              <Info className="w-5 h-5" />
              <h2 className="font-bold">Requisitos No Funcionales</h2>
            </div>
            <ul className="divide-y divide-gray-50">
              {REQUIREMENTS.nonFunctional.map((req, idx) => (
                <li key={idx} className="p-4 hover:bg-gray-50 transition-colors text-sm text-gray-700 leading-relaxed">
                  {req}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          {/* Historias de Usuario (Connextra) */}
          <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden">
            <div className="bg-gray-800 p-4 text-white flex items-center gap-2">
              <LayoutTemplate className="w-5 h-5" />
              <h2 className="font-bold">Historias de Usuario (Formato Connextra)</h2>
            </div>
            <div className="p-6 space-y-4">
              {USER_STORIES.map((story) => (
                <div key={story.id} className="p-5 rounded-xl bg-gray-50 border border-gray-100 relative group hover:border-blue-200 hover:shadow-sm transition-all">
                  <span className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold shadow-md">
                    {story.id}
                  </span>
                  <div className="ml-2 text-sm space-y-2 leading-relaxed text-gray-700">
                    <p><span className="font-bold text-blue-600">Como</span> {story.role},</p>
                    <p><span className="font-bold text-green-600">Quiero</span> {story.action},</p>
                    <p><span className="font-bold text-purple-600">Para</span> {story.benefit}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Backlog MoSCoW */}
          <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden">
            <div className="bg-amber-500 p-4 text-white flex items-center gap-2">
              <ListTodo className="w-5 h-5" />
              <h2 className="font-bold">Backlog Priorizado (MoSCoW)</h2>
            </div>
            <div className="p-0 overflow-x-auto">
              <table className="w-full text-sm text-left text-gray-700">
                <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-4 font-bold">Prioridad</th>
                    <th className="px-6 py-4 font-bold">Funcionalidad</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {BACKLOG_MOSCOW.mustHave.map((item, i) => (
                    <tr key={`must-${i}`} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">{getMoscowBadge('must')}</td>
                      <td className="px-6 py-4">{item}</td>
                    </tr>
                  ))}
                  {BACKLOG_MOSCOW.shouldHave.map((item, i) => (
                    <tr key={`should-${i}`} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">{getMoscowBadge('should')}</td>
                      <td className="px-6 py-4">{item}</td>
                    </tr>
                  ))}
                  {BACKLOG_MOSCOW.couldHave.map((item, i) => (
                    <tr key={`could-${i}`} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">{getMoscowBadge('could')}</td>
                      <td className="px-6 py-4">{item}</td>
                    </tr>
                  ))}
                  {BACKLOG_MOSCOW.wontHave.map((item, i) => (
                    <tr key={`wont-${i}`} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">{getMoscowBadge('wont')}</td>
                      <td className="px-6 py-4 text-gray-500 italic">{item}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>

      {/* Escenarios Gherkin */}
      <div className="bg-gray-900 rounded-xl shadow-lg overflow-hidden border border-gray-800 hover:shadow-xl transition-shadow">
        <div className="bg-gray-950 p-4 border-b border-gray-800 flex items-center gap-2 text-gray-300">
          <Terminal className="w-5 h-5 text-green-400" />
          <h2 className="font-bold text-white tracking-wide">Criterios de Aceptación (Escenarios Gherkin)</h2>
        </div>
        <div className="p-6 overflow-x-auto">
          <pre className="text-green-400 font-mono text-sm leading-relaxed">
            <code>
{GHERKIN_SCENARIOS.split('\n').map((line, i) => {
  if (line.trim().startsWith('Feature:')) return <span key={i} className="text-purple-400 font-bold block mt-4 first:mt-0">{line}</span>;
  if (line.trim().startsWith('Scenario:')) return <span key={i} className="text-yellow-300 font-semibold block mt-2">{line}</span>;
  if (line.trim().startsWith('Given') || line.trim().startsWith('When') || line.trim().startsWith('Then') || line.trim().startsWith('And')) {
    const word = line.trim().split(' ')[0];
    const rest = line.replace(word, '');
    return <span key={i} className="block text-gray-300"><span className="text-blue-400 font-bold">{word}</span>{rest}</span>;
  }
  return <span key={i} className="block">{line}</span>;
})}
            </code>
          </pre>
        </div>
      </div>
      
    </div>
  );
};

export default Requirements;
