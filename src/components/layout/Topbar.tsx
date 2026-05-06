import { LogOut, Menu, Bell } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../ui/Button';

export function Topbar() {
  const { user, logout } = useAuthStore();

  return (
    <header className="h-16 border-b glass flex items-center justify-between px-6 sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="w-5 h-5" />
        </Button>
        <h2 className="text-lg font-semibold hidden sm:block">Welcome back, {user?.name || 'User'}!</h2>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
        </Button>
        <div className="flex items-center gap-3 border-l pl-4 border-white/20">
          <div className="text-right hidden md:block">
            <p className="text-sm font-bold tracking-tight">{user?.name || 'Foydalanuvchi'}</p>
            <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">{user?.role || 'Boshqaruvchi'}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground font-bold shadow-md shadow-primary/20">
            {user?.name?.charAt(0) || 'F'}
          </div>
          <Button variant="ghost" size="icon" onClick={logout} title="Log out">
            <LogOut className="w-5 h-5 text-muted-foreground hover:text-destructive transition-colors" />
          </Button>
        </div>
      </div>
    </header>
  );
}
