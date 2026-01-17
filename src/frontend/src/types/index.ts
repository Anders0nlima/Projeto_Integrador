// User Types
export type UserRole = 'admin' | 'professional' | 'client' | null;

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  created_at?: string;
}

// Appointment Types
export interface Appointment {
  id: number;
  client_id: number;
  client_name?: string;
  professional_id: number;
  professional_name?: string;
  service_id: number;
  service_name?: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  created_at?: string;
}

// Product Types
export interface Product {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  cost?: number;
  stock: number;
  min_stock?: number;
  image_url?: string;
  is_active: boolean;
}

// Cart Types
export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
}

// Service Types
export interface Service {
  id: number;
  name: string;
  description: string;
  duration: number;
  price: number;
  category: string;
  is_active: boolean;
}

// Order Types
export interface OrderItem {
  product_id: number;
  product_name?: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  client_id: number;
  items: OrderItem[];
  total: number;
  payment_method: string;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  shipping_address?: string;
  created_at: string;
}

// Dashboard Stats Types
export interface DashboardStats {
  total_revenue: number;
  total_appointments: number;
  total_products_sold: number;
  active_clients: number;
  revenue_growth: number;
  appointments_growth: number;
}

// App Context Types
export interface AppContextType {
  isAuthenticated: boolean;
  userRole: UserRole;
  user: User | null;
  cart: CartItem[];
  setUserRole: (role: UserRole) => void;
  setUser: (user: User | null) => void;
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}
