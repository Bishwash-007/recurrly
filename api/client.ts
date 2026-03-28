import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import * as SecureStore from 'expo-secure-store';
import { ApiError } from '../types';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5500/api/v1';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      async (config: InternalAxiosRequestConfig) => {
        const token = await SecureStore.getItemAsync('auth_token');
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError<ApiError>) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

        // Handle 401 Unauthorized
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          await SecureStore.deleteItemAsync('auth_token');
          // You can trigger a logout action here or redirect to login
        }

        // Handle 429 Too Many Requests
        if (error.response?.status === 429) {
          console.warn('Rate limit exceeded. Please try again later.');
        }

        return Promise.reject(this.handleError(error));
      }
    );
  }

  private handleError(error: AxiosError<ApiError>): Error {
    if (error.response?.data?.message) {
      return new Error(error.response.data.message);
    }
    if (error.message === 'Network Error') {
      return new Error('Network error. Please check your connection.');
    }
    return new Error(error.message || 'Something went wrong');
  }

  get instance(): AxiosInstance {
    return this.client;
  }

  // Helper method to set auth token
  async setAuthToken(token: string): Promise<void> {
    await SecureStore.setItemAsync('auth_token', token);
  }

  // Helper method to remove auth token
  async removeAuthToken(): Promise<void> {
    await SecureStore.deleteItemAsync('auth_token');
  }

  // Helper method to get auth token
  async getAuthToken(): Promise<string | null> {
    return await SecureStore.getItemAsync('auth_token');
  }
}

export const apiClient = new ApiClient();
export default apiClient.instance;
