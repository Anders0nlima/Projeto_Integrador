import { useState } from 'react';
import { X, ChevronRight, ChevronLeft, Check, Calendar as CalendarIcon, Clock, CheckCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Calendar } from '../ui/calendar';
import { toast } from 'sonner@2.0.3';
import BookingSuccessModal from './BookingSuccessModal';

interface BookingFlowProps {
  onClose: () => void;
}

const services = [
  { id: 1, name: 'Corte Premium', duration: '1h', price: 120 },
  { id: 2, name: 'Coloração Exclusiva', duration: '2h', price: 280 },
  { id: 3, name: 'Tratamento Capilar', duration: '1h30', price: 180 },
  { id: 4, name: 'Alisamento', duration: '3h', price: 450 },
  { id: 5, name: 'Penteado Social', duration: '1h30', price: 200 },
  { id: 6, name: 'Barba Premium', duration: '45min', price: 80 },
];

const professionals = [
  { id: 1, name: 'Wilson Gonçalves', specialty: 'Corte e Coloração', avatar: 'WG' },
  { id: 2, name: 'Ana Silva', specialty: 'Tratamentos', avatar: 'AS' },
  { id: 3, name: 'Carlos Santos', specialty: 'Barba e Corte', avatar: 'CS' },
  { id: 4, name: 'Marina Costa', specialty: 'Penteados', avatar: 'MC' },
];

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30'
];

export default function BookingFlow({ onClose }: BookingFlowProps) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [selectedProfessional, setSelectedProfessional] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleNext = () => {
    if (step === 1 && !selectedService) {
      toast.error('Selecione um serviço');
      return;
    }
    if (step === 2 && !selectedProfessional) {
      toast.error('Selecione um profissional');
      return;
    }
    if (step === 3 && (!selectedDate || !selectedTime)) {
      toast.error('Selecione data e horário');
      return;
    }
    if (step === 4) {
      setShowSuccessModal(true);
      return;
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const progress = (step / 4) * 100;

  const service = services.find(s => s.id === selectedService);
  const professional = professionals.find(p => p.id === selectedProfessional);

  if (showSuccessModal) {
    return (
      <BookingSuccessModal
        bookingDetails={{
          service: service?.name || '',
          professional: professional?.name || '',
          date: selectedDate?.toLocaleDateString('pt-BR') || '',
          time: selectedTime || '',
          price: service?.price || 0
        }}
        onClose={() => {
          setShowSuccessModal(false);
          onClose();
        }}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <Card className="w-full max-w-4xl bg-card border-secondary max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-secondary/30 p-6 z-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-2xl text-primary">Agendar Serviço</h2>
            <button 
              onClick={onClose}
              className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-foreground" />
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="relative h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="absolute top-0 left-0 h-full bg-primary transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          
          {/* Step Indicators */}
          <div className="flex items-center justify-between mt-4">
            {['Serviço', 'Profissional', 'Data e Hora', 'Confirmação'].map((label, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${
                  step > index + 1 ? 'bg-primary border-primary' :
                  step === index + 1 ? 'border-primary text-primary' :
                  'border-muted text-muted-foreground'
                }`}>
                  {step > index + 1 ? <Check className="w-4 h-4 text-black" /> : index + 1}
                </div>
                <span className="text-xs mt-1 text-muted-foreground hidden md:block">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6">
          {/* Step 1: Select Service */}
          {step === 1 && (
            <div>
              <h3 className="font-display text-xl mb-6 text-secondary">Escolha o Serviço</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {services.map(service => (
                  <div
                    key={service.id}
                    onClick={() => setSelectedService(service.id)}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedService === service.id 
                        ? 'border-primary bg-primary/10' 
                        : 'border-secondary/30 hover:border-secondary'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-lg text-foreground">{service.name}</h4>
                      {selectedService === service.id && (
                        <Check className="w-5 h-5 text-primary" />
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm mb-2">Duração: {service.duration}</p>
                    <p className="text-xl text-primary">R$ {service.price.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Select Professional */}
          {step === 2 && (
            <div>
              <h3 className="font-display text-xl mb-6 text-secondary">Escolha o Profissional</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {professionals.map(professional => (
                  <div
                    key={professional.id}
                    onClick={() => setSelectedProfessional(professional.id)}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedProfessional === professional.id 
                        ? 'border-primary bg-primary/10' 
                        : 'border-secondary/30 hover:border-secondary'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-black text-xl">
                        {professional.avatar}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg text-foreground">{professional.name}</h4>
                        <p className="text-muted-foreground text-sm">{professional.specialty}</p>
                      </div>
                      {selectedProfessional === professional.id && (
                        <Check className="w-5 h-5 text-primary" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Select Date and Time */}
          {step === 3 && (
            <div>
              <h3 className="font-display text-xl mb-6 text-secondary">Escolha Data e Horário</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <CalendarIcon className="w-5 h-5 text-primary" />
                    <h4 className="text-foreground">Selecione a Data</h4>
                  </div>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date() || date.getDay() === 0}
                    className="rounded-lg border border-secondary/30 p-3"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="w-5 h-5 text-primary" />
                    <h4 className="text-foreground">Selecione o Horário</h4>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map(time => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-3 border-2 rounded-lg transition-all ${
                          selectedTime === time 
                            ? 'border-primary bg-primary/10 text-primary' 
                            : 'border-secondary/30 text-foreground hover:border-secondary'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && (
            <div>
              <h3 className="font-display text-xl mb-6 text-secondary">Confirme seu Agendamento</h3>
              <div className="space-y-6">
                <div className="bg-muted rounded-lg p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start border-b border-secondary/30 pb-4">
                      <span className="text-muted-foreground">Serviço</span>
                      <span className="text-foreground">{services.find(s => s.id === selectedService)?.name}</span>
                    </div>
                    <div className="flex justify-between items-start border-b border-secondary/30 pb-4">
                      <span className="text-muted-foreground">Profissional</span>
                      <span className="text-foreground">{professionals.find(p => p.id === selectedProfessional)?.name}</span>
                    </div>
                    <div className="flex justify-between items-start border-b border-secondary/30 pb-4">
                      <span className="text-muted-foreground">Data</span>
                      <span className="text-foreground">{selectedDate?.toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div className="flex justify-between items-start border-b border-secondary/30 pb-4">
                      <span className="text-muted-foreground">Horário</span>
                      <span className="text-foreground">{selectedTime}</span>
                    </div>
                    <div className="flex justify-between items-start pt-2">
                      <span className="text-muted-foreground">Valor Total</span>
                      <span className="text-2xl text-primary">R$ {services.find(s => s.id === selectedService)?.price.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                  <p className="text-sm text-foreground">
                    📱 Você receberá uma confirmação via WhatsApp com todos os detalhes do seu agendamento.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="sticky bottom-0 bg-card border-t border-secondary/30 p-6 flex justify-between">
          <Button
            variant="outline"
            onClick={step === 1 ? onClose : handleBack}
            className="border-secondary text-foreground hover:bg-secondary/10"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            {step === 1 ? 'Cancelar' : 'Voltar'}
          </Button>
          <Button
            onClick={handleNext}
            className="bg-primary text-black hover:bg-secondary"
          >
            {step === 4 ? 'Confirmar Agendamento' : 'Próximo'}
            {step < 4 && <ChevronRight className="w-4 h-4 ml-2" />}
          </Button>
        </div>
      </Card>
    </div>
  );
}