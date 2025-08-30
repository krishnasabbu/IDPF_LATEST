import { User, Product, API, Client } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'client@demo.com',
    name: 'John Client',
    role: 'client',
    token: 'mock_token_client_123',
  },
  {
    id: '2',
    email: 'dev@demo.com',
    name: 'Sarah Developer',
    role: 'developer',
    token: 'mock_token_dev_456',
  },
];

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'E-commerce API',
    description: 'Complete API suite for online retail operations including product catalog, orders, and payments.',
    createdAt: '2024-01-15T10:00:00Z',
    createdBy: '2',
  },
  {
    id: '2',
    name: 'User Management',
    description: 'Authentication and user profile management system with role-based access control.',
    createdAt: '2024-01-16T14:30:00Z',
    createdBy: '2',
  },
  {
    id: '3',
    name: 'Analytics Dashboard',
    description: 'Real-time analytics and reporting API for business intelligence and metrics tracking.',
    createdAt: '2024-01-17T09:15:00Z',
    createdBy: '2',
  },
];

export const mockAPIs: API[] = [
  {
    id: '1',
    productId: '1',
    name: 'Get Products',
    method: 'GET',
    endpoint: '/api/products',
    description: 'Retrieve all products with pagination and filtering options',
    headers: { 'Content-Type': 'application/json' },
    parameters: { 'page': '1', 'limit': '10', 'category': '' },
    responseExample: JSON.stringify({
      success: true,
      data: {
        products: [
          { id: 1, name: 'iPhone 15', price: 999, category: 'Electronics' },
          { id: 2, name: 'Samsung TV', price: 799, category: 'Electronics' }
        ],
        pagination: { page: 1, limit: 10, total: 150 }
      }
    }, null, 2),
    createdAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    productId: '1',
    name: 'Create Order',
    method: 'POST',
    endpoint: '/api/orders',
    description: 'Create a new order with items and customer information',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer <token>' },
    parameters: {},
    requestBody: JSON.stringify({
      customer_id: 123,
      items: [
        { product_id: 1, quantity: 2, price: 999 },
        { product_id: 2, quantity: 1, price: 799 }
      ],
      shipping_address: {
        street: '123 Main St',
        city: 'New York',
        zip: '10001'
      }
    }, null, 2),
    responseExample: JSON.stringify({
      success: true,
      data: {
        order_id: 'ORD-2024-001',
        status: 'pending',
        total_amount: 2797,
        estimated_delivery: '2024-01-25'
      }
    }, null, 2),
    createdAt: '2024-01-15T11:00:00Z',
  },
  {
    id: '3',
    productId: '2',
    name: 'User Login',
    method: 'POST',
    endpoint: '/api/auth/login',
    description: 'Authenticate user credentials and return access token',
    headers: { 'Content-Type': 'application/json' },
    parameters: {},
    requestBody: JSON.stringify({
      email: 'user@example.com',
      password: 'secure_password'
    }, null, 2),
    responseExample: JSON.stringify({
      success: true,
      data: {
        user: {
          id: 123,
          name: 'John Doe',
          email: 'user@example.com',
          role: 'customer'
        },
        tokens: {
          access_token: 'jwt_access_token_here',
          refresh_token: 'jwt_refresh_token_here',
          expires_in: 3600
        }
      }
    }, null, 2),
    createdAt: '2024-01-16T15:00:00Z',
  },
  {
    id: '4',
    productId: '3',
    name: 'Get Analytics',
    method: 'GET',
    endpoint: '/api/analytics/dashboard',
    description: 'Retrieve dashboard analytics including sales, users, and performance metrics',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer <token>' },
    parameters: { 'period': '30d', 'metrics': 'sales,users,revenue' },
    responseExample: JSON.stringify({
      success: true,
      data: {
        period: '30d',
        metrics: {
          total_sales: 15420,
          total_users: 1250,
          total_revenue: 245000,
          conversion_rate: 3.2
        },
        charts: {
          daily_sales: [120, 135, 98, 156, 189, 167, 201],
          user_growth: [1180, 1195, 1210, 1225, 1240, 1250]
        }
      }
    }, null, 2),
    createdAt: '2024-01-17T10:00:00Z',
  },
];

export const mockClients: Client[] = [
  {
    id: '1',
    email: 'client@demo.com',
    name: 'John Client',
    assignedProducts: ['1', '2'],
    createdAt: '2024-01-15T08:00:00Z',
  },
  {
    id: '101',
    email: 'acme@company.com',
    name: 'Acme Corporation',
    assignedProducts: ['1', '3'],
    createdAt: '2024-01-16T09:30:00Z',
  },
  {
    id: '102',
    email: 'techstart@startup.io',
    name: 'TechStart Inc',
    assignedProducts: ['2'],
    createdAt: '2024-01-17T11:45:00Z',
  },
];

// Mock API functions
export const mockLogin = (email: string, password: string, role: 'client' | 'developer') => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = mockUsers.find(u => u.email === email && u.role === role);
      if (user && password === 'demo123') {
        resolve({ success: true, user });
      } else {
        reject({ error: 'Invalid credentials' });
      }
    }, 500);
  });
};

export const mockExecuteAPI = (apiId: string) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const api = mockAPIs.find(a => a.id === apiId);
      if (api) {
        resolve({
          success: true,
          response: {
            status: 200,
            statusText: 'OK',
            data: JSON.parse(api.responseExample),
            headers: { 'Content-Type': 'application/json' },
            executedAt: new Date().toISOString(),
          }
        });
      }
    }, 1000);
  });
};