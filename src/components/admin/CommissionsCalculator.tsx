import { useState } from 'react';
import { DollarSign, Calendar, TrendingUp, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner@2.0.3';

interface ProfessionalCommission {
  id: number;
  name: string;
  avatar: string;
  servicesCount: number;
  servicesRevenue: number;
  productsRevenue: number;
  commissionRate: number;
  totalCommission: number;
}

const currentMonthData: ProfessionalCommission[] = [
  {
    id: 1,
    name: 'Wilson Gonçalves',
    avatar: 'WG',
    servicesCount: 85,
    servicesRevenue: 10200,
    productsRevenue: 2300,
    commissionRate: 50,
    totalCommission: 6250,
  },
  {
    id: 2,
    name: 'Ana Silva',
    avatar: 'AS',
    servicesCount: 72,
    servicesRevenue: 8640,
    productsRevenue: 1160,
    commissionRate: 45,
    totalCommission: 4410,
  },
  {
    id: 3,
    name: 'Carlos Santos',
    avatar: 'CS',
    servicesCount: 65,
    servicesRevenue: 6890,
    productsRevenue: 1310,
    commissionRate: 40,
    totalCommission: 3280,
  },
  {
    id: 4,
    name: 'Marina Costa',
    avatar: 'MC',
    servicesCount: 58,
    servicesRevenue: 6380,
    productsRevenue: 1220,
    commissionRate: 40,
    totalCommission: 3040,
  },
];

export default function CommissionsCalculator() {
  const [selectedPeriod, setSelectedPeriod] = useState('current');
  const [professionals] = useState<ProfessionalCommission[]>(currentMonthData);

  const totalRevenue = professionals.reduce((sum, p) => sum + p.servicesRevenue + p.productsRevenue, 0);
  const totalCommissions = professionals.reduce((sum, p) => sum + p.totalCommission, 0);
  const totalServices = professionals.reduce((sum, p) => sum + p.servicesCount, 0);

  const handleExport = () => {
    toast.success('Relatório de comissões exportado com sucesso!');
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-primary mb-2">Cálculo de Comissões</h1>
          <p className="text-muted-foreground">Gestão financeira dos profissionais</p>
        </div>
        <div className="flex items-center gap-4">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-48 bg-input border-secondary/30">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current">Mês Atual (Dez/25)</SelectItem>
              <SelectItem value="previous">Mês Anterior (Nov/25)</SelectItem>
              <SelectItem value="quarter">Trimestre Atual</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            onClick={handleExport}
            className="bg-primary text-black hover:bg-secondary"
          >
            <Download className="w-4 h-4 mr-2" />
            Exportar Relatório
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Receita Total</CardTitle>
            <DollarSign className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-primary">R$ {totalRevenue.toLocaleString('pt-BR')}</div>
            <p className="text-xs text-muted-foreground mt-1">Serviços + Produtos</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total Comissões</CardTitle>
            <TrendingUp className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-primary">R$ {totalCommissions.toLocaleString('pt-BR')}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {((totalCommissions / totalRevenue) * 100).toFixed(1)}% da receita
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Lucro Líquido</CardTitle>
            <DollarSign className="w-5 h-5 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-green-500">R$ {(totalRevenue - totalCommissions).toLocaleString('pt-BR')}</div>
            <p className="text-xs text-muted-foreground mt-1">Após comissões</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Atendimentos</CardTitle>
            <Calendar className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-primary">{totalServices}</div>
            <p className="text-xs text-muted-foreground mt-1">Total no período</p>
          </CardContent>
        </Card>
      </div>

      {/* Professionals Commission Table */}
      <Card className="bg-card border-secondary/30">
        <CardHeader>
          <CardTitle className="text-foreground">Detalhamento por Profissional</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-secondary/30 hover:bg-muted/50">
                  <TableHead className="text-secondary">Profissional</TableHead>
                  <TableHead className="text-secondary text-center">Atendimentos</TableHead>
                  <TableHead className="text-secondary text-right">Receita Serviços</TableHead>
                  <TableHead className="text-secondary text-right">Receita Produtos</TableHead>
                  <TableHead className="text-secondary text-right">Receita Total</TableHead>
                  <TableHead className="text-secondary text-center">Taxa Comissão</TableHead>
                  <TableHead className="text-secondary text-right">Valor Comissão</TableHead>
                  <TableHead className="text-secondary text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {professionals.map(professional => {
                  const totalProfessionalRevenue = professional.servicesRevenue + professional.productsRevenue;
                  
                  return (
                    <TableRow key={professional.id} className="border-secondary/30 hover:bg-muted/50">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-black">
                            {professional.avatar}
                          </div>
                          <span className="text-foreground">{professional.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center text-foreground">{professional.servicesCount}</TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        R$ {professional.servicesRevenue.toLocaleString('pt-BR')}
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        R$ {professional.productsRevenue.toLocaleString('pt-BR')}
                      </TableCell>
                      <TableCell className="text-right text-foreground">
                        R$ {totalProfessionalRevenue.toLocaleString('pt-BR')}
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className="bg-secondary/20 text-secondary border-secondary/30">
                          {professional.commissionRate}%
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className="text-xl text-primary">
                          R$ {professional.totalCommission.toLocaleString('pt-BR')}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className="bg-green-500/20 text-green-500 border-green-500/30">
                          A Pagar
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Commission Details Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {professionals.map(professional => (
          <Card key={professional.id} className="bg-gradient-to-br from-card to-muted border-secondary/30">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-black">
                  {professional.avatar}
                </div>
                <div>
                  <CardTitle className="text-base text-foreground">{professional.name}</CardTitle>
                  <p className="text-xs text-muted-foreground">{professional.servicesCount} atendimentos</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Receita Total:</span>
                  <span className="text-foreground">
                    R$ {(professional.servicesRevenue + professional.productsRevenue).toLocaleString('pt-BR')}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Taxa:</span>
                  <span className="text-secondary">{professional.commissionRate}%</span>
                </div>
                <div className="border-t border-secondary/30 pt-2 mt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Comissão:</span>
                    <span className="text-xl text-primary">
                      R$ {professional.totalCommission.toLocaleString('pt-BR')}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Payment Note */}
      <Card className="bg-primary/10 border-primary/30">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Calendar className="w-6 h-6 text-primary mt-1" />
            <div>
              <h3 className="text-lg text-primary mb-2">Próximo Pagamento</h3>
              <p className="text-foreground mb-2">
                As comissões referentes ao período atual serão pagas no dia <strong>05 de Janeiro de 2025</strong>.
              </p>
              <p className="text-sm text-muted-foreground">
                Lembre-se de fazer a conferência dos valores antes da data de pagamento.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
