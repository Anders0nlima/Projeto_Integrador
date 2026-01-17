import { CheckCircle, Calendar, Clock, User, DollarSign } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';

interface BookingSuccessModalProps {
  bookingDetails: {
    service: string;
    professional: string;
    date: string;
    time: string;
    price: number;
  };
  onClose: () => void;
}

export default function BookingSuccessModal({ bookingDetails, onClose }: BookingSuccessModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <Card className="w-full max-w-md bg-card border-secondary">
        <div className="p-8">
          <div className="flex flex-col items-center mb-6">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-4 animate-pulse">
              <CheckCircle className="w-12 h-12 text-green-500" />
            </div>
            <h2 className="font-display text-3xl text-primary mb-2">Horário Marcado!</h2>
            <p className="text-muted-foreground text-center">
              Seu agendamento foi confirmado com sucesso
            </p>
          </div>

          <div className="space-y-4 mb-6">
            <div className="bg-muted rounded-lg p-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Serviço</p>
                    <p className="text-foreground">{bookingDetails.service}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Profissional</p>
                    <p className="text-foreground">{bookingDetails.professional}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Data e Horário</p>
                    <p className="text-foreground">{bookingDetails.date} às {bookingDetails.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Valor</p>
                    <p className="text-xl text-primary">R$ {bookingDetails.price.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
              <p className="text-sm text-foreground">
                ✨ Você receberá lembretes automáticos via WhatsApp antes do horário agendado.
              </p>
            </div>
          </div>

          <Button
            onClick={onClose}
            className="w-full bg-primary text-black hover:bg-secondary"
          >
            Fechar
          </Button>
        </div>
      </Card>
    </div>
  );
}
