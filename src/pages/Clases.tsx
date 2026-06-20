import React, { useState, useEffect } from 'react';
import { Search, Plus, Edit, Trash2, X, Calendar as CalendarIcon, Clock, Users } from 'lucide-react';

interface Clase {
  id: string;
  nombre: string;
  instructor: string;
  horario: string;
  capacidad: number;
  estado: 'Activa' | 'Cancelada';
}

const Clases = () => {
  const [clases, setClases] = useState<Clase[]>(() => {
    const datosGuardados = localStorage.getItem('gym_clases');
    return datosGuardados ? JSON.parse(datosGuardados) : [
      { id: 'CLS-001', nombre: 'Spinning Avanzado', instructor: 'Carlos Gómez', horario: 'Lun-Mié 18:00', capacidad: 20, estado: 'Activa' },
      { id: 'CLS-002', nombre: 'Yoga Inicial', instructor: 'Ana Martínez', horario: 'Mar-Jue 08:00', capacidad: 15, estado: 'Activa' }
    ];
  });
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editando, setEditando] = useState<Clase | null>(null);
  const [formData, setFormData] = useState({ nombre: '', instructor: '', horario: '', capacidad: 10, estado: 'Activa' as 'Activa'|'Cancelada' });

  useEffect(() => {
    localStorage.setItem('gym_clases', JSON.stringify(clases));
  }, [clases]);

  const eliminarClase = (id: string) => {
    if(window.confirm('¿Estás seguro de eliminar esta clase del calendario?')) {
      setClases(clases.filter(c => c.id !== id));
    }
  };

  const abrirModal = (clase?: Clase) => {
    if (clase) {
      setEditando(clase);
      setFormData({ nombre: clase.nombre, instructor: clase.instructor, horario: clase.horario, capacidad: clase.capacidad, estado: clase.estado });
    } else {
      setEditando(null);
      setFormData({ nombre: '', instructor: '', horario: '', capacidad: 10, estado: 'Activa' });
    }
    setIsModalOpen(true);
  };

  const guardarClase = (e: React.FormEvent) => {
    e.preventDefault();
    if (editando) {
      setClases(clases.map(c => c.id === editando.id ? { ...c, ...formData } : c));
    } else {
      const nueva: Clase = {
        id: `CLS-${Date.now().toString().slice(-4)}`,
        ...formData
      };
      setClases([...clases, nueva]);
    }
    setIsModalOpen(false);
  };

  const filtradas = clases.filter(c => 
    c.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.instructor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <CalendarIcon className="text-blue-600" size={32} />
            Agenda de Clases
          </h1>
          <p className="text-gray-500 mt-1">Administra los horarios e instructores</p>
        </div>
        <button onClick={() => abrirModal()} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors shadow-sm">
          <Plus size={20} />
          <span>Nueva Clase</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden mb-6">
        <div className="p-4 border-b border-gray-100 bg-gray-50/50">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Buscar por clase o instructor..." 
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
                <th className="p-4 font-medium">Clase e Instructor</th>
                <th className="p-4 font-medium">Horario</th>
                <th className="p-4 font-medium">Capacidad</th>
                <th className="p-4 font-medium">Estado</th>
                <th className="p-4 font-medium text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtradas.map((clase) => (
                <tr key={clase.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <p className="font-bold text-gray-800">{clase.nombre}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                      <Users size={14} /> {clase.instructor}
                    </p>
                  </td>
                  <td className="p-4">
                    <p className="text-gray-800 font-medium flex items-center gap-1">
                      <Clock size={16} className="text-gray-400" /> {clase.horario}
                    </p>
                  </td>
                  <td className="p-4 text-gray-700 font-medium">
                    {clase.capacidad} pers.
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${clase.estado === 'Activa' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {clase.estado}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-3">
                      <button onClick={() => abrirModal(clase)} className="text-blue-500 hover:text-blue-700"><Edit size={18} /></button>
                      <button onClick={() => eliminarClase(clase.id)} className="text-red-500 hover:text-red-700"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtradas.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-500">
                    No se encontraron clases.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-800">{editando ? 'Editar Clase' : 'Nueva Clase'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <form onSubmit={guardarClase} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de la Clase</label>
                <input required type="text" className="w-full p-2 border border-gray-200 rounded-lg" value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})} placeholder="Ej. Pilates" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Instructor</label>
                <input required type="text" className="w-full p-2 border border-gray-200 rounded-lg" value={formData.instructor} onChange={e => setFormData({...formData, instructor: e.target.value})} placeholder="Nombre del profesor" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Horario</label>
                  <input required type="text" className="w-full p-2 border border-gray-200 rounded-lg" value={formData.horario} onChange={e => setFormData({...formData, horario: e.target.value})} placeholder="Ej. Mar-Jue 19:00" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Capacidad Máx.</label>
                  <input required type="number" min="1" className="w-full p-2 border border-gray-200 rounded-lg" value={formData.capacidad} onChange={e => setFormData({...formData, capacidad: parseInt(e.target.value)})} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                <select className="w-full p-2 border border-gray-200 rounded-lg bg-white" value={formData.estado} onChange={e => setFormData({...formData, estado: e.target.value as 'Activa'|'Cancelada'})}>
                  <option>Activa</option>
                  <option>Cancelada</option>
                </select>
              </div>
              <div className="pt-4 flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancelar</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">Guardar Clase</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Clases;
