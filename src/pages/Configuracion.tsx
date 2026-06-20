import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Settings, Save, AlertTriangle, Building, Phone, Mail, 
  FileText, Database, Share2, BookOpen, List, Layout as LayoutIcon, Code, GitBranch
} from 'lucide-react';

const Configuracion = () => {
  const navigate = useNavigate();
  const [gymData, setGymData] = useState(() => {
    const saved = localStorage.getItem('gym_settings');
    return saved ? JSON.parse(saved) : { nombre: 'Gym DELL', telefono: '', email: '' };
  });

  const [guardado, setGuardado] = useState(false);

  useEffect(() => {
    localStorage.setItem('gym_settings', JSON.stringify(gymData));
  }, [gymData]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setGuardado(true);
    setTimeout(() => setGuardado(false), 3000);
  };

  const handleResetData = () => {
    const confirmar = window.confirm('⚠️ ADVERTENCIA: Esto borrará TODOS los datos. ¿Estás seguro?');
    if (confirmar) {
      localStorage.clear();
      window.location.href = '/login';
    }
  };

  // Definición de los botones de documentación
  const docs = [
    { name: 'SDLC', path: '/docs/sdlc', icon: <GitBranch size={20} />, color: 'text-purple-600' },
    { name: 'Requisitos', path: '/docs/requisitos', icon: <List size={20} />, color: 'text-blue-600' },
    { name: 'Historias', path: '/docs/historias', icon: <FileText size={20} />, color: 'text-green-600' },
    { name: 'Gherkin', path: '/docs/gherkin', icon: <Code size={20} />, color: 'text-yellow-600' },
    { name: 'Backlog', path: '/docs/backlog', icon: <Database size={20} />, color: 'text-orange-600' },
    { name: 'Arquitectura', path: '/docs/arquitectura', icon: <LayoutIcon size={20} />, color: 'text-red-600' },
    { name: 'SOLID', path: '/docs/solid', icon: <BookOpen size={20} />, color: 'text-indigo-600' },
    { name: 'ER / UML', path: '/docs/er', icon: <Share2 size={20} />, color: 'text-pink-600' },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto mb-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
          <Settings className="text-gray-600" size={32} />
          Configuración del Sistema
        </h1>
      </div>

      <div className="space-y-8">
        {/* 1. Perfil del Gimnasio */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Building size={20} className="text-blue-600"/> Datos Generales
          </h2>
          <form onSubmit={handleSave} className="space-y-4">
            <input 
              className="w-full p-2 border rounded-lg" 
              value={gymData.nombre} 
              onChange={e => setGymData({...gymData, nombre: e.target.value})} 
              placeholder="Nombre del Gimnasio"
            />
            <div className="grid grid-cols-2 gap-4">
              <input className="p-2 border rounded-lg" value={gymData.telefono} onChange={e => setGymData({...gymData, telefono: e.target.value})} placeholder="Teléfono" />
              <input className="p-2 border rounded-lg" value={gymData.email} onChange={e => setGymData({...gymData, email: e.target.value})} placeholder="Email" />
            </div>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2">
              <Save size={18}/> Guardar
            </button>
          </form>
        </section>

        {/* 2. NUEVA SECCIÓN: Documentación Técnica (Antes de borrar) */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <BookOpen size={20} className="text-indigo-600"/> Documentación del Proyecto
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {docs.map((doc) => (
              <button
                key={doc.name}
                onClick={() => navigate(doc.path)}
                className="flex flex-col items-center justify-center p-4 border border-gray-100 rounded-xl hover:bg-indigo-50 hover:border-indigo-200 transition-all group"
              >
                <div className={`${doc.color} mb-2 group-hover:scale-110 transition-transform`}>
                  {doc.icon}
                </div>
                <span className="text-sm font-medium text-gray-700">{doc.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* 3. Zona de Peligro */}
        <section className="bg-red-50 rounded-xl border border-red-100 p-6">
          <h2 className="text-lg font-bold text-red-800 mb-2 flex items-center gap-2">
            <AlertTriangle size={20} /> Zona de Peligro
          </h2>
          <p className="text-red-700 text-sm mb-4">Borrar los datos restablecerá el sistema al estado inicial.</p>
          <button onClick={handleResetData} className="bg-white text-red-600 border border-red-200 px-4 py-2 rounded-lg hover:bg-red-600 hover:text-white transition-colors">
            Restablecer Sistema
          </button>
        </section>
      </div>
    </div>
  );
};

export default Configuracion;
