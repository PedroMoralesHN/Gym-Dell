import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, CreditCard, Settings, Dumbbell } from 'lucide-react';

interface SidebarProps {
  onNavigate?: () => void;
}

const Sidebar = ({ onNavigate }: SidebarProps) => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Inicio', path: '/' },
    { icon: Users, label: 'Clientes', path: '/clientes' },
    { icon: Calendar, label: 'Clases', path: '/clases' },
    { icon: CreditCard, label: 'Membresías', path: '/membresias' },
    { icon: Settings, label: 'Configuración', path: '/configuracion' },
  ];

  return (
    <aside className="bg-gray-900 text-white w-64 min-h-screen flex flex-col transition-all duration-300 shadow-xl overflow-y-auto">
      <div className="p-6 flex items-center gap-3 border-b border-gray-800 sticky top-0 bg-gray-900 z-10">
        <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-900/50">
          <Dumbbell className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-wider leading-none">Gym DELL</h1>
          <span className="text-[10px] font-medium text-blue-400 tracking-widest uppercase">Admin Panel</span>
        </div>
      </div>
      
      <nav className="flex-1 py-6 px-4 space-y-8">
        <div>
          <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 px-4">Menú Principal</h2>
          <div className="space-y-1">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20 translate-x-1' 
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white hover:translate-x-1'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium text-sm">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      <div className="p-6 border-t border-gray-800 mt-auto sticky bottom-0 bg-gray-900 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-sm font-bold border-2 border-gray-700 shadow-inner">
            AD
          </div>
          <div>
            <p className="text-sm font-medium text-gray-200">Administrador</p>
            <p className="text-xs text-green-400">En línea</p>
          </div>
        </div>
        
        {/* Botón de Cerrar Sesión */}
        <button 
          onClick={() => {
            localStorage.removeItem('gym_auth_token');
            window.location.href = '/login';
          }}
          className="text-gray-500 hover:text-red-400 transition-colors p-2 rounded-lg hover:bg-gray-800"
          title="Cerrar Sesión"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
