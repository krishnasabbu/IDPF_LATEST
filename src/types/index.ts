export interface User {
  id: string;
  email: string;
  name: string;
  role: 'client' | 'developer';
  token: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  createdBy: string;
}

export interface API {
  id: string;
  productId: string;
  name: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  endpoint: string;
  description: string;
  headers: Record<string, string>;
  parameters: Record<string, string>;
  requestBody?: string;
  responseExample: string;
  createdAt: string;
}

export interface Client {
  id: string;
  email: string;
  name: string;
  assignedProducts: string[];
  createdAt: string;
}

export interface ClientProductMapping {
  clientId: string;
  productIds: string[];
}

export interface APIExecutionRequest {
  apiId: string;
  method: string;
  headers: Record<string, string>;
  parameters: Record<string, string>;
  body?: string;
}

export interface APIExecutionResponse {
  status: number;
  statusText: string;
  data: any;
  headers: Record<string, string>;
  executedAt: string;
}