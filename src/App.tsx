import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, createContext, useContext } from 'react';
import { Toaster } from './components/ui/sonner';
import HomePage from './components/home/HomePage';
import LoginPage from './components/auth/LoginPage';
import SignupPage from './components/auth/SignupPage';
import AdminDashboard from './components/admin/AdminDashboard';
import ProfessionalDashboard from './components/professional/ProfessionalDashboard';
import ClientDashboard from './components/client/ClientDashboard';
import WhatsAppAssistant from './components/assistant/WhatsAppAssistant';

export type UserRole = 'admin' | 'professional' | 'client' | null;

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface AppContextType {
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  isAuthenticated: boolean;
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

function App() {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(i => i.id === item.id);
      if (existingItem) {
        return prevCart.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === id ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const contextValue: AppContextType = {
    userRole,
    setUserRole,
    isAuthenticated: userRole !== null,
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };

  return (
    <AppContext.Provider value={contextValue}>
      <BrowserRouter>
        <div className="min-h-screen bg-background">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route 
              path="/login" 
              element={<LoginPage onLogin={setUserRole} />} 
            />
            <Route 
              path="/signup" 
              element={<SignupPage />} 
            />
            <Route 
              path="/client/*" 
              element={
                userRole === 'client' ? 
                  <ClientDashboard onLogout={() => setUserRole(null)} /> : 
                  <Navigate to="/login" />
              } 
            />
            <Route 
              path="/admin/*" 
              element={
                userRole === 'admin' ? 
                  <AdminDashboard onLogout={() => setUserRole(null)} /> : 
                  <Navigate to="/login" />
              } 
            />
            <Route 
              path="/professional/*" 
              element={
                userRole === 'professional' ? 
                  <ProfessionalDashboard onLogout={() => setUserRole(null)} /> : 
                  <Navigate to="/login" />
              } 
            />
          </Routes>
          <WhatsAppAssistant />
          <Toaster position="top-right" />
        </div>
      </BrowserRouter>
    </AppContext.Provider>
  );
}

export default App;
