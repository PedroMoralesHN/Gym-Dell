import React, { useState, useEffect } from 'react';
import { Search, UserPlus, Edit, Trash2, X } from 'lucide-react';
import type { Cliente } from '../data/mockData';

const Clientes = () => {
  // ESTA ES LA FORMA CORRECTA:
  const [clientes, setClientes] = useState<Cliente[]>(() => {
    const datosGuardados = localStorage.getItem('gym_clientes');
    return datosGuardados ? JSON.parse(datosGuardados) : [];
  });
  const [searchTerm, setSearchTerm] = useState('');
  
  // Estados para el Modal de Crear/Editar
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [clienteEditando, setClienteEditando] = useState<Cliente | null>(null);
  const [formData, setFormData] = useState({ nombre: '', email: '', telefono: '', membresia: 'Ninguna', estado: 'Activo' as 'Activo' | 'Inactivo' });



  // Guardar datos cada vez que cambien
  useEffect(() => {
    localStorage.setItem('gym_clientes', JSON.stringify(clientes));
  }, [clientes]);

  // --- FUNCIONES CRUD ---
  const eliminarCliente = (id: string) => {
    if(window.confirm('¿Estás seguro de eliminar este cliente?')) {
      setClientes(clientes.filter(c => c.id !== id));
    }
  };

  const abrirModalNuevo = () => {
    setClienteEditando(null);
    setFormData({ nombre: '', email: '', telefono: '', membresia: 'Ninguna', estado: 'Activo' });
    setIsModalOpen(true);
  };

  const abrirModalEditar = (cliente: Cliente) => {
    setClienteEditando(cliente);
    setFormData({ nombre: cliente.nombre, email: cliente.email, telefono: cliente.telefono, membresia: cliente.membresia, estado: cliente.estado });
    setIsModalOpen(true);
  };

  const guardarCliente = (e: React.FormEvent) => {
    e.preventDefault();
    if (clienteEditando) {
      // Actualizar
      setClientes(clientes.map(c => c.id === clienteEditando.id ? { ...c, ...formData } : c));
    } else {
      // Crear nuevo
      const nuevoCliente: Cliente = {
        id: `CLI-${Date.now().toString().slice(-4)}`,
        ...formData,
        fechaRegistro: new Date().toISOString().split('T')[0]
      };
      setClientes([...clientes, nuevoCliente]);
    }
    setIsModalOpen(false);
  };

  const filteredClientes = clientes.filter(cliente => 
    cliente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Gestión de Clientes</h1>
          <p className="text-gray-500 mt-1">Base de datos interactiva (LocalStorage)</p>
        </div>
        <button onClick={abrirModalNuevo} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors shadow-sm">
          <UserPlus size={20} />
          <span>Nuevo Cliente</span>
        </button>
      </div>

      {/* Tabla y Buscador */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50/50">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Buscar por nombre o correo..." 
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
                <th className="p-4 font-medium">ID</th>
                <th className="p-4 font-medium">Cliente</th>
                <th className="p-4 font-medium">Contacto</th>
                <th className="p-4 font-medium">Membresía</th>
                <th className="p-4 font-medium">Estado</th>
                <th className="p-4 font-medium text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredClientes.map((cliente) => (
                <tr key={cliente.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-sm text-gray-500 font-medium">{cliente.id}</td>
                  <td className="p-4">
                    <p className="font-semibold text-gray-800">{cliente.nombre}</p>
                    <p className="text-xs text-gray-500">Reg: {cliente.fechaRegistro}</p>
                  </td>
                  <td className="p-4">
                    <p className="text-sm text-gray-800">{cliente.email}</p>
                    <p className="text-xs text-gray-500">{cliente.telefono}</p>
                  </td>
                  <td className="p-4">
                    <span className="text-sm font-medium text-gray-700 bg-gray-100 px-3 py-1 rounded-full">{cliente.membresia}</span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${cliente.estado === 'Activo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {cliente.estado}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-3">
                      <button onClick={() => abrirModalEditar(cliente)} className="text-blue-500 hover:text-blue-700 transition-colors" title="Editar"><Edit size={18} /></button>
                      <button onClick={() => eliminarCliente(cliente.id)} className="text-red-500 hover:text-red-700 transition-colors" title="Eliminar"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredClientes.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">
                    {clientes.length === 0 ? 'No hay clientes registrados. ¡Agrega el primero!' : 'No se encontraron clientes.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de Formulario */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-800">{clienteEditando ? 'Editar Cliente' : 'Nuevo Cliente'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <form onSubmit={guardarCliente} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                <input required type="text" className="w-full p-2 border border-gray-200 rounded-lg" value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input required type="email" className="w-full p-2 border border-gray-200 rounded-lg" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                <input required type="text" className="w-full p-2 border border-gray-200 rounded-lg" value={formData.telefono} onChange={e => setFormData({...formData, telefono: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Membresía</label>
                  <select className="w-full p-2 border border-gray-200 rounded-lg bg-white" value={formData.membresia} onChange={e => setFormData({...formData, membresia: e.target.value})}>
                    <option>Ninguna</option>
                    <option>Básica Mensual</option>
                    <option>Premium Anual</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                  <select className="w-full p-2 border border-gray-200 rounded-lg bg-white" value={formData.estado} onChange={e => setFormData({...formData, estado: e.target.value as 'Activo'|'Inactivo'})}>
                    <option>Activo</option>
                    <option>Inactivo</option>
                  </select>
                </div>
              </div>
              <div className="pt-4 flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancelar</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Clientes;
