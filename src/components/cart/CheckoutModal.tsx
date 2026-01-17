import { useState } from 'react';
import { X, CreditCard, Smartphone, Banknote, CheckCircle } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { useAppContext } from '../../App';
import { toast } from 'sonner@2.0.3';

interface CheckoutModalProps {
  onClose: () => void;
}

export default function CheckoutModal({ onClose }: CheckoutModalProps) {
  const { cart, clearCart } = useAppContext();
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 15;
  const total = subtotal + shipping;

  const paymentMethods = [
    {
      id: 'credit',
      name: 'Cartão de Crédito',
      icon: <CreditCard className="w-6 h-6" />,
      description: 'Parcelamento em até 3x sem juros'
    },
    {
      id: 'debit',
      name: 'Cartão de Débito',
      icon: <CreditCard className="w-6 h-6" />,
      description: 'Aprovação imediata'
    },
    {
      id: 'pix',
      name: 'PIX',
      icon: <Smartphone className="w-6 h-6" />,
      description: '5% de desconto no PIX'
    },
    {
      id: 'cash',
      name: 'Dinheiro na Entrega',
      icon: <Banknote className="w-6 h-6" />,
      description: 'Pagamento ao receber'
    }
  ];

  const handleFinalizePurchase = () => {
    if (!selectedPayment) {
      toast.error('Selecione uma forma de pagamento');
      return;
    }
    setShowSuccess(true);
    setTimeout(() => {
      clearCart();
      toast.success('Pedido realizado com sucesso!');
      onClose();
    }, 2000);
  };

  if (showSuccess) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
        <Card className="w-full max-w-md bg-card border-secondary">
          <div className="p-8 text-center">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-500" />
            </div>
            <h2 className="font-display text-3xl text-primary mb-4">Pedido Confirmado!</h2>
            <p className="text-foreground mb-6">
              Seu pedido foi realizado com sucesso. Você receberá um e-mail com os detalhes da compra.
            </p>
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent mx-auto"></div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <Card className="w-full max-w-3xl bg-card border-secondary my-8">
        <div className="p-6 border-b border-secondary/30">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl text-primary">Finalizar Pedido</h2>
            <button 
              onClick={onClose}
              className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Order Summary */}
          <div>
            <h3 className="text-lg text-foreground mb-4">Resumo do Pedido</h3>
            <div className="bg-muted rounded-lg p-4 space-y-3">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-foreground">
                    {item.quantity}x {item.name}
                  </span>
                  <span className="text-primary">R$ {(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="border-t border-secondary/30 pt-3 space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Subtotal</span>
                  <span>R$ {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Entrega</span>
                  <span>R$ {shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl text-primary">
                  <span>Total</span>
                  <span>R$ {total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div>
            <h3 className="text-lg text-foreground mb-4">Endereço de Entrega</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="street">Rua</Label>
                <Input 
                  id="street" 
                  placeholder="Rua Example" 
                  className="bg-input border-secondary/30"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="number">Número</Label>
                <Input 
                  id="number" 
                  placeholder="123" 
                  className="bg-input border-secondary/30"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="neighborhood">Bairro</Label>
                <Input 
                  id="neighborhood" 
                  placeholder="Centro" 
                  className="bg-input border-secondary/30"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">Cidade</Label>
                <Input 
                  id="city" 
                  placeholder="São Paulo" 
                  className="bg-input border-secondary/30"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 className="text-lg text-foreground mb-4">Forma de Pagamento</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {paymentMethods.map(method => (
                <div
                  key={method.id}
                  onClick={() => setSelectedPayment(method.id)}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedPayment === method.id 
                      ? 'border-primary bg-primary/10' 
                      : 'border-secondary/30 hover:border-secondary'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`${selectedPayment === method.id ? 'text-primary' : 'text-muted-foreground'}`}>
                      {method.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-foreground mb-1">{method.name}</h4>
                      <p className="text-xs text-muted-foreground">{method.description}</p>
                    </div>
                    {selectedPayment === method.id && (
                      <CheckCircle className="w-5 h-5 text-primary" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PIX Discount Notice */}
          {selectedPayment === 'pix' && (
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
              <p className="text-green-500">
                🎉 Você ganhou 5% de desconto! Total com desconto: R$ {(total * 0.95).toFixed(2)}
              </p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-secondary/30">
          <Button
            onClick={handleFinalizePurchase}
            className="w-full bg-primary text-black hover:bg-secondary"
            disabled={!selectedPayment}
          >
            Confirmar Pedido - R$ {selectedPayment === 'pix' ? (total * 0.95).toFixed(2) : total.toFixed(2)}
          </Button>
        </div>
      </Card>
    </div>
  );
}
