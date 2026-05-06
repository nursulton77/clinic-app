import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/Card';
import { AuthService } from '../../services/auth.service';

export function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('palenche tolenshe');
  const [phone, setPhone] = useState('+998992601170');
  const [email, setEmail] = useState('nadirovabdulhaq1@gmail.com');
  const [password, setPassword] = useState('test123');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      // Role is specifically omitted here per business rules (default is PATIENT)
      await AuthService.register({
        full_name: fullName,
        phone,
        email,
        password,
      });

      setSuccess('Muvaffaqiyatli ro\'yxatdan o\'tdingiz! Tizimga kiring.');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || 'Ro\'yxatdan o\'tishda xatolik yuz berdi. Qaytadan urinib ko\'ring.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
      <Card className="w-full max-w-md shadow-2xl shadow-primary/20 border-white/20 glass relative z-10">
        <CardHeader className="space-y-1 pb-6 pt-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 mx-auto mb-4 flex items-center justify-center text-primary-foreground font-extrabold text-3xl shadow-lg shadow-primary/40 ring-4 ring-primary/10">
            K
          </div>
          <CardTitle className="text-3xl font-extrabold tracking-tight bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">Ro'yxatdan o'tish</CardTitle>
          <CardDescription className="text-sm font-medium pt-1">Yangi admin hisobini yarating</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4 px-8">
            {error && (
              <div className="p-3 text-sm bg-destructive/10 text-destructive rounded-lg border border-destructive/20 font-semibold flex items-center">
                <span className="w-2 h-2 rounded-full bg-destructive mr-2 animate-pulse"></span>
                {error}
              </div>
            )}
            {success && (
              <div className="p-3 text-sm bg-success/10 text-success rounded-lg border border-success/20 font-semibold flex items-center">
                <span className="w-2 h-2 rounded-full bg-success mr-2 animate-pulse"></span>
                {success}
              </div>
            )}
            <div className="space-y-2">
              <label className="text-sm font-bold tracking-wide text-muted-foreground uppercase text-[10px]" htmlFor="fullName">
                To'liq ismingiz
              </label>
              <Input
                id="fullName"
                type="text"
                placeholder="Falonchi Pistonchiyev"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="h-11 bg-white/50 focus:bg-white transition-colors"
              />
            </div>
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
                className="h-11 bg-white/50 focus:bg-white transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold tracking-wide text-muted-foreground uppercase text-[10px]" htmlFor="email">
                Elektron pochta
              </label>
              <Input
                id="email"
                type="email"
                placeholder="misol@klinika.uz"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11 bg-white/50 focus:bg-white transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold tracking-wide text-muted-foreground uppercase text-[10px]" htmlFor="password">
                Parol
              </label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-11 bg-white/50 focus:bg-white transition-colors"
              />
            </div>
          </CardContent>
          <CardFooter className="px-8 pb-8 pt-2 flex flex-col gap-4">
            <Button className="w-full h-12 text-md font-bold shadow-lg shadow-primary/25 rounded-xl transition-transform hover:-translate-y-0.5" type="submit" isLoading={isLoading}>
              Ro'yxatdan o'tish
            </Button>
            <div className="text-center text-sm font-medium text-muted-foreground">
              Hisobingiz bormi?{' '}
              <Link to="/login" className="text-primary hover:underline underline-offset-4">
                Tizimga kirish
              </Link>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
