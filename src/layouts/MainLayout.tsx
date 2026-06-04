import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Users, LayoutDashboard, CheckSquare, Gift, Heart } from 'lucide-react';

export const MainLayout: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'דאשבורד', icon: <LayoutDashboard className="w-5 h-5" /> },
    { path: '/guests', label: 'רשימת מוזמנים', icon: <Users className="w-5 h-5" /> },
    { path: '/rsvp', label: 'אישורי הגעה', icon: <CheckSquare className="w-5 h-5" /> },
    { path: '/gifts', label: 'ניהול מתנות', icon: <Gift className="w-5 h-5" /> },
  ];

  return (
    <div className="flex h-screen bg-rose-50 text-slate-800 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-l border-rose-100 shadow-sm flex flex-col">
        <div className="p-6 border-b border-rose-100 flex items-center justify-center gap-2 text-rose-600">
          <Heart className="w-6 h-6 fill-rose-500" />
          <h1 className="text-2xl font-bold text-center">לב וכפיר</h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  isActive 
                    ? 'bg-rose-100 text-rose-700 font-semibold' 
                    : 'text-slate-600 hover:bg-rose-50 hover:text-rose-600'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
