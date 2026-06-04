import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Users, LayoutDashboard, CheckSquare, Gift, Heart } from 'lucide-react';

export const MainLayout: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'דאשבורד', icon: <LayoutDashboard className="w-5 h-5 md:w-6 md:h-6" /> },
    { path: '/guests', label: 'מוזמנים', icon: <Users className="w-5 h-5 md:w-6 md:h-6" /> },
    { path: '/rsvp', label: 'אישורים', icon: <CheckSquare className="w-5 h-5 md:w-6 md:h-6" /> },
    { path: '/gifts', label: 'מתנות', icon: <Gift className="w-5 h-5 md:w-6 md:h-6" /> },
  ];

  return (
    <div className="flex flex-col md:flex-row h-screen bg-background text-foreground font-sans">
      {/* Sidebar for desktop */}
      <aside className="hidden md:flex w-72 bg-card border-l border-border shadow-sm flex-col z-10">
        <div className="p-8 border-b border-border flex items-center justify-center gap-3 text-primary">
          <Heart className="w-8 h-8 fill-primary" />
          <h1 className="text-3xl font-bold text-center tracking-tight">לב וכפיר</h1>
        </div>
        <nav className="flex-1 p-6 space-y-3">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary text-primary-foreground font-semibold shadow-md shadow-primary/20 scale-[1.02]' 
                    : 'text-muted-foreground hover:bg-secondary hover:text-secondary-foreground hover:scale-[1.02]'
                }`}
              >
                {item.icon}
                <span className="text-lg">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Header for mobile */}
      <header className="md:hidden flex items-center justify-center p-4 bg-card border-b border-border shadow-sm shrink-0">
        <div className="flex items-center gap-2 text-primary">
          <Heart className="w-6 h-6 fill-primary" />
          <h1 className="text-xl font-bold text-center tracking-tight">לב וכפיר</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-4 md:p-10 pb-24 md:pb-10 bg-background/50">
        <div className="max-w-6xl mx-auto h-full animate-in fade-in duration-300">
          <Outlet />
        </div>
      </main>

      {/* Bottom Navigation for mobile */}
      <nav className="md:hidden fixed bottom-0 w-full bg-card border-t border-border shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-50 pb-safe">
        <div className="flex justify-around items-center p-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-1 p-2 min-w-[4rem] rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'text-primary font-semibold' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <div className={`p-1.5 rounded-full transition-all duration-200 ${isActive ? 'bg-primary/10' : ''}`}>
                  {item.icon}
                </div>
                <span className="text-[10px] sm:text-xs">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
