import React from 'react';
import { useApp } from '../contexts/AppContext';
import { UserRole } from '../types';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Settings, 
  LogOut, 
  BrainCircuit,
  Menu
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const { user, logout, strings } = useApp();

  const menuItems = [
    { id: 'pos', label: strings['nav_pos'], icon: ShoppingCart, roles: [UserRole.ADMIN, UserRole.CASHIER] },
    { id: 'dashboard', label: strings['nav_dashboard'], icon: LayoutDashboard, roles: [UserRole.ADMIN] },
    { id: 'products', label: strings['nav_products'], icon: Package, roles: [UserRole.ADMIN, UserRole.OPERATOR] },
    { id: 'ai', label: strings['nav_ai'], icon: BrainCircuit, roles: [UserRole.ADMIN] },
    { id: 'settings', label: strings['nav_settings'], icon: Settings, roles: [UserRole.ADMIN] },
  ];

  const filteredMenu = menuItems.filter(item => user && item.roles.includes(user.role));

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-xl z-20">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            SAVDO PRO
          </h1>
          <p className="text-xs text-slate-400 mt-1">{user?.fullName}</p>
          <span className="inline-block px-2 py-0.5 rounded text-[10px] bg-slate-700 text-emerald-300 mt-2 font-mono">
            {user?.role}
          </span>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          {filteredMenu.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-2 px-4 py-2 text-red-400 hover:bg-red-900/20 hover:text-red-300 rounded-lg transition-colors"
          >
            <LogOut size={18} />
            <span>{strings['nav_logout']}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden flex flex-col">
        {/* Mobile Header (hidden on desktop usually, but good for responsiveness) */}
        <header className="bg-white shadow-sm p-4 md:hidden flex items-center justify-between">
           <h2 className="font-bold text-slate-800">Savdo Pro</h2>
           <Menu className="text-slate-600" />
        </header>
        
        <div className="flex-1 overflow-auto p-6 relative">
          {children}
        </div>
      </main>
    </div>
  );
};