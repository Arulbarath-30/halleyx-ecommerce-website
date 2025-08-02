import { Product, Order, OrderItem, DashboardStats, BrandingSettings } from '../types';

export const mockProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    price: 199.99,
    stockQuantity: 50,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'prod-2',
    name: 'Smartphone',
    description: 'Latest smartphone with advanced features',
    price: 699.99,
    stockQuantity: 25,
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-02T00:00:00Z'
  },
  {
    id: 'prod-3',
    name: 'Laptop Computer',
    description: 'High-performance laptop for work and gaming',
    price: 1299.99,
    stockQuantity: 15,
    createdAt: '2024-01-03T00:00:00Z',
    updatedAt: '2024-01-03T00:00:00Z'
  },
  {
    id: 'prod-4',
    name: 'Tablet',
    description: 'Lightweight tablet perfect for reading and media',
    price: 299.99,
    stockQuantity: 30,
    createdAt: '2024-01-04T00:00:00Z',
    updatedAt: '2024-01-04T00:00:00Z'
  },
  {
    id: 'prod-5',
    name: 'Smart Watch',
    description: 'Fitness tracking smart watch with health monitoring',
    price: 249.99,
    stockQuantity: 40,
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-05T00:00:00Z'
  }
];

export const mockOrders: Order[] = [
  {
    id: 'order-1',
    customerId: 'customer-1',
    items: [
      {
        id: 'item-1',
        productId: 'prod-1',
        quantity: 1,
        price: 199.99,
        product: mockProducts[0]
      }
    ],
    status: 'completed',
    total: 199.99,
    shippingAddress: '123 Main St, City, State 12345',
    billingAddress: '123 Main St, City, State 12345',
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-12T00:00:00Z'
  },
  {
    id: 'order-2',
    customerId: 'customer-2',
    items: [
      {
        id: 'item-2',
        productId: 'prod-2',
        quantity: 1,
        price: 699.99,
        product: mockProducts[1]
      },
      {
        id: 'item-3',
        productId: 'prod-5',
        quantity: 1,
        price: 249.99,
        product: mockProducts[4]
      }
    ],
    status: 'in_progress',
    total: 949.98,
    shippingAddress: '456 Oak Ave, City, State 67890',
    billingAddress: '456 Oak Ave, City, State 67890',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-16T00:00:00Z'
  }
];

export const mockDashboardStats: DashboardStats = {
  totalProducts: mockProducts.length,
  totalCustomers: 2,
  totalOrders: mockOrders.length,
  ordersByStatus: {
    pending: 0,
    in_progress: 1,
    completed: 1
  }
};

export const mockBrandingSettings: BrandingSettings = {
  logo: '',
  primaryColor: '#3B82F6',
  secondaryColor: '#10B981',
  fontFamily: 'Inter',
  customHtml: '<h2>Welcome to our store!</h2><p>Find the best products at great prices.</p>'
};