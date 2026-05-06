import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, UserSquare, Calendar, Pill, CreditCard } from 'lucide-react';
import { cn } from '../../utils/cn';

const navItems = [
  { icon: LayoutDashboard, label: 'Asosiy', href: '/dashboard' },
  { icon: Users, label: 'Shifokorlar', href: '/dashboard/doctors' },
  { icon: UserSquare, label: 'Bemorlar', href: '/dashboard/patients' },
  { icon: Calendar, label: 'Qabullar', href: '/dashboard/appointments' },
  { icon: Pill, label: 'Retseptlar', href: '/dashboard/prescriptions' },
  { icon: CreditCard, label: 'To\'lovlar', href: '/dashboard/payments' },
];

export function Sidebar() {
  return (
    <aside className="w-64 flex-col hidden md:flex border-r bg-card/80 backdrop-blur-md text-card-foreground shadow-[1px_0_15px_-5px_rgba(0,0,0,0.05)]">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-primary/30 shadow-lg flex items-center justify-center text-primary-foreground font-bold text-xl">
          K
        </div>
        <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">Klinika</span>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 group relative overflow-hidden',
                isActive
                  ? 'bg-white text-primary shadow-[0_4px_15px_-3px_rgba(var(--primary),0.2)] border border-primary/10'
                  : 'text-muted-foreground hover:bg-white/50 hover:text-foreground'
              )
            }
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 mt-auto">
        <div className="bg-muted p-4 rounded-xl text-center text-sm">
          <p className="font-medium">Klinika Pro</p>
          <p className="text-muted-foreground mt-1 text-xs mb-3">Get advanced features</p>
          <button className="w-full bg-primary text-primary-foreground rounded-md py-2 text-xs font-medium hover:bg-primary/90">
            Upgrade
          </button>
        </div>
      </div>
    </aside>
  );
}
