import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  DollarSign, 
  Home, 
  Scissors, 
  Clock,
  User,
  ShoppingBag,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner@2.0.3';

interface ProfessionalDashboardProps {
  onLogout: () => void;
}

const todayAppointments = [
  { id: 1, time: '09:00', client: 'Maria Santos', service: 'Corte Premium', duration: '1h', status: 'concluido', price: 120 },
  { id: 2, time: '10:30', client: 'João Silva', service: 'Barba Premium', duration: '45min', status: 'concluido', price: 80 },
  { id: 3, time: '11:30', client: 'Ana Costa', service: 'Coloração Exclusiva', duration: '2h', status: 'em-andamento', price: 280 },
  { id: 4, time: '14:00', client: 'Pedro Lima', service: 'Tratamento Capilar', duration: '1h30', status: 'aguardando', price: 180 },
  { id: 5, time: '15:30', client: 'Carla Souza', service: 'Penteado Social', duration: '1h30', status: 'aguardando', price: 200 },
  { id: 6, time: '17:30', client: 'Roberto Mendes', service: 'Corte Premium', duration: '1h', status: 'aguardando', price: 120 },
];

const availableProducts = [
  { id: 1, name: 'Shampoo Premium Gold', price: 89.90, stock: 15 },
  { id: 2, name: 'Condicionador Luxury', price: 79.90, stock: 20 },
  { id: 3, name: 'Máscara Hidratação', price: 129.90, stock: 8 },
  { id: 4, name: 'Óleo Reparador', price: 99.90, stock: 12 },
];

const availableServices = [
  { id: 1, name: 'Corte Premium', price: 120 },
  { id: 2, name: 'Coloração Exclusiva', price: 280 },
  { id: 3, name: 'Tratamento Capilar', price: 180 },
  { id: 4, name: 'Barba Premium', price: 80 },
  { id: 5, name: 'Penteado Social', price: 200 },
];

