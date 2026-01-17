import { User, Mail, Phone, MapPin, Edit } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { toast } from 'sonner@2.0.3';

export default function MyProfile() {
  const handleSaveProfile = () => {
    toast.success('Perfil atualizado com sucesso!');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl text-primary mb-2">Meu Perfil</h1>
        <p className="text-muted-foreground">Gerencie suas informações pessoais</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="md:col-span-1 bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mb-4">
                <User className="w-12 h-12 text-black" />
              </div>
              <h3 className="text-xl text-foreground mb-1">Maria Santos</h3>
              <p className="text-sm text-muted-foreground mb-4">Cliente desde 2024</p>
              <div className="w-full space-y-2 text-left">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">maria@exemplo.com</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">(11) 98765-1234</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Edit Form */}
        <Card className="md:col-span-2 bg-card border-secondary/30">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <Edit className="w-5 h-5 text-primary" />
              Editar Informações
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleSaveProfile(); }}>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome Completo</Label>
                  <Input
                    id="name"
                    defaultValue="Maria Santos"
                    className="bg-input border-secondary/30"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue="maria@exemplo.com"
                    className="bg-input border-secondary/30"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    defaultValue="(11) 98765-1234"
                    className="bg-input border-secondary/30"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="birth">Data de Nascimento</Label>
                  <Input
                    id="birth"
                    type="date"
                    defaultValue="1990-05-15"
                    className="bg-input border-secondary/30"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Endereço Completo</Label>
                <Input
                  id="address"
                  defaultValue="Rua das Flores, 123, Centro"
                  className="bg-input border-secondary/30"
                />
              </div>

              <Button type="submit" className="w-full bg-primary text-black hover:bg-secondary">
                Salvar Alterações
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Preferences */}
      <Card className="bg-card border-secondary/30">
        <CardHeader>
          <CardTitle className="text-foreground">Preferências de Comunicação</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <h4 className="text-foreground mb-1">Notificações por E-mail</h4>
                <p className="text-sm text-muted-foreground">Receba confirmações e lembretes por e-mail</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <h4 className="text-foreground mb-1">Notificações por WhatsApp</h4>
                <p className="text-sm text-muted-foreground">Receba atualizações via WhatsApp</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <h4 className="text-foreground mb-1">Promoções e Ofertas</h4>
                <p className="text-sm text-muted-foreground">Receba cupons e ofertas exclusivas</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
