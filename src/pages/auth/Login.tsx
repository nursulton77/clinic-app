import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/Card';
import { AuthService } from '../../services/auth.service';

export function Login() {
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const [phone, setPhone] = useState('+998992601170');
  const [password, setPassword] = useState('test123');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const data = await AuthService.login(phone, password);
      
      if (data.accessToken && data.user) {
        login({
          id: data.user.id,
          name: (data.user as any).full_name || data.user.name,
          email: data.user.email,
          role: data.user.role.toLowerCase() as any
        }, data.accessToken, data.refreshToken);
        navigate('/dashboard');
      } else {
        setError('Token topilmadi. Login muvaffaqiyatsiz.');
      }
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || 'Tizimga kirishda xatolik yuz berdi. Qaytadan urinib ko\'ring.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
      <Card className="w-full max-w-md shadow-2xl shadow-primary/20 border-white/20 glass relative z-10">
        <CardHeader className="space-y-1 pb-8 pt-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 mx-auto mb-6 flex items-center justify-center text-primary-foreground font-extrabold text-3xl shadow-lg shadow-primary/40 ring-4 ring-primary/10">
            K
          </div>
          <CardTitle className="text-3xl font-extrabold tracking-tight bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">Tizimga kirish</CardTitle>
          <CardDescription className="text-sm font-medium pt-1">Hisobingizga kirish uchun ma'lumotlarni kiriting</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-5 px-8">
            {error && (
              <div className="p-3 text-sm bg-destructive/10 text-destructive rounded-lg border border-destructive/20 font-semibold flex items-center">
                <span className="w-2 h-2 rounded-full bg-destructive mr-2 animate-pulse"></span>
                {error}
              </div>
            )}
            <div className="space-y-2">
              <label className="text-sm font-bold tracking-wide text-muted-foreground uppercase text-[10px]" htmlFor="phone">
                Telefon raqam
              </label>
              <Input
                id="phone"
                type="tel"
                placeholder="+998901234567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="h-12 bg-white/50 focus:bg-white transition-colors"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold tracking-wide text-muted-foreground uppercase text-[10px]" htmlFor="password">
                  Parol
                </label>
              </div>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12 bg-white/50 focus:bg-white transition-colors"
              />
            </div>
          </CardContent>
          <CardFooter className="px-8 pb-8 pt-4 flex flex-col gap-4">
            <Button className="w-full h-12 text-md font-bold shadow-lg shadow-primary/25 rounded-xl transition-transform hover:-translate-y-0.5" type="submit" isLoading={isLoading}>
              Klinikaga kirish
            </Button>
            <div className="text-center text-sm font-medium text-muted-foreground">
              Hisobingiz yo'qmi?{' '}
              <Link to="/register" className="text-primary hover:underline underline-offset-4">
                Ro'yxatdan o'tish
              </Link>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
