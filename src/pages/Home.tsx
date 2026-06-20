import React, { useState, useEffect } from 'react';
import { Users, Calendar, TrendingUp, Activity, Clock } from 'lucide-react';

const Home = () => {
  // Estados para almacenar la información real
  const [stats, setStats] = useState({
    clientesActivos: 0,
    totalClientes: 0,
    clasesActivas: 0,
  });
  const [clientesRecientes, setClientesRecientes] = useState<any[]>([]);
  const [proximasClases, setProximasClases] = useState<any[]>([]);

  useEffect(() => {
    // 1. Cargar todos los datos de nuestra base de datos local
    const clientes = JSON.parse(localStorage.getItem('gym_clientes') || '[]');
    const clases = JSON.parse(localStorage.getItem('gym_clases') || '[]');

    // 2. Calcular estadísticas reales
    const activos = clientes.filter((c: any) => c.estado === 'Activo').length;
    
    setStats({
      clientesActivos: activos,
      totalClientes: clientes.length,
      clasesActivas: clases.filter((c: any) => c.estado === 'Activa').length,
    });

    // 3. Obtener los últimos 5 clientes registrados (invirtiendo el array)
    setClientesRecientes(clientes.slice(-5).reverse());
    
    // 4. Obtener las primeras 4 clases disponibles
    setProximasClases(clases.filter((c: any) => c.estado === 'Activa').slice(0, 4));

  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">General del Panel</h1>
        <p className="text-gray-500 mt-1">Bienvenido al panel de control interactivo de Gym DELL</p>
      </div>

      {/* --- TARJETAS DE MÉTRICAS REALES --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Clientes Activos</p>
            <p className="text-3xl font-bold text-gray-800">{stats.clientesActivos}</p>
            <p className="text-xs text-green-500 mt-2 flex items-center gap-1">
              <TrendingUp size={12} /> De {stats.totalClientes} registrados
            </p>
          </div>
          <div className="bg-blue-50 p-4 rounded-full text-blue-600">
            <Users size={24} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Clases Programadas</p>
            <p className="text-3xl font-bold text-gray-800">{stats.clasesActivas}</p>
            <p className="text-xs text-blue-500 mt-2 flex items-center gap-1">
              <Activity size={12} /> Agenda activa
            </p>
          </div>
          <div className="bg-indigo-50 p-4 rounded-full text-indigo-600">
            <Calendar size={24} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Tasa de Actividad</p>
            <p className="text-3xl font-bold text-gray-800">
              {stats.totalClientes > 0 ? Math.round((stats.clientesActivos / stats.totalClientes) * 100) : 0}%
            </p>
            <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
              <Activity size={12} /> Clientes en estado activo
            </p>
          </div>
          <div className="bg-green-50 p-4 rounded-full text-green-600">
            <TrendingUp size={24} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* --- ACTIVIDAD RECIENTE (CLIENTES NUEVOS) --- */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800">Últimos Clientes Registrados</h2>
          </div>
          <div className="p-0">
            {clientesRecientes.length > 0 ? (
              <ul className="divide-y divide-gray-100">
                {clientesRecientes.map((cliente: any) => (
                  <li key={cliente.id} className="p-5 hover:bg-gray-50 flex items-center justify-between transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                        {cliente.nombre.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">{cliente.nombre}</p>
                        <p className="text-xs text-gray-500">Plan: {cliente.membresia}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${cliente.estado === 'Activo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {cliente.estado}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-8 text-center text-gray-500">
                Aún no hay clientes. ¡Agrega el primero desde la pestaña Clientes!
              </div>
            )}
          </div>
        </div>

        {/* --- PRÓXIMAS CLASES DISPONIBLES --- */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800">Clases Disponibles</h2>
          </div>
          <div className="p-5 space-y-4">
            {proximasClases.length > 0 ? (
              proximasClases.map((clase: any) => (
                <div key={clase.id} className="p-4 border border-gray-100 rounded-lg hover:border-blue-200 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-gray-800">{clase.nombre}</h3>
                      <p className="text-sm text-gray-500">Instructor: {clase.instructor}</p>
                    </div>
                    <span className="flex items-center gap-1 text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                      <Clock size={14} /> {clase.horario}
                    </span>
                  </div>
                  <div className="mt-3">
                    <p className="text-xs text-gray-500 mb-1">Capacidad: {clase.capacidad} personas</p>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-gray-500">
                No hay clases programadas. Créalas en la pestaña de Clases.
              </div>
            )}
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default Home;
