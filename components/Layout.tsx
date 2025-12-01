import React, { useState } from 'react';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Trophy, 
  User, 
  BookOpen, 
  BarChart2, 
  Settings, 
  LogOut, 
  Menu,
  X
} from 'lucide-react';

const Layout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleLogout = () => {
    navigate('/login');
  };

  const navItems = [
    { path: '/app/dashboard', label: 'Panel', icon: LayoutDashboard },
    { path: '/app/courses', label: 'Cursos', icon: BookOpen },
    { path: '/app/leaderboard', label: 'Clasificación', icon: Trophy },
    { path: '/app/statistics', label: 'Estadísticas', icon: BarChart2 },
    { path: '/app/profile', label: 'Perfil', icon: User },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex min-h-screen bg-background-light dark:bg-background-dark font-display">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white dark:bg-[#102210] border-r border-gray-200 dark:border-gray-800 transform transition-transform duration-200 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full p-6">
          {/* Logo / User */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden shrink-0">
               <img src="https://picsum.photos/seed/bruno/200/200" alt="Bruno Ramos" className="w-full h-full object-cover" />
            </div>
            <div className="overflow-hidden">
              <h1 className="font-bold text-text-light dark:text-white truncate">Bruno Ramos</h1>
              <p className="text-xs text-primary font-medium truncate">Nivel 15 - Eco Guerrero</p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors
                  ${isActive 
                    ? 'bg-primary/20 text-text-light dark:text-white font-medium' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }
                `}
              >
                <item.icon size={22} className={isActive(item.path) ? 'text-text-light dark:text-white' : ''} />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Bottom Actions */}
          <div className="pt-4 border-t border-gray-200 dark:border-gray-800 space-y-2">
            <button className="flex items-center gap-3 px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg w-full transition-colors">
              <Settings size={22} />
              <span>Ajustes</span>
            </button>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg w-full transition-colors"
            >
              <LogOut size={22} />
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between p-4 bg-white dark:bg-[#102210] border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center gap-2">
                <div className="size-8 text-primary">
                    <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2L2 22h20L12 2zm0 3.5L18.5 20H5.5L12 5.5z"/>
                    </svg>
                </div>
                <span className="font-bold text-lg">EcoCargaUcv</span>
            </div>
            <button onClick={toggleSidebar} className="p-2 text-gray-600 dark:text-gray-300">
                {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </header>

        <main className="flex-1 overflow-auto p-4 md:p-8">
            <div className="mx-auto max-w-7xl">
                <Outlet />
            </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;