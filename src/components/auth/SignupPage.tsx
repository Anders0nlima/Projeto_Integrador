import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Scissors, User, Mail, Lock, Phone } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { toast } from 'sonner@2.0.3';

export default function SignupPage() {
  const [clientForm, setClientForm] = useState({ name: '', email: '', phone: '', password: '' });
  const navigate = useNavigate();

  const handleClientSignup = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Conta criada com sucesso!');
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-card to-black"></div>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <Card className="w-full max-w-md bg-card/80 backdrop-blur-xl border-secondary/30 relative z-10">
        <div className="p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Scissors className="w-8 h-8 text-primary" />
            </div>
            <h1 className="font-display text-3xl text-primary mb-2">Wilson Hair</h1>
            <p className="text-muted-foreground text-center">Crie sua conta de cliente</p>
          </div>

          <form onSubmit={handleClientSignup} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="client-name">Nome Completo</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="client-name"
                  placeholder="Seu nome"
                  value={clientForm.name}
                  onChange={(e) => setClientForm({...clientForm, name: e.target.value})}
                  className="pl-10 bg-input border-secondary/30"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="client-email">E-mail</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="client-email"
                  type="email"
                  placeholder="seu@email.com"
                  value={clientForm.email}
                  onChange={(e) => setClientForm({...clientForm, email: e.target.value})}
                  className="pl-10 bg-input border-secondary/30"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="client-phone">Telefone</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="client-phone"
                  type="tel"
                  placeholder="(11) 98765-4321"
                  value={clientForm.phone}
                  onChange={(e) => setClientForm({...clientForm, phone: e.target.value})}
                  className="pl-10 bg-input border-secondary/30"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="client-password">Senha</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="client-password"
                  type="password"
                  placeholder="••••••••"
                  value={clientForm.password}
                  onChange={(e) => setClientForm({...clientForm, password: e.target.value})}
                  className="pl-10 bg-input border-secondary/30"
                  required
                />
              </div>
            </div>

            <Button type="submit" className="w-full bg-primary text-black hover:bg-secondary">
              Criar Conta
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-muted-foreground mb-2">Já tem uma conta?</p>
            <Link to="/login">
              <Button variant="outline" className="border-secondary text-foreground hover:bg-secondary/10">
                Fazer Login
              </Button>
            </Link>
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
