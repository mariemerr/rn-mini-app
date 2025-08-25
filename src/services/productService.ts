import { apiClient } from './apiClient';
import { Product, ProductsResponse } from '../types';

class ProductService {
  async getProducts(skip: number = 0, limit: number = 20): Promise<ProductsResponse> {
    const response = await apiClient.get<ProductsResponse>(`/products?limit=${limit}&skip=${skip}`);
    return response.data;
  }

  async getProductById(id: number): Promise<Product> {
    const response = await apiClient.get<Product>(`/products/${id}`);
    return response.data;
  }

  async updateProduct(id: number, data: Partial<Product>): Promise<Product> {
    const response = await apiClient.patch<Product>(`/products/${id}`, data);
    return response.data;
  }

  async searchProducts(query: string, skip: number = 0, limit: number = 20): Promise<ProductsResponse> {
    const response = await apiClient.get<ProductsResponse>(`/products/search?q=${query}&limit=${limit}&skip=${skip}`);
    return response.data;
  }
}

export const productService = new ProductService();
