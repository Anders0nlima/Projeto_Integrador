import axios, { AxiosInstance, AxiosError } from 'axios';

// Base URL do backend FastAPI
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// Configuração da instância do Axios
const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token JWT nas requisições
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratamento de erros
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expirado ou inválido
      localStorage.removeItem('access_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ========================
// AUTH SERVICES
// ========================

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone: string;
  role?: 'client' | 'professional' | 'admin';
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: {
    id: number;
    name: string;
    email: string;
    role: string;
  };
}

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', credentials);
    if (response.data.access_token) {
      localStorage.setItem('access_token', response.data.access_token);
    }
    return response.data;
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', data);
    if (response.data.access_token) {
      localStorage.setItem('access_token', response.data.access_token);
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('access_token');
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// ========================
// APPOINTMENTS SERVICES
// ========================

export interface Appointment {
  id?: number;
  client_id: number;
  professional_id: number;
  service_id: number;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  created_at?: string;
}

export const appointmentsService = {
  getAll: async () => {
    const response = await api.get('/appointments');
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get(`/appointments/${id}`);
    return response.data;
  },

  create: async (data: Appointment) => {
    const response = await api.post('/appointments', data);
    return response.data;
  },

  update: async (id: number, data: Partial<Appointment>) => {
    const response = await api.put(`/appointments/${id}`, data);
    return response.data;
  },

  cancel: async (id: number) => {
    const response = await api.patch(`/appointments/${id}/cancel`);
    return response.data;
  },

  getByClient: async (clientId: number) => {
    const response = await api.get(`/appointments/client/${clientId}`);
    return response.data;
  },

  getByProfessional: async (professionalId: number) => {
    const response = await api.get(`/appointments/professional/${professionalId}`);
    return response.data;
  },
};

// ========================
// PRODUCTS SERVICES
// ========================

export interface Product {
  id?: number;
  name: string;
  description: string;
  category: string;
  price: number;
  cost?: number;
  stock: number;
  min_stock?: number;
  image_url?: string;
  is_active?: boolean;
}

export const productsService = {
  getAll: async () => {
    const response = await api.get('/products');
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  create: async (data: Product) => {
    const response = await api.post('/products', data);
    return response.data;
  },

  update: async (id: number, data: Partial<Product>) => {
    const response = await api.put(`/products/${id}`, data);
    return response.data;
  },

  updateStock: async (id: number, quantity: number) => {
    const response = await api.patch(`/products/${id}/stock`, { quantity });
    return response.data;
  },
};

// ========================
// SERVICES (Serviços do Salão)
// ========================

export interface Service {
  id?: number;
  name: string;
  description: string;
  duration: number; // em minutos
  price: number;
  category: string;
  is_active?: boolean;
}

export const servicesService = {
  getAll: async () => {
    const response = await api.get('/services');
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get(`/services/${id}`);
    return response.data;
  },
};

// ========================
// ORDERS SERVICES
// ========================

export interface OrderItem {
  product_id: number;
  quantity: number;
  price: number;
}

export interface Order {
  id?: number;
  client_id: number;
  items: OrderItem[];
  total: number;
  payment_method: string;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  shipping_address?: string;
  created_at?: string;
}

export const ordersService = {
  create: async (data: Order) => {
    const response = await api.post('/orders', data);
    return response.data;
  },

  getByClient: async (clientId: number) => {
    const response = await api.get(`/orders/client/${clientId}`);
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },
};

// ========================
// ADMIN DASHBOARD SERVICES
// ========================

export const adminService = {
  getDashboardStats: async () => {
    const response = await api.get('/admin/dashboard');
    return response.data;
  },

  getRevenueData: async (period: 'week' | 'month' | 'year') => {
    const response = await api.get(`/admin/revenue?period=${period}`);
    return response.data;
  },

  getInventoryAlerts: async () => {
    const response = await api.get('/admin/inventory/alerts');
    return response.data;
  },

  calculateCommissions: async (professionalId: number, period: string) => {
    const response = await api.get(`/admin/commissions/${professionalId}?period=${period}`);
    return response.data;
  },
};

// ========================
// PROFESSIONALS SERVICES
// ========================

export const professionalsService = {
  getAll: async () => {
    const response = await api.get('/professionals');
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get(`/professionals/${id}`);
    return response.data;
  },

  getSchedule: async (id: number, date: string) => {
    const response = await api.get(`/professionals/${id}/schedule?date=${date}`);
    return response.data;
  },
};

export default api;