export default function ProfessionalDashboard({ onLogout }: ProfessionalDashboardProps) {
  const navigate = useNavigate();
  const [appointments] = useState(todayAppointments);
  const [showSaleDialog, setShowSaleDialog] = useState(false);
  const [selectedClient, setSelectedClient] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<number[]>([]);

  const completedToday = appointments.filter(a => a.status === 'concluido').length;
  const todayRevenue = appointments
    .filter(a => a.status === 'concluido')
    .reduce((sum, a) => sum + a.price, 0);
  const commissionRate = 45; // 45%
  const estimatedCommission = (todayRevenue * commissionRate) / 100;

  const handleRegisterSale = () => {
    toast.success('Venda registrada com sucesso!');
    setShowSaleDialog(false);
    setSelectedClient('');
    setSelectedService('');
    setSelectedProducts([]);
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  const toggleProduct = (productId: number) => {
    setSelectedProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const totalSale = () => {
    const servicePrice = availableServices.find(s => s.id.toString() === selectedService)?.price || 0;
    const productsTotal = selectedProducts.reduce((sum, id) => {
      const product = availableProducts.find(p => p.id === id);
      return sum + (product?.price || 0);
    }, 0);
    return servicePrice + productsTotal;
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-card border-b border-secondary/30 p-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Scissors className="w-8 h-8 text-primary" />
            <div>
              <span className="font-display text-2xl text-primary">Wilson Hair</span>
              <p className="text-sm text-muted-foreground">Painel do Profissional</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden md:block">
              <p className="text-sm text-muted-foreground">Bem-vindo(a),</p>
              <p className="text-foreground">Ana Silva</p>
            </div>
            <Button
              variant="outline"
              onClick={handleBackToHome}
              className="border-secondary text-foreground hover:bg-secondary hover:text-black"
            >
              <Home className="w-4 h-4 mr-2" />
              Voltar para Home
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-8">
        <div className="container mx-auto max-w-7xl space-y-8">
          {/* Date Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-3xl text-primary mb-2">Minha Agenda</h1>
              <p className="text-muted-foreground">Domingo, 21 de Dezembro de 2025</p>
            </div>
            <Dialog open={showSaleDialog} onOpenChange={setShowSaleDialog}>
              <DialogTrigger asChild>
                <Button className="bg-primary text-black hover:bg-secondary">
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Registrar Venda
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-secondary max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="text-primary">Registrar Venda</DialogTitle>
                  <DialogDescription className="text-sm text-muted-foreground">
                    Preencha os campos abaixo para registrar uma nova venda.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="client" className="text-foreground">Cliente</Label>
                    <Input
                      id="client"
                      placeholder="Nome do cliente"
                      value={selectedClient}
                      onChange={(e) => setSelectedClient(e.target.value)}
                      className="bg-input border-secondary/30"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service" className="text-foreground">Serviço Realizado</Label>
                    <Select value={selectedService} onValueChange={setSelectedService}>
                      <SelectTrigger className="bg-input border-secondary/30">
                        <SelectValue placeholder="Selecione o serviço" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableServices.map(service => (
                          <SelectItem key={service.id} value={service.id.toString()}>
                            {service.name} - R$ {service.price.toFixed(2)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-foreground">Produtos Vendidos (opcional)</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {availableProducts.map(product => (
                        <div
                          key={product.id}
                          onClick={() => toggleProduct(product.id)}
                          className={`p-3 border-2 rounded-lg cursor-pointer transition-all ${
                            selectedProducts.includes(product.id)
                              ? 'border-primary bg-primary/10'
                              : 'border-secondary/30 hover:border-secondary'
                          }`}
                        >
                          <p className="text-sm text-foreground">{product.name}</p>
                          <p className="text-xs text-primary">R$ {product.price.toFixed(2)}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-muted-foreground">Total da Venda:</span>
                      <span className="text-2xl text-primary">R$ {totalSale().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Sua Comissão (45%):</span>
                      <span className="text-secondary">R$ {(totalSale() * 0.45).toFixed(2)}</span>
                    </div>
                  </div>

                  <Button
                    onClick={handleRegisterSale}
                    className="w-full bg-primary text-black hover:bg-secondary"
                    disabled={!selectedClient || !selectedService}
                  >
                    Confirmar Registro
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm text-muted-foreground">Agendamentos</CardTitle>
                <Calendar className="w-5 h-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl text-primary">{appointments.length}</div>
                <p className="text-xs text-muted-foreground mt-1">Total hoje</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm text-muted-foreground">Concluídos</CardTitle>
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl text-green-500">{completedToday}</div>
                <p className="text-xs text-muted-foreground mt-1">Atendimentos finalizados</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm text-muted-foreground">Receita Hoje</CardTitle>
                <DollarSign className="w-5 h-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl text-primary">R$ {todayRevenue}</div>
                <p className="text-xs text-muted-foreground mt-1">Total faturado</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm text-muted-foreground">Minha Comissão</CardTitle>
                <TrendingUp className="w-5 h-5 text-secondary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl text-secondary">R$ {estimatedCommission}</div>
                <p className="text-xs text-muted-foreground mt-1">Estimativa hoje</p>
              </CardContent>
            </Card>
          </div>

          {/* Today's Schedule */}
          <Card className="bg-card border-secondary/30">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Agenda do Dia
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {appointments.map(appointment => (
                  <div
                    key={appointment.id}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      appointment.status === 'concluido'
                        ? 'bg-green-500/10 border-green-500/30'
                        : appointment.status === 'em-andamento'
                        ? 'bg-primary/10 border-primary/30'
                        : 'bg-muted border-secondary/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-16 text-center">
                          <div className={`text-xl ${
                            appointment.status === 'concluido' ? 'text-green-500' :
                            appointment.status === 'em-andamento' ? 'text-primary' :
                            'text-foreground'
                          }`}>
                            {appointment.time}
                          </div>
                          <div className="text-xs text-muted-foreground">{appointment.duration}</div>
                        </div>

                        <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                          <User className="w-6 h-6 text-black" />
                        </div>

                        <div className="flex-1">
                          <h4 className="text-foreground">{appointment.client}</h4>
                          <p className="text-sm text-muted-foreground">{appointment.service}</p>
                        </div>

                        <div className="text-right mr-4">
                          <p className="text-xl text-primary">R$ {appointment.price}</p>
                          <p className="text-xs text-muted-foreground">
                            Comissão: R$ {(appointment.price * commissionRate / 100).toFixed(2)}
                          </p>
                        </div>
                      </div>

                      <div>
                        {appointment.status === 'concluido' && (
                          <Badge className="bg-green-500/20 text-green-500 border-green-500/30">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            Concluído
                          </Badge>
                        )}
                        {appointment.status === 'em-andamento' && (
                          <Badge className="bg-primary/20 text-primary border-primary/30">
                            <Clock className="w-3 h-3 mr-1" />
                            Em Andamento
                          </Badge>
                        )}
                        {appointment.status === 'aguardando' && (
                          <Badge className="bg-muted-foreground/20 text-muted-foreground border-muted-foreground/30">
                            Aguardando
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Monthly Summary */}
          <Card className="bg-gradient-to-br from-card to-muted border-primary/30">
            <CardHeader>
              <CardTitle className="text-foreground">Resumo do Mês (Dezembro)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Atendimentos</p>
                  <p className="text-2xl text-primary">72</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Receita Total</p>
                  <p className="text-2xl text-primary">R$ 9.800</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Sua Comissão</p>
                  <p className="text-2xl text-secondary">R$ 4.410</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Taxa</p>
                  <p className="text-2xl text-primary">45%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}