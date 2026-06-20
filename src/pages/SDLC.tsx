import React from 'react';
import { Search, PenTool, Code, CheckCircle, Rocket, Wrench } from 'lucide-react';

const SDLCPhase = ({ number, title, description, icon: Icon, tools, color }: { number: string, title: string, description: string, icon: React.ElementType, tools: string, color: string }) => (
  <div className="relative pl-8 md:pl-0">
    <div className="md:hidden absolute left-0 top-0 bottom-0 w-px bg-gray-200"></div>
    <div className="md:hidden absolute left-[-4px] top-6 w-2 h-2 rounded-full bg-blue-500 ring-4 ring-white"></div>
    
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow group relative overflow-hidden h-full">
      <div className={`absolute top-0 left-0 w-1 h-full ${color}`}></div>
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-xl bg-gray-50 text-gray-700 group-hover:${color.replace('bg-', 'text-').replace('500', '600')} group-hover:bg-opacity-10 transition-colors`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold text-gray-400">FASE {number}</span>
            <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          </div>
          <p className="text-gray-700 text-sm leading-relaxed mb-4">{description}</p>
          <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-500 font-medium flex items-center gap-2">
            <span className="text-gray-400">Artefactos:</span>
            <span className="text-gray-700">{tools}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const SDLC = () => {
  const phases = [
    {
      number: "01",
      title: "Análisis de Requisitos",
      description: "Recopilación de necesidades del gimnasio. Definición de historias de usuario, priorización MoSCoW y especificación de requisitos funcionales y no funcionales.",
      icon: Search,
      tools: "Historias Connextra, Backlog, Gherkin",
      color: "bg-blue-500"
    },
    {
      number: "02",
      title: "Diseño del Sistema",
      description: "Modelado de la arquitectura usando Clean Architecture y patrones SOLID. Diseño de interfaces (UI/UX) y estructura de la base de datos de miembros.",
      icon: PenTool,
      tools: "Figma, Diagramas UML, Mermaid",
      color: "bg-purple-500"
    },
    {
      number: "03",
      title: "Implementación",
      description: "Desarrollo del código fuente en React, TypeScript y TailwindCSS. Construcción de componentes reutilizables y lógica de negocio para reservas y pagos.",
      icon: Code,
      tools: "Vite, React, TypeScript",
      color: "bg-indigo-500"
    },
    {
      number: "04",
      title: "Pruebas (Testing)",
      description: "Verificación del software. Ejecución de escenarios Gherkin para asegurar que las reservas de clases y pagos funcionen según los criterios de aceptación.",
      icon: CheckCircle,
      tools: "Jest, Cypress, Cucumber",
      color: "bg-green-500"
    },
    {
      number: "05",
      title: "Despliegue",
      description: "Puesta en producción del sistema en servidores en la nube. Configuración de dominios y certificados SSL para acceso seguro de los clientes.",
      icon: Rocket,
      tools: "Vercel / AWS / CI-CD",
      color: "bg-orange-500"
    },
    {
      number: "06",
      title: "Mantenimiento",
      description: "Monitoreo del sistema, resolución de bugs reportados por recepcionistas o clientes, y actualización de nuevas funcionalidades al backlog.",
      icon: Wrench,
      tools: "Logs, GitHub Issues",
      color: "bg-red-500"
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Ciclo de Vida del Desarrollo (SDLC)</h1>
        <p className="text-gray-500 text-lg">
          Metodología aplicada para la construcción del Sistema de Gestión Gym DELL, asegurando calidad y trazabilidad desde la concepción hasta producción.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
        <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 -z-10 -translate-y-1/2"></div>
        
        {phases.map((phase) => (
          <SDLCPhase key={phase.number} {...phase} />
        ))}
      </div>
    </div>
  );
};

export default SDLC;
