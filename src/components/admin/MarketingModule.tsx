import { useState } from 'react';
import { Send, MessageSquare, Gift, Calendar, Users, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { toast } from 'sonner@2.0.3';

export default function MarketingModule() {
  const [whatsappMessage, setWhatsappMessage] = useState('');
  const [birthdayMessage, setBirthdayMessage] = useState(
    '🎉 Feliz Aniversário! 🎂\n\nO Wilson Hair deseja um dia maravilhoso para você! Como presente, ganhe 20% de desconto em qualquer serviço até o final do mês. 💇‍♀️✨'
  );
  const [couponCode, setCouponCode] = useState('');
  const [couponDiscount, setCouponDiscount] = useState('');
  const [couponExpiry, setCouponExpiry] = useState('');

  const handleSendCampaign = () => {
    toast.success('Campanha enviada com sucesso para 328 clientes!');
    setWhatsappMessage('');
  };

  const handleCreateCoupon = () => {
    toast.success(`Cupom ${couponCode} criado com sucesso!`);
    setCouponCode('');
    setCouponDiscount('');
    setCouponExpiry('');
  };

  const upcomingBirthdays = [
    { id: 1, name: 'Maria Santos', date: '22/12/2025', phone: '(11) 98765-1234' },
    { id: 2, name: 'João Silva', date: '23/12/2025', phone: '(11) 98765-5678' },
    { id: 3, name: 'Ana Costa', date: '24/12/2025', phone: '(11) 98765-9012' },
    { id: 4, name: 'Pedro Lima', date: '25/12/2025', phone: '(11) 98765-3456' },
  ];

  const activeCoupons = [
    { id: 1, code: 'NATAL2025', discount: '25%', used: 12, total: 50, expiry: '31/12/2025' },
    { id: 2, code: 'PRIMEIRAVEZ', discount: '15%', used: 28, total: 100, expiry: '31/01/2026' },
    { id: 3, code: 'INDICACAO', discount: '10%', used: 45, total: 200, expiry: '31/03/2026' },
  ];

  const recentCampaigns = [
    { id: 1, title: 'Promoção de Natal', sent: '15/12/2025', recipients: 328, opened: 245, clicked: 89 },
    { id: 2, title: 'Novos Tratamentos', sent: '01/12/2025', recipients: 328, opened: 198, clicked: 56 },
    { id: 3, title: 'Black Friday', sent: '25/11/2025', recipients: 310, opened: 287, clicked: 142 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl text-primary mb-2">Módulo de Marketing</h1>
        <p className="text-muted-foreground">Campanhas, cupons e comunicação com clientes</p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Clientes Ativos</CardTitle>
            <Users className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-primary">328</div>
            <p className="text-xs text-muted-foreground mt-1">Base de contatos</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Aniversariantes</CardTitle>
            <Calendar className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-primary">{upcomingBirthdays.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Próximos 7 dias</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Cupons Ativos</CardTitle>
            <Gift className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-primary">{activeCoupons.length}</div>
            <p className="text-xs text-muted-foreground mt-1">85 utilizações</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Taxa de Abertura</CardTitle>
            <MessageSquare className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-primary">74%</div>
            <p className="text-xs text-muted-foreground mt-1">Média de campanhas</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="whatsapp" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-muted">
          <TabsTrigger value="whatsapp">WhatsApp</TabsTrigger>
          <TabsTrigger value="birthday">Aniversários</TabsTrigger>
          <TabsTrigger value="coupons">Cupons</TabsTrigger>
        </TabsList>

        {/* WhatsApp Campaigns */}
        <TabsContent value="whatsapp" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="bg-card border-secondary/30">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  Nova Campanha WhatsApp
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="campaign-title" className="text-foreground">Título da Campanha</Label>
                  <Input
                    id="campaign-title"
                    placeholder="Ex: Promoção de Verão"
                    className="bg-input border-secondary/30"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-foreground">Mensagem</Label>
                  <Textarea
                    id="message"
                    rows={6}
                    placeholder="Digite sua mensagem..."
                    value={whatsappMessage}
                    onChange={(e) => setWhatsappMessage(e.target.value)}
                    className="bg-input border-secondary/30 resize-none"
                  />
                  <p className="text-xs text-muted-foreground">{whatsappMessage.length} caracteres</p>
                </div>
                <div className="bg-muted rounded-lg p-4">
                  <p className="text-sm text-foreground mb-2">📱 Será enviado para:</p>
                  <p className="text-xs text-muted-foreground">• 328 clientes cadastrados</p>
                  <p className="text-xs text-muted-foreground">• Com telefone válido</p>
                </div>
                <Button
                  onClick={handleSendCampaign}
                  className="w-full bg-primary text-black hover:bg-secondary"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Enviar Campanha
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card border-secondary/30">
              <CardHeader>
                <CardTitle className="text-foreground">Campanhas Recentes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentCampaigns.map(campaign => (
                    <div key={campaign.id} className="bg-muted rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-foreground">{campaign.title}</h4>
                          <p className="text-xs text-muted-foreground">Enviado em {campaign.sent}</p>
                        </div>
                        <Badge className="bg-green-500/20 text-green-500 border-green-500/30">
                          Enviado
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-sm">
                        <div>
                          <p className="text-muted-foreground text-xs">Enviados</p>
                          <p className="text-foreground">{campaign.recipients}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">Abertos</p>
                          <p className="text-foreground">{campaign.opened}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">Cliques</p>
                          <p className="text-foreground">{campaign.clicked}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Birthday Module */}
        <TabsContent value="birthday" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="bg-card border-secondary/30">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Mensagem de Aniversário
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="birthday-message" className="text-foreground">Template de Mensagem</Label>
                  <Textarea
                    id="birthday-message"
                    rows={8}
                    value={birthdayMessage}
                    onChange={(e) => setBirthdayMessage(e.target.value)}
                    className="bg-input border-secondary/30 resize-none"
                  />
                </div>
                <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                  <p className="text-sm text-foreground">
                    ✨ As mensagens são enviadas automaticamente no dia do aniversário às 9h da manhã.
                  </p>
                </div>
                <Button className="w-full bg-primary text-black hover:bg-secondary">
                  Salvar Template
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card border-secondary/30">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Próximos Aniversariantes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingBirthdays.map(birthday => (
                    <div key={birthday.id} className="bg-muted rounded-lg p-4 flex items-center justify-between">
                      <div>
                        <p className="text-foreground">{birthday.name}</p>
                        <p className="text-sm text-muted-foreground">{birthday.phone}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-primary">{birthday.date}</p>
                        <Badge className="mt-1 bg-primary/20 text-primary border-primary/30">
                          Agendado
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Coupons Module */}
        <TabsContent value="coupons" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="bg-card border-secondary/30">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <Gift className="w-5 h-5 text-primary" />
                  Criar Novo Cupom
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="coupon-code" className="text-foreground">Código do Cupom</Label>
                  <Input
                    id="coupon-code"
                    placeholder="Ex: VERAO2026"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    className="bg-input border-secondary/30"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="discount" className="text-foreground">Desconto (%)</Label>
                    <Input
                      id="discount"
                      type="number"
                      placeholder="20"
                      value={couponDiscount}
                      onChange={(e) => setCouponDiscount(e.target.value)}
                      className="bg-input border-secondary/30"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expiry" className="text-foreground">Validade</Label>
                    <Input
                      id="expiry"
                      type="date"
                      value={couponExpiry}
                      onChange={(e) => setCouponExpiry(e.target.value)}
                      className="bg-input border-secondary/30"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="max-uses" className="text-foreground">Limite de Usos</Label>
                  <Input
                    id="max-uses"
                    type="number"
                    placeholder="100"
                    className="bg-input border-secondary/30"
                  />
                </div>
                <Button
                  onClick={handleCreateCoupon}
                  className="w-full bg-primary text-black hover:bg-secondary"
                >
                  <Gift className="w-4 h-4 mr-2" />
                  Criar Cupom
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card border-secondary/30">
              <CardHeader>
                <CardTitle className="text-foreground">Cupons Ativos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeCoupons.map(coupon => (
                    <div key={coupon.id} className="bg-muted rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-lg text-primary">{coupon.code}</h4>
                          <p className="text-sm text-muted-foreground">Válido até {coupon.expiry}</p>
                        </div>
                        <Badge className="bg-secondary/20 text-secondary border-secondary/30">
                          {coupon.discount}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Utilização</span>
                        <span className="text-foreground">{coupon.used} / {coupon.total}</span>
                      </div>
                      <div className="mt-2 h-2 bg-card rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary"
                          style={{ width: `${(coupon.used / coupon.total) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
