export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'customer' | 'admin';
  isActive: boolean;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stockQuantity: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  quantity: number;
  price: number;
  product: Product;
}

export interface Order {
  id: string;
  customerId: string;
  items: OrderItem[];
  status: 'pending' | 'in_progress' | 'completed';
  total: number;
  shippingAddress: string;
  billingAddress: string;
  createdAt: string;
  updatedAt: string;
  customer?: User;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isImpersonating: boolean;
  originalUser: User | null;
}

export interface DashboardStats {
  totalProducts: number;
  totalCustomers: number;
  totalOrders: number;
  ordersByStatus: {
    pending: number;
    in_progress: number;
    completed: number;
  };
}

export interface BrandingSettings {
  logo: string;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  customHtml: string;
}