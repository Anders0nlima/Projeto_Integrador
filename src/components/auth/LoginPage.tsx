import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Scissors, User, Lock } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { toast } from 'sonner@2.0.3';
import { UserRole } from '../../App';

interface LoginPageProps {
  onLogin: (role: UserRole) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock authentication logic
    if (email === 'admin@wilsonhair.com' || email === 'wilson@wilsonhair.com') {
      toast.success('Login realizado com sucesso!');
      onLogin('admin');
      navigate('/admin');
    } else if (email.includes('profissional') || email === 'ana@wilsonhair.com') {
      toast.success('Login realizado com sucesso!');
      onLogin('professional');
      navigate('/professional');
    } else if (email && password) {
      toast.success('Login realizado com sucesso!');
      onLogin('client');
      navigate('/client');
    } else {
      toast.error('Credenciais inválidas');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-card to-black"></div>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <Card className="w-full max-w-md bg-card/80 backdrop-blur-xl border-secondary/30 relative z-10">
        <div className="p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Scissors className="w-8 h-8 text-primary" />
            </div>
            <h1 className="font-display text-3xl text-primary mb-2">Wilson Hair</h1>
            <p className="text-muted-foreground text-center">Entre na sua conta</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">E-mail</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-input border-secondary/30 text-foreground"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground">Senha</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 bg-input border-secondary/30 text-foreground"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <a href="#" className="text-secondary hover:text-primary transition-colors">
                Esqueceu a senha?
              </a>
            </div>

            <Button 
              type="submit"
              className="w-full bg-primary text-black hover:bg-secondary"
            >
              Entrar
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-secondary/30">
            <p className="text-center text-muted-foreground mb-4">Não tem uma conta?</p>
            <Link to="/signup">
              <Button 
                variant="outline" 
                className="w-full border-secondary text-foreground hover:bg-secondary/10"
              >
                Criar Conta
              </Button>
            </Link>
          </div>

          <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-secondary/20">
            <p className="text-xs text-muted-foreground text-center mb-2">Contas de teste:</p>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p>👑 Admin: admin@wilsonhair.com</p>
              <p>💼 Profissional: ana@wilsonhair.com</p>
              <p>👤 Cliente: cliente@exemplo.com</p>
              <p className="text-center text-[10px] mt-2">Senha: qualquer</p>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link to="/" className="text-sm text-secondary hover:text-primary transition-colors">
              ← Voltar para home
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
}