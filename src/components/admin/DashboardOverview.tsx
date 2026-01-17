import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Calendar, 
  ShoppingBag,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart,
  Pie,
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';

const revenueData = [
  { month: 'Jan', servicos: 12400, produtos: 4200 },
  { month: 'Fev', servicos: 15600, produtos: 5100 },
  { month: 'Mar', servicos: 18900, produtos: 6300 },
  { month: 'Abr', servicos: 16200, produtos: 5800 },
  { month: 'Mai', servicos: 21500, produtos: 7200 },
  { month: 'Jun', servicos: 19800, produtos: 6900 },
];

const professionalPerformance = [
  { name: 'Wilson Gonçalves', atendimentos: 85, receita: 12500 },
  { name: 'Ana Silva', atendimentos: 72, receita: 9800 },
  { name: 'Carlos Santos', atendimentos: 65, receita: 8200 },
  { name: 'Marina Costa', atendimentos: 58, receita: 7600 },
];

const serviceDistribution = [
  { name: 'Corte Premium', value: 35, color: '#FFD700' },
  { name: 'Coloração', value: 25, color: '#D4AF37' },
  { name: 'Tratamento', value: 20, color: '#FFA500' },
  { name: 'Outros', value: 20, color: '#FF8C00' },
];

const recentAppointments = [
  { id: 1, client: 'Maria Santos', service: 'Corte Premium', professional: 'Wilson', time: '09:00', status: 'confirmado' },
  { id: 2, client: 'João Silva', service: 'Barba Premium', professional: 'Carlos', time: '10:00', status: 'confirmado' },
  { id: 3, client: 'Ana Costa', service: 'Coloração', professional: 'Ana', time: '11:00', status: 'aguardando' },
  { id: 4, client: 'Pedro Lima', service: 'Tratamento', professional: 'Marina', time: '14:00', status: 'confirmado' },
  { id: 5, client: 'Carla Souza', service: 'Penteado', professional: 'Marina', time: '15:30', status: 'confirmado' },
];

export default function DashboardOverview() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl text-primary mb-2">Dashboard Gerencial</h1>
        <p className="text-muted-foreground">Visão geral do desempenho do salão</p>
      </div>

      {/* KPI Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Receita Mensal</CardTitle>
            <DollarSign className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-primary mb-1">R$ 27.100</div>
            <div className="flex items-center text-sm text-green-500">
              <ArrowUpRight className="w-4 h-4 mr-1" />
              <span>+12.5% vs mês anterior</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Agendamentos</CardTitle>
            <Calendar className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-primary mb-1">142</div>
            <div className="flex items-center text-sm text-green-500">
              <ArrowUpRight className="w-4 h-4 mr-1" />
              <span>+8.2% vs mês anterior</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Clientes Ativos</CardTitle>
            <Users className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-primary mb-1">328</div>
            <div className="flex items-center text-sm text-green-500">
              <ArrowUpRight className="w-4 h-4 mr-1" />
              <span>+15 novos este mês</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Produtos Vendidos</CardTitle>
            <ShoppingBag className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-primary mb-1">R$ 6.900</div>
            <div className="flex items-center text-sm text-red-500">
              <ArrowDownRight className="w-4 h-4 mr-1" />
              <span>-3.1% vs mês anterior</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card className="bg-card border-secondary/30">
          <CardHeader>
            <CardTitle className="text-foreground">Fluxo de Caixa (6 meses)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="month" stroke="#a0a0a0" />
                <YAxis stroke="#a0a0a0" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1a1a1a', 
                    border: '1px solid #D4AF37',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="servicos" 
                  stroke="#FFD700" 
                  strokeWidth={2}
                  name="Serviços"
                />
                <Line 
                  type="monotone" 
                  dataKey="produtos" 
                  stroke="#D4AF37" 
                  strokeWidth={2}
                  name="Produtos"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Service Distribution */}
        <Card className="bg-card border-secondary/30">
          <CardHeader>
            <CardTitle className="text-foreground">Distribuição de Serviços</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={serviceDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {serviceDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1a1a1a', 
                    border: '1px solid #D4AF37',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Professional Performance */}
      <Card className="bg-card border-secondary/30">
        <CardHeader>
          <CardTitle className="text-foreground">Produtividade por Profissional</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={professionalPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
              <XAxis dataKey="name" stroke="#a0a0a0" />
              <YAxis stroke="#a0a0a0" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1a1a1a', 
                  border: '1px solid #D4AF37',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey="atendimentos" fill="#FFD700" name="Atendimentos" />
              <Bar dataKey="receita" fill="#D4AF37" name="Receita (R$)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Recent Appointments */}
      <Card className="bg-card border-secondary/30">
        <CardHeader>
          <CardTitle className="text-foreground">Agendamentos de Hoje</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentAppointments.map(appointment => (
              <div 
                key={appointment.id}
                className="flex items-center justify-between p-4 bg-muted rounded-lg border border-secondary/20 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-foreground">{appointment.client}</p>
                    <p className="text-sm text-muted-foreground">{appointment.service}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Profissional</p>
                    <p className="text-foreground">{appointment.professional}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Horário</p>
                    <p className="text-foreground">{appointment.time}</p>
                  </div>
                  <div>
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      appointment.status === 'confirmado' 
                        ? 'bg-green-500/20 text-green-500 border border-green-500/30' 
                        : 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30'
                    }`}>
                      {appointment.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
