import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  DollarSign, 
  Megaphone, 
  Home, 
  Scissors,
  Users,
  Calendar,
  TrendingUp,
  ShoppingBag
} from 'lucide-react';
import { Button } from '../ui/button';
import DashboardOverview from './DashboardOverview';
import InventoryManagement from './InventoryManagement';
import CommissionsCalculator from './CommissionsCalculator';
import MarketingModule from './MarketingModule';

interface AdminDashboardProps {
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const location = useLocation();
  const navigate = useNavigate();
  
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: Package, label: 'Estoque', path: '/admin/inventory' },
    { icon: DollarSign, label: 'Comissões', path: '/admin/commissions' },
    { icon: Megaphone, label: 'Marketing', path: '/admin/marketing' },
  ];

  const isActive = (path: string) => {
    if (path === '/admin') {
      return location.pathname === '/admin' || location.pathname === '/admin/';
    }
    return location.pathname.startsWith(path);
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-secondary/30 flex flex-col">
        <div className="p-6 border-b border-secondary/30">
          <div className="flex items-center gap-3 mb-2">
            <Scissors className="w-8 h-8 text-primary" />
            <span className="font-display text-2xl text-primary">Wilson Hair</span>
          </div>
          <p className="text-sm text-muted-foreground">Painel Administrativo</p>
        </div>

        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {menuItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={isActive(item.path) ? 'default' : 'ghost'}
                  className={`w-full justify-start ${
                    isActive(item.path) 
                      ? 'bg-primary text-black hover:bg-secondary' 
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.label}
                </Button>
              </Link>
            ))}
          </div>
        </nav>

        <div className="p-4 border-t border-secondary/30">
          <div className="bg-muted rounded-lg p-4 mb-4">
            <p className="text-xs text-muted-foreground mb-1">Proprietário</p>
            <p className="text-sm text-foreground">Wilson Gonçalves de Oliveira</p>
            <p className="text-xs text-muted-foreground mt-2">
              Generalíssimo Deodoro, 1332, Nazaré
            </p>
          </div>
          <Button
            variant="outline"
            onClick={handleBackToHome}
            className="w-full border-secondary text-foreground hover:bg-secondary hover:text-black"
          >
            <Home className="w-4 h-4 mr-2" />
            Voltar para Home
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <Routes>
            <Route path="/" element={<DashboardOverview />} />
            <Route path="/inventory" element={<InventoryManagement />} />
            <Route path="/commissions" element={<CommissionsCalculator />} />
            <Route path="/marketing" element={<MarketingModule />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}