import { useState, useEffect } from 'react';
import { CheckCircle, MessageCircle, X } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';

interface BookingDetails {
  service: string;
  professional: string;
  date: string;
  time: string;
  price: number;
}

interface WhatsAppConfirmationProps {
  bookingDetails: BookingDetails;
  onClose: () => void;
}

export default function WhatsAppConfirmation({ bookingDetails, onClose }: WhatsAppConfirmationProps) {
  const [sending, setSending] = useState(true);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const whatsappMessage = `🌟 *CONFIRMAÇÃO DE AGENDAMENTO* 🌟

✨ *Wilson Hair*

Olá! Seu agendamento foi confirmado com sucesso!

📋 *Detalhes do Agendamento:*
━━━━━━━━━━━━━━━━━━━━━━
💇 Serviço: ${bookingDetails.service}
👤 Profissional: ${bookingDetails.professional}
📅 Data: ${bookingDetails.date}
🕐 Horário: ${bookingDetails.time}
💰 Valor: R$ ${bookingDetails.price.toFixed(2)}
━━━━━━━━━━━━━━━━━━━━━━

📍 *Endereço:*
Generalíssimo Deodoro, 1332, Nazaré

⏰ *Importante:*
• Por favor, chegue 10 minutos antes
• Em caso de atraso, entre em contato
• Para cancelar, avise com 24h de antecedência

📞 *Contato:*
(11) 98765-4321

Estamos ansiosos para atendê-lo(a)! ✨

_Wilson Hair - Excelência em Beleza_`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <Card className="w-full max-w-2xl bg-card border-secondary overflow-hidden">
        <div className="bg-gradient-to-r from-primary to-secondary p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {sending ? (
                <>
                  <div className="animate-spin rounded-full h-8 w-8 border-4 border-black border-t-transparent"></div>
                  <h2 className="font-display text-2xl text-black">Enviando confirmação...</h2>
                </>
              ) : (
                <>
                  <CheckCircle className="w-8 h-8 text-black" />
                  <h2 className="font-display text-2xl text-black">Agendamento Confirmado!</h2>
                </>
              )}
            </div>
            {!sending && (
              <button 
                onClick={onClose}
                className="w-8 h-8 rounded-full hover:bg-black/10 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-black" />
              </button>
            )}
          </div>
        </div>

        <div className="p-6 space-y-6">
          {sending ? (
            <div className="text-center py-8">
              <MessageCircle className="w-16 h-16 text-primary mx-auto mb-4 animate-pulse" />
              <p className="text-muted-foreground">Preparando sua confirmação via WhatsApp...</p>
            </div>
          ) : (
            <>
              <div className="flex items-start gap-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                <div>
                  <h3 className="text-lg text-green-500 mb-2">Confirmação Enviada com Sucesso!</h3>
                  <p className="text-foreground mb-1">
                    Uma mensagem de confirmação foi enviada para seu WhatsApp com todos os detalhes do agendamento.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Você também receberá um lembrete 24 horas antes do horário agendado.
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <MessageCircle className="w-5 h-5 text-primary" />
                  <h4 className="text-foreground">Preview da Mensagem WhatsApp</h4>
                </div>
                <div className="bg-[#e5ddd5] rounded-lg p-4">
                  <div className="bg-white rounded-lg p-4 shadow-sm max-w-md">
                    <pre className="text-sm whitespace-pre-wrap text-gray-800 font-sans">
                      {whatsappMessage}
                    </pre>
                    <div className="flex justify-end mt-2">
                      <span className="text-xs text-gray-500">
                        {new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-primary mt-0.5" />
                  <div className="flex-1">
                    <h4 className="text-foreground mb-2">Lembretes Automáticos</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Você receberá um lembrete 24 horas antes do agendamento</li>
                      <li>• Um lembrete adicional será enviado 2 horas antes</li>
                      <li>• Todas as mensagens incluem um link para cancelamento rápido</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-muted rounded-lg p-4">
                  <h4 className="text-sm text-muted-foreground mb-2">Serviço</h4>
                  <p className="text-foreground">{bookingDetails.service}</p>
                </div>
                <div className="bg-muted rounded-lg p-4">
                  <h4 className="text-sm text-muted-foreground mb-2">Profissional</h4>
                  <p className="text-foreground">{bookingDetails.professional}</p>
                </div>
                <div className="bg-muted rounded-lg p-4">
                  <h4 className="text-sm text-muted-foreground mb-2">Data e Hora</h4>
                  <p className="text-foreground">{bookingDetails.date} às {bookingDetails.time}</p>
                </div>
                <div className="bg-muted rounded-lg p-4">
                  <h4 className="text-sm text-muted-foreground mb-2">Valor</h4>
                  <p className="text-primary text-xl">R$ {bookingDetails.price.toFixed(2)}</p>
                </div>
              </div>

              <Button
                onClick={onClose}
                className="w-full bg-primary text-black hover:bg-secondary"
              >
                Entendi, Obrigado!
              </Button>
            </>
          )}
        </div>
      </Card>
    </div>
  );
}
