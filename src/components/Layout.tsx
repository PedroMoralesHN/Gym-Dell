import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const Layout = () => {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans text-gray-900">
      {/* Menú Lateral Oculto/Visible */}
      <Sidebar />

      {/* Contenedor Principal donde cambian las vistas */}
      <main className="flex-1 overflow-y-auto w-full">
        {/* Aquí es donde React inyecta la vista de Clientes, Home, etc., al hacer clic */}
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
