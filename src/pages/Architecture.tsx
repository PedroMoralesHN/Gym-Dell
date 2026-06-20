import React from 'react';
import { Layers, Box, Cpu, Database, Network } from 'lucide-react';

const PatternCard = ({ title, description, application, icon: Icon, color }: { title: string, description: string, application: string, icon: React.ElementType, color: string }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 group hover:shadow-lg transition-shadow">
    <div className="flex items-center gap-3 mb-4">
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="text-xl font-bold text-gray-900">{title}</h3>
    </div>
    <div className="space-y-3 text-sm">
      <p className="text-gray-700 leading-relaxed"><span className="font-bold text-gray-900">Concepto:</span> {description}</p>
      <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
        <p className="text-blue-800 font-medium leading-relaxed"><span className="font-bold text-blue-900">Aplicación Gym DELL:</span> {application}</p>
      </div>
    </div>
  </div>
);

const Architecture = () => {
  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-10">
      
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Arquitectura y Patrones de Diseño</h1>
        <p className="text-gray-500 text-lg">
          Fundamentos técnicos del sistema Gym DELL basados en Clean Architecture y principios SOLID para garantizar mantenibilidad y escalabilidad.
        </p>
      </div>

      {/* Clean Architecture Section */}
      <div className="bg-gray-900 rounded-xl p-8 md:p-12 text-white shadow-xl overflow-hidden relative hover:shadow-2xl transition-shadow">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500 opacity-10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Layers className="text-blue-400" />
              Clean Architecture
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              El sistema está estructurado en capas concéntricas con una regla de dependencia estricta: el código fuente solo puede apuntar hacia adentro. Las entidades del dominio y los casos de uso están en el centro, aislados de frameworks, UI y bases de datos.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xs shrink-0">1</div>
                <p className="text-sm text-gray-400"><strong className="text-white">Dominio (Entidades):</strong> Modelos de Cliente, Membresía, Clase.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-xs shrink-0">2</div>
                <p className="text-sm text-gray-400"><strong className="text-white">Casos de Uso:</strong> ReservarClase, ProcesarPagoMembresia.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 font-bold text-xs shrink-0">3</div>
                <p className="text-sm text-gray-400"><strong className="text-white">Adaptadores:</strong> Controladores REST, Repositorios en memoria o DB.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 font-bold text-xs shrink-0">4</div>
                <p className="text-sm text-gray-400"><strong className="text-white">Frameworks y UI:</strong> React, TailwindCSS, Express/NestJS.</p>
              </li>
            </ul>
          </div>
          
          <div className="relative flex justify-center items-center h-64 md:h-80">
            {/* Representación visual simple de Clean Architecture */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full max-w-sm aspect-square rounded-full border-2 border-orange-500/30 flex items-center justify-center relative animate-[spin_60s_linear_infinite]">
                <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-gray-900 px-2 text-xs text-orange-400 font-bold">Frameworks & UI</div>
                
                <div className="w-[75%] aspect-square rounded-full border-2 border-green-500/40 flex items-center justify-center relative animation-reverse">
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-gray-900 px-2 text-xs text-green-400 font-bold">Adaptadores</div>
                  
                  <div className="w-[60%] aspect-square rounded-full border-2 border-purple-500/50 flex items-center justify-center relative">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 bg-gray-900 px-2 text-[10px] text-purple-400 font-bold">Casos de Uso</div>
                    
                    <div className="w-[50%] aspect-square rounded-full bg-blue-600/20 border border-blue-500 flex items-center justify-center relative shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                      <div className="text-center">
                        <span className="block text-blue-300 font-bold text-xs">Dominio</span>
                        <span className="block text-blue-200 text-[10px]">(Entidades)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Patrones de Diseño */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Box className="text-purple-600" />
          Patrones de Diseño Implementados
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <PatternCard 
            title="Strategy"
            description="Permite definir una familia de algoritmos, encapsular cada uno de ellos y hacerlos intercambiables."
            application="Cálculo de precios de membresías. Tenemos diferentes estrategias de cálculo: Mensual, Anual, Estudiante, Corporativo, que se inyectan según el tipo de cliente."
            icon={Cpu}
            color="bg-blue-100 text-blue-700"
          />
          <PatternCard 
            title="Observer"
            description="Define una dependencia uno a muchos entre objetos para que cuando uno cambie de estado, notifique a sus dependientes."
            application="Sistema de notificaciones de clases. Cuando una clase de Crossfit se llena, el 'ClaseSubject' notifica a la UI y al sistema de correos para actualizar el estado a 'Agotado'."
            icon={Network}
            color="bg-green-100 text-green-700"
          />
          <PatternCard 
            title="Repository"
            description="Media entre las capas de dominio y acceso a datos usando una interfaz similar a una colección."
            application="Abstracción de la base de datos (mockData). Tenemos un 'ClienteRepository' que permite cambiar fácilmente de datos locales en memoria a una base de datos real SQL/NoSQL sin tocar la lógica de negocio."
            icon={Database}
            color="bg-purple-100 text-purple-700"
          />
        </div>
      </div>

    </div>
  );
};

export default Architecture;
