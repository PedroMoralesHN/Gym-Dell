import React, { useState, useEffect } from 'react';
import { Search, Plus, Edit, Trash2, X, CreditCard } from 'lucide-react';

interface Membresia {
  id: string;
  nombre: string;
  precio: number;
  duracion: string;
  estado: 'Activa' | 'Inactiva';
  descripcion: string;
}

const Membresias = () => {
  // Inicialización correcta de LocalStorage
  const [membresias, setMembresias] = useState<Membresia[]>(() => {
    const datosGuardados = localStorage.getItem('gym_membresias');
    return datosGuardados ? JSON.parse(datosGuardados) : [
      // Datos por defecto si está vacío la primera vez
      { id: 'MEM-001', nombre: 'Básica', precio: 30, duracion: 'Mensual', estado: 'Activa', descripcion: 'Acceso a pesas y cardio.' },
      { id: 'MEM-002', nombre: 'Premium', precio: 250, duracion: 'Anual', estado: 'Activa', descripcion: 'Acceso total + Clases grupales.' }
    ];
  });
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editando, setEditando] = useState<Membresia | null>(null);
  const [formData, setFormData] = useState({ nombre: '', precio: 0, duracion: 'Mensual', estado: 'Activa' as 'Activa'|'Inactiva', descripcion: '' });

  useEffect(() => {
    localStorage.setItem('gym_membresias', JSON.stringify(membresias));
  }, [membresias]);

  const eliminarMembresia = (id: string) => {
    if(window.confirm('¿Estás seguro de eliminar este plan de membresía?')) {
      setMembresias(membresias.filter(m => m.id !== id));
    }
  };

  const abrirModal = (membresia?: Membresia) => {
    if (membresia) {
      setEditando(membresia);
      setFormData({ nombre: membresia.nombre, precio: membresia.precio, duracion: membresia.duracion, estado: membresia.estado, descripcion: membresia.descripcion });
    } else {
      setEditando(null);
      setFormData({ nombre: '', precio: 0, duracion: 'Mensual', estado: 'Activa', descripcion: '' });
    }
    setIsModalOpen(true);
  };

  const guardarMembresia = (e: React.FormEvent) => {
    e.preventDefault();
    if (editando) {
      setMembresias(membresias.map(m => m.id === editando.id ? { ...m, ...formData } : m));
    } else {
      const nueva: Membresia = {
        id: `MEM-${Date.now().toString().slice(-4)}`,
        ...formData
      };
      setMembresias([...membresias, nueva]);
    }
    setIsModalOpen(false);
  };

  const filtradas = membresias.filter(m => m.nombre.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <CreditCard className="text-blue-600" size={32} />
            Planes y Membresías
          </h1>
          <p className="text-gray-500 mt-1">Gestiona los precios y paquetes de tu gimnasio</p>
        </div>
        <button onClick={() => abrirModal()} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors shadow-sm">
          <Plus size={20} />
          <span>Nuevo Plan</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden mb-6">
        <div className="p-4 border-b border-gray-100 bg-gray-50/50">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Buscar plan..." 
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
                <th className="p-4 font-medium">Plan</th>
                <th className="p-4 font-medium">Precio</th>
                <th className="p-4 font-medium">Duración</th>
                <th className="p-4 font-medium">Estado</th>
                <th className="p-4 font-medium text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtradas.map((mem) => (
                <tr key={mem.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <p className="font-bold text-gray-800">{mem.nombre}</p>
                    <p className="text-xs text-gray-500 truncate max-w-[200px]">{mem.descripcion}</p>
                  </td>
                  <td className="p-4 font-semibold text-blue-600">${mem.precio}</td>
                  <td className="p-4 text-gray-700">{mem.duracion}</td>
                  <td className="p-4">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${mem.estado === 'Activa' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {mem.estado}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-3">
                      <button onClick={() => abrirModal(mem)} className="text-blue-500 hover:text-blue-700"><Edit size={18} /></button>
                      <button onClick={() => eliminarMembresia(mem.id)} className="text-red-500 hover:text-red-700"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-800">{editando ? 'Editar Plan' : 'Nuevo Plan'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <form onSubmit={guardarMembresia} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del Plan</label>
                <input required type="text" className="w-full p-2 border border-gray-200 rounded-lg" value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})} placeholder="Ej. VIP Premium" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Precio ($)</label>
                  <input required type="number" min="0" step="0.01" className="w-full p-2 border border-gray-200 rounded-lg" value={formData.precio} onChange={e => setFormData({...formData, precio: parseFloat(e.target.value)})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Duración</label>
                  <select className="w-full p-2 border border-gray-200 rounded-lg bg-white" value={formData.duracion} onChange={e => setFormData({...formData, duracion: e.target.value})}>
                    <option>Semanal</option>
                    <option>Mensual</option>
                    <option>Trimestral</option>
                    <option>Semestral</option>
                    <option>Anual</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                <select className="w-full p-2 border border-gray-200 rounded-lg bg-white" value={formData.estado} onChange={e => setFormData({...formData, estado: e.target.value as 'Activa'|'Inactiva'})}>
                  <option>Activa</option>
                  <option>Inactiva</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descripción / Beneficios</label>
                <textarea className="w-full p-2 border border-gray-200 rounded-lg" rows={3} value={formData.descripcion} onChange={e => setFormData({...formData, descripcion: e.target.value})} placeholder="¿Qué incluye esta membresía?"></textarea>
              </div>
              <div className="pt-4 flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancelar</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">Guardar Plan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Membresias;
