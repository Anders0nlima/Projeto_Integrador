import { useState } from 'react';
import { Calendar, Clock, User, DollarSign, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '../ui/dialog';
import { toast } from 'sonner@2.0.3';

const upcomingAppointments = [
  {
    id: 1,
    service: 'Corte Premium',
    professional: 'Wilson Gonçalves',
    date: '28/12/2025',
    time: '14:00',
    price: 120,
    status: 'confirmado'
  },
  {
    id: 2,
    service: 'Tratamento Capilar',
    professional: 'Ana Silva',
    date: '05/01/2026',
    time: '10:30',
    price: 180,
    status: 'confirmado'
  },
];

const pastAppointments = [
  {
    id: 3,
    service: 'Coloração Exclusiva',
    professional: 'Ana Silva',
    date: '15/12/2025',
    time: '15:00',
    price: 280,
    status: 'concluido'
  },
  {
    id: 4,
    service: 'Corte Premium',
    professional: 'Wilson Gonçalves',
    date: '01/12/2025',
    time: '16:30',
    price: 120,
    status: 'concluido'
  },
  {
    id: 5,
    service: 'Penteado Social',
    professional: 'Marina Costa',
    date: '20/11/2025',
    time: '18:00',
    price: 200,
    status: 'cancelado'
  },
];

export default function MyAppointments() {
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<number | null>(null);

  const handleCancelAppointment = () => {
    toast.success('Agendamento cancelado com sucesso!');
    setShowCancelDialog(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl text-primary mb-2">Meus Agendamentos</h1>
        <p className="text-muted-foreground">Gerencie seus horários marcados</p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Próximos</CardTitle>
            <Calendar className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-primary">{upcomingAppointments.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Agendamentos confirmados</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Realizados</CardTitle>
            <CheckCircle className="w-5 h-5 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-green-500">
              {pastAppointments.filter(a => a.status === 'concluido').length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Atendimentos concluídos</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total Investido</CardTitle>
            <DollarSign className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-primary">R$ 720</div>
            <p className="text-xs text-muted-foreground mt-1">Em serviços realizados</p>
          </CardContent>
        </Card>
      </div>

      {/* Appointments Tabs */}
      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-muted">
          <TabsTrigger value="upcoming">Próximos Agendamentos</TabsTrigger>
          <TabsTrigger value="past">Histórico</TabsTrigger>
        </TabsList>

        {/* Upcoming Appointments */}
        <TabsContent value="upcoming" className="space-y-4 mt-6">
          {upcomingAppointments.length === 0 ? (
            <Card className="bg-card border-secondary/30">
              <CardContent className="p-12 text-center">
                <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">Você não tem agendamentos futuros</p>
              </CardContent>
            </Card>
          ) : (
            upcomingAppointments.map(appointment => (
              <Card key={appointment.id} className="bg-card border-primary/30">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1 space-y-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-xl text-foreground">{appointment.service}</h3>
                          <Badge className="bg-green-500/20 text-green-500 border-green-500/30">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            {appointment.status}
                          </Badge>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <User className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Profissional</p>
                            <p className="text-foreground">{appointment.professional}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Calendar className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Data</p>
                            <p className="text-foreground">{appointment.date}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Clock className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Horário</p>
                            <p className="text-foreground">{appointment.time}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-4">
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Valor</p>
                        <p className="text-2xl text-primary">R$ {appointment.price.toFixed(2)}</p>
                      </div>

                      <Dialog open={showCancelDialog && selectedAppointment === appointment.id} onOpenChange={setShowCancelDialog}>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            onClick={() => setSelectedAppointment(appointment.id)}
                            className="border-destructive text-destructive hover:bg-destructive hover:text-white"
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Cancelar
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-card border-secondary">
                          <DialogHeader>
                            <DialogTitle className="text-destructive flex items-center gap-2">
                              <AlertCircle className="w-5 h-5" />
                              Cancelar Agendamento
                            </DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <p className="text-foreground">
                              Tem certeza que deseja cancelar este agendamento?
                            </p>
                            <div className="bg-muted rounded-lg p-4">
                              <p className="text-sm text-muted-foreground mb-2">Detalhes do agendamento:</p>
                              <p className="text-foreground">{appointment.service}</p>
                              <p className="text-sm text-muted-foreground">{appointment.date} às {appointment.time}</p>
                            </div>
                            <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
                              <p className="text-sm text-foreground">
                                ⚠️ <strong>Atenção:</strong> Cancelamentos com menos de 24h de antecedência podem estar sujeitos a taxas.
                              </p>
                            </div>
                            <div className="flex gap-3">
                              <Button
                                variant="outline"
                                onClick={() => setShowCancelDialog(false)}
                                className="flex-1 border-secondary"
                              >
                                Voltar
                              </Button>
                              <Button
                                onClick={handleCancelAppointment}
                                className="flex-1 bg-destructive hover:bg-destructive/90 text-white"
                              >
                                Confirmar Cancelamento
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        {/* Past Appointments */}
        <TabsContent value="past" className="space-y-4 mt-6">
          {pastAppointments.map(appointment => (
            <Card key={appointment.id} className="bg-card border-secondary/30">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1 space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl text-foreground">{appointment.service}</h3>
                        {appointment.status === 'concluido' ? (
                          <Badge className="bg-green-500/20 text-green-500 border-green-500/30">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Concluído
                          </Badge>
                        ) : (
                          <Badge className="bg-destructive/20 text-destructive border-destructive/30">
                            <XCircle className="w-3 h-3 mr-1" />
                            Cancelado
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <User className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Profissional</p>
                          <p className="text-foreground">{appointment.professional}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Data</p>
                          <p className="text-foreground">{appointment.date}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Clock className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Horário</p>
                          <p className="text-foreground">{appointment.time}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Valor</p>
                    <p className="text-2xl text-primary">R$ {appointment.price.toFixed(2)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}