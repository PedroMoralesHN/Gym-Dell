import React from 'react';
import { FileText, Users, ListTodo, Activity } from 'lucide-react';
import { REQUIREMENTS, USER_STORIES, BACKLOG_MOSCOW } from '../data/mockData';

const StatCard = ({ title, value, subtitle, icon: Icon, colorClass }: { title: string, value: number, subtitle: string, icon: React.ElementType, colorClass: string }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-lg hover:-translate-y-1 group">
    <div className="flex items-start justify-between">
      <div>
        <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
        <p className="text-3xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{value}</p>
      </div>
      <div className={`p-3 rounded-xl ${colorClass}`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
    <p className="text-sm text-gray-500 mt-4 flex items-center gap-1">
      <Activity className="w-4 h-4 text-green-500" />
      {subtitle}
    </p>
  </div>
);

const Dashboard = () => {
  const totalRequirements = REQUIREMENTS.functional.length + REQUIREMENTS.nonFunctional.length;
  const totalStories = USER_STORIES.length;
  const totalBacklogItems = 
    BACKLOG_MOSCOW.mustHave.length + 
    BACKLOG_MOSCOW.shouldHave.length + 
    BACKLOG_MOSCOW.couldHave.length + 
    BACKLOG_MOSCOW.wontHave.length;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Análisis del Sistema</h1>
          <p className="text-gray-500 mt-2">Métricas de Ingeniería de Software para Gym DELL</p>
        </div>
        <div className="hidden sm:block">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-medium text-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Sistema Activo
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard 
          title="Total Requisitos" 
          value={totalRequirements} 
          subtitle={`${REQUIREMENTS.functional.length} Funcionales, ${REQUIREMENTS.nonFunctional.length} No Funcionales`}
          icon={FileText} 
          colorClass="bg-blue-50 text-blue-600" 
        />
        <StatCard 
          title="Historias de Usuario" 
          value={totalStories} 
          subtitle="Formato Connextra documentado"
          icon={Users} 
          colorClass="bg-purple-50 text-purple-600" 
        />
        <StatCard 
          title="Items en Backlog" 
          value={totalBacklogItems} 
          subtitle="Priorizados con MoSCoW"
          icon={ListTodo} 
          colorClass="bg-amber-50 text-amber-600" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <div className="w-2 h-6 bg-blue-600 rounded-full"></div>
            Distribución del Backlog
          </h2>
          <div className="space-y-5">
            {[
              { label: 'Must Have', count: BACKLOG_MOSCOW.mustHave.length, color: 'bg-red-500', bg: 'bg-red-50' },
              { label: 'Should Have', count: BACKLOG_MOSCOW.shouldHave.length, color: 'bg-orange-500', bg: 'bg-orange-50' },
              { label: 'Could Have', count: BACKLOG_MOSCOW.couldHave.length, color: 'bg-blue-500', bg: 'bg-blue-50' },
              { label: 'Won\'t Have', count: BACKLOG_MOSCOW.wontHave.length, color: 'bg-gray-500', bg: 'bg-gray-50' }
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span className="text-gray-700">{item.label}</span>
                  <span className="text-gray-900 font-bold">{item.count} items</span>
                </div>
                <div className={`w-full ${item.bg} rounded-full h-2.5 overflow-hidden`}>
                  <div className={`${item.color} h-2.5 rounded-full transition-all duration-1000`} style={{ width: `${(item.count / totalBacklogItems) * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl shadow-lg text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Activity className="w-32 h-32" />
          </div>
          <div className="relative z-10">
            <h2 className="text-xl font-bold mb-4 text-blue-400">Estado del Desarrollo</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              El proyecto "Gym DELL" se encuentra actualmente en la fase de análisis y diseño arquitectónico. Se ha completado la recolección de requisitos y la priorización del backlog.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-sm font-medium">Sprint 1: Planificación Activa</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
