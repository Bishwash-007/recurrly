import { apiClient, authApi, userApi } from '../api';
import { SignUpRequest, UserCredentials, User } from '../types';

export interface AuthResult {
  success: boolean;
  user?: User;
  error?: string;
}

class AuthService {
  async signUp(data: SignUpRequest): Promise<AuthResult> {
    try {
      const response = await authApi.signUp(data);

      if (response.success && response.data.token) {
        await apiClient.setAuthToken(response.data.token);
        return {
          success: true,
          user: response.data.user,
        };
      }

      return {
        success: false,
        error: response.message || 'Sign up failed',
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Sign up failed',
      };
    }
  }

  async signIn(credentials: UserCredentials): Promise<AuthResult> {
    try {
      const response = await authApi.signIn(credentials);

      if (response.success && response.data.token) {
        await apiClient.setAuthToken(response.data.token);
        return {
          success: true,
          user: response.data.user,
        };
      }

      return {
        success: false,
        error: response.message || 'Sign in failed',
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Sign in failed',
      };
    }
  }

  async signOut(): Promise<{ success: boolean; error?: string }> {
    try {
      await authApi.signOut();
      await apiClient.removeAuthToken();
      return { success: true };
    } catch (error) {
      // Still remove token even if API call fails
      await apiClient.removeAuthToken();
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Sign out failed',
      };
    }
  }

  async getCurrentUser(userId: string): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      const response = await userApi.getUserById(userId);

      if (response.success) {
        return {
          success: true,
          user: response.data,
        };
      }

      return {
        success: false,
        error: response.message || 'Failed to get user',
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get user',
      };
    }
  }

  async updateUser(userId: string, data: { name?: string; email?: string }): Promise<AuthResult> {
    try {
      const response = await userApi.updateUser(userId, data);

      if (response.success) {
        return {
          success: true,
          user: response.data,
        };
      }

      return {
        success: false,
        error: response.message || 'Failed to update user',
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to update user',
      };
    }
  }

  async isAuthenticated(): Promise<boolean> {
    const token = await apiClient.getAuthToken();
    return !!token;
  }

  async getToken(): Promise<string | null> {
    return await apiClient.getAuthToken();
  }
}

export const authService = new AuthService();
