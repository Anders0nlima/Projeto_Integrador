import { Package, TruckIcon, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';

const orders = [
  {
    id: '001',
    date: '18/12/2025',
    items: [
      { name: 'Shampoo Premium Gold', quantity: 1, price: 89.90 },
      { name: 'Condicionador Luxury', quantity: 1, price: 79.90 }
    ],
    total: 169.80,
    status: 'entregue'
  },
  {
    id: '002',
    date: '10/12/2025',
    items: [
      { name: 'Máscara Hidratação Profunda', quantity: 2, price: 129.90 }
    ],
    total: 259.80,
    status: 'a-caminho'
  }
];

export default function MyOrders() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl text-primary mb-2">Meus Pedidos</h1>
        <p className="text-muted-foreground">Acompanhe suas compras</p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total de Pedidos</CardTitle>
            <Package className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-primary">{orders.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Compras realizadas</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Em Andamento</CardTitle>
            <TruckIcon className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-primary">
              {orders.filter(o => o.status !== 'entregue').length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">A caminho</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total Gasto</CardTitle>
            <CheckCircle className="w-5 h-5 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-green-500">
              R$ {orders.reduce((sum, o) => sum + o.total, 0).toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Em produtos</p>
          </CardContent>
        </Card>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {orders.map(order => (
          <Card key={order.id} className="bg-card border-secondary/30">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg text-foreground mb-1">Pedido #{order.id}</h3>
                  <p className="text-sm text-muted-foreground">Realizado em {order.date}</p>
                </div>
                {order.status === 'entregue' ? (
                  <Badge className="bg-green-500/20 text-green-500 border-green-500/30">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Entregue
                  </Badge>
                ) : (
                  <Badge className="bg-primary/20 text-primary border-primary/30">
                    <TruckIcon className="w-3 h-3 mr-1" />
                    A caminho
                  </Badge>
                )}
              </div>

              <div className="space-y-2 mb-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-foreground">
                      {item.quantity}x {item.name}
                    </span>
                    <span className="text-muted-foreground">
                      R$ {(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-secondary/30 pt-4 flex justify-between items-center">
                <span className="text-muted-foreground">Total do Pedido</span>
                <span className="text-2xl text-primary">R$ {order.total.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
