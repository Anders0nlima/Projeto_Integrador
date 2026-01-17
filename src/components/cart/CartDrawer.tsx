import { X, ShoppingCart, Plus, Minus, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';
import { useAppContext } from '../../App';
import { useState } from 'react';
import CheckoutModal from './CheckoutModal';
import AuthRequiredModal from '../auth/AuthRequiredModal';

interface CartDrawerProps {
  onClose: () => void;
}

export default function CartDrawer({ onClose }: CartDrawerProps) {
  const { cart, updateQuantity, removeFromCart, isAuthenticated } = useAppContext();
  const [showCheckout, setShowCheckout] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 15 : 0;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
    } else {
      setShowCheckout(true);
    }
  };

  if (showCheckout) {
    return <CheckoutModal onClose={() => { setShowCheckout(false); onClose(); }} />;
  }

  if (showAuthModal) {
    return <AuthRequiredModal onClose={() => setShowAuthModal(false)} />;
  }

  return (
    <div className="fixed inset-0 z-50 flex">
      <div 
        className="flex-1 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      <div className="w-full max-w-md bg-card border-l border-secondary/30 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-secondary/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingCart className="w-6 h-6 text-primary" />
              <h2 className="font-display text-2xl text-primary">Carrinho</h2>
            </div>
            <button 
              onClick={onClose}
              className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">Seu carrinho está vazio</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map(item => (
                <div 
                  key={item.id}
                  className="bg-muted rounded-lg p-4 border border-secondary/30"
                >
                  <div className="flex gap-4">
                    <div className="w-20 h-20 bg-card rounded-lg overflow-hidden flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-foreground">{item.name}</h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-destructive hover:text-destructive/80"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xl text-primary mb-2">R$ {item.price.toFixed(2)}</p>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg border border-secondary/30 hover:border-primary flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-4 h-4 text-foreground" />
                        </button>
                        <span className="w-8 text-center text-foreground">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg border border-secondary/30 hover:border-primary flex items-center justify-center transition-colors"
                        >
                          <Plus className="w-4 h-4 text-foreground" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with totals */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-secondary/30 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>R$ {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Entrega</span>
                <span>{shipping === 0 ? 'Grátis' : `R$ ${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-xl text-primary border-t border-secondary/30 pt-2">
                <span>Total</span>
                <span>R$ {total.toFixed(2)}</span>
              </div>
            </div>

            <Button 
              onClick={handleCheckout}
              className="w-full bg-primary text-black hover:bg-secondary"
            >
              Finalizar Pedido
            </Button>

            <button
              onClick={onClose}
              className="w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Continuar Comprando
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
