import { X, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '../ui/card';
import { Button } from '../ui/button';

interface AuthRequiredModalProps {
  onClose: () => void;
}

export default function AuthRequiredModal({ onClose }: AuthRequiredModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <Card className="w-full max-w-md bg-card border-secondary">
        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Lock className="w-6 h-6 text-primary" />
              </div>
              <h2 className="font-display text-2xl text-primary">Login Necessário</h2>
            </div>
            <button 
              onClick={onClose}
              className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-foreground" />
            </button>
          </div>

          <p className="text-foreground mb-6">
            Você precisa estar logado para realizar agendamentos e compras. Crie sua conta gratuitamente ou faça login.
          </p>

          <div className="space-y-3">
            <Link to="/signup" className="block">
              <Button className="w-full bg-primary text-black hover:bg-secondary">
                Criar Conta Grátis
              </Button>
            </Link>
            
            <Link to="/login" className="block">
              <Button 
                variant="outline" 
                className="w-full border-secondary text-foreground hover:bg-secondary/10"
              >
                Já tenho uma conta
              </Button>
            </Link>
          </div>

          <div className="mt-6 p-4 bg-primary/10 border border-primary/30 rounded-lg">
            <p className="text-sm text-foreground">
              ✨ <strong>Benefícios de criar uma conta:</strong>
            </p>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              <li>• Agende seus horários online</li>
              <li>• Compre produtos exclusivos</li>
              <li>• Acompanhe seu histórico</li>
              <li>• Receba promoções exclusivas</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
