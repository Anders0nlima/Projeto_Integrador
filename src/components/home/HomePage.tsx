import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Scissors, MapPin, Phone, Mail, Instagram, Facebook, ShoppingCart } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import BookingFlow from '../booking/BookingFlow';
import ProductCatalog from '../products/ProductCatalog';
import CartDrawer from '../cart/CartDrawer';
import AuthRequiredModal from '../auth/AuthRequiredModal';
import UserProfileMenu from '../ui/UserProfileMenu';
import { useAppContext } from '../../App';

export default function HomePage() {
  const [showBooking, setShowBooking] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const { isAuthenticated, cart, userRole } = useAppContext();
  const navigate = useNavigate();

  const handleBookingClick = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
    } else {
      setShowBooking(true);
    }
  };

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Get user name based on role (mock data)
  const getUserName = () => {
    switch (userRole) {
      case 'admin':
        return 'Wilson Gonçalves';
      case 'professional':
        return 'Ana Silva';
      case 'client':
        return 'Maria Santos';
      default:
        return '';
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header/Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-secondary/30">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Scissors className="w-8 h-8 text-primary" />
            <span className="font-display text-xl md:text-2xl text-primary">Wilson Hair</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-foreground hover:text-primary transition-colors">Serviços</a>
              <a href="#products" className="text-foreground hover:text-primary transition-colors">Produtos</a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors">Sobre</a>
            </div>
            
            {/* Cart Icon */}
            <button 
              onClick={() => setShowCart(true)}
              className="relative p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <ShoppingCart className="w-6 h-6 text-foreground" />
              {cartItemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-primary text-black">
                  {cartItemCount}
                </Badge>
              )}
            </button>

            {/* User Profile Menu or Login Button */}
            {isAuthenticated && userRole ? (
              <UserProfileMenu userName={getUserName()} userRole={userRole} />
            ) : (
              <Link to="/login">
                <Button variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-black">
                  Entrar
                </Button>
              </Link>
            )}
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1759134155377-4207d89b39ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBoYWlyJTIwc2Fsb24lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjYzMDgzODV8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Wilson Hair Salon"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <div className="mb-6 flex justify-center">
            <div className="flex items-center gap-3 px-6 py-3 bg-black/50 border border-secondary rounded-full">
              <Scissors className="w-6 h-6 text-primary" />
              <span className="font-display text-4xl md:text-5xl text-primary">Wilson Hair</span>
            </div>
          </div>
          <h1 className="font-display text-4xl md:text-6xl mb-6 text-white">
            Excelência e Sofisticação em Cuidados Capilares
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300">
            Transforme seu visual com o melhor da beleza premium
          </p>
          <Button 
            size="lg"
            onClick={handleBookingClick}
            className="bg-primary text-black hover:bg-secondary px-8 py-6 text-lg"
          >
            Agendar Agora
          </Button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-gradient-to-b from-black to-card">
        <div className="container mx-auto max-w-6xl">
          <h2 className="font-display text-3xl md:text-5xl text-center mb-4 text-primary">
            Nossos Serviços Premium
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-12"></div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="group bg-card border border-secondary/30 rounded-lg p-6 hover:border-primary transition-all hover:shadow-lg hover:shadow-primary/20"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  {service.icon}
                </div>
                <h3 className="font-display text-xl mb-3 text-secondary">{service.name}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <p className="text-2xl text-primary">R$ {service.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4 bg-card">
        <div className="container mx-auto max-w-7xl">
          <h2 className="font-display text-3xl md:text-5xl text-center mb-4 text-primary">
            Produtos Exclusivos
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-12"></div>
          <ProductCatalog />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-black">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-5xl mb-6 text-primary">
                Sobre Wilson Hair
              </h2>
              <div className="w-24 h-1 bg-secondary mb-6"></div>
              <p className="text-lg text-gray-300 mb-4">
                Com anos de experiência no mercado de beleza, o Wilson Hair é referência em cuidados capilares premium. 
                Nosso compromisso é oferecer uma experiência única de beleza e bem-estar.
              </p>
              <p className="text-lg text-gray-300 mb-6">
                Sob a direção de <span className="text-primary font-display">Wilson Gonçalves de Oliveira</span>, 
                nossa equipe de profissionais altamente qualificados está pronta para transformar seu visual.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-300">
                  <MapPin className="w-5 h-5 text-secondary" />
                  <span>Generalíssimo Deodoro, 1332, Nazaré</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <Phone className="w-5 h-5 text-secondary" />
                  <span>(11) 98765-4321</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <Mail className="w-5 h-5 text-secondary" />
                  <span>contato@wilsonhair.com</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-lg overflow-hidden border-4 border-secondary">
                <img 
                  src="https://images.unsplash.com/photo-1763048208932-cbe149724374?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoYWlyc3R5bGlzdCUyMHdvcmtpbmd8ZW58MXx8fHwxNzY2MzQ2MjYzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Professional Hairstylist"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-secondary/30 py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Scissors className="w-6 h-6 text-primary" />
                <span className="font-display text-xl text-primary">Wilson Hair</span>
              </div>
              <p className="text-muted-foreground">
                Excelência em beleza e sofisticação desde 2015.
              </p>
            </div>
            <div>
              <h4 className="font-display text-lg mb-4 text-secondary">Horário de Funcionamento</h4>
              <p className="text-muted-foreground">Segunda a Sexta: 9h - 20h</p>
              <p className="text-muted-foreground">Sábado: 9h - 18h</p>
              <p className="text-muted-foreground">Domingo: Fechado</p>
            </div>
            <div>
              <h4 className="font-display text-lg mb-4 text-secondary">Redes Sociais</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors">
                  <Instagram className="w-5 h-5 text-primary" />
                </a>
                <a href="#" className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors">
                  <Facebook className="w-5 h-5 text-primary" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-secondary/30 pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 Wilson Hair. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Booking Modal */}
      {showBooking && (
        <BookingFlow onClose={() => setShowBooking(false)} />
      )}

      {/* Auth Required Modal */}
      {showAuthModal && (
        <AuthRequiredModal onClose={() => setShowAuthModal(false)} />
      )}

      {/* Cart Drawer */}
      {showCart && (
        <CartDrawer onClose={() => setShowCart(false)} />
      )}
    </div>
  );
}

const services = [
  {
    name: 'Corte Premium',
    description: 'Corte personalizado com lavagem e finalização profissional',
    price: '120,00',
    icon: <Scissors className="w-8 h-8 text-primary" />
  },
  {
    name: 'Coloração Exclusiva',
    description: 'Coloração com produtos de alta qualidade e técnicas avançadas',
    price: '280,00',
    icon: <Scissors className="w-8 h-8 text-primary" />
  },
  {
    name: 'Tratamento Capilar',
    description: 'Hidratação profunda e reconstrução capilar premium',
    price: '180,00',
    icon: <Scissors className="w-8 h-8 text-primary" />
  },
  {
    name: 'Alisamento',
    description: 'Técnicas de alisamento com produtos de última geração',
    price: '450,00',
    icon: <Scissors className="w-8 h-8 text-primary" />
  },
  {
    name: 'Penteado Social',
    description: 'Penteados sofisticados para eventos especiais',
    price: '200,00',
    icon: <Scissors className="w-8 h-8 text-primary" />
  },
  {
    name: 'Barba Premium',
    description: 'Modelagem e tratamento completo para barba',
    price: '80,00',
    icon: <Scissors className="w-8 h-8 text-primary" />
  }
];