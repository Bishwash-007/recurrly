import { subscriptionApi } from '../api';
import {
  Subscription,
  CreateSubscriptionRequest,
  UpdateSubscriptionRequest,
  UpcomingRenewal,
  SubscriptionStatus,
} from '../types';

export interface SubscriptionResult {
  success: boolean;
  subscription?: Subscription;
  subscriptions?: Subscription[];
  error?: string;
}

export interface UpcomingRenewalsResult {
  success: boolean;
  renewals?: UpcomingRenewal[];
  error?: string;
}

class SubscriptionService {
  async createSubscription(data: CreateSubscriptionRequest): Promise<SubscriptionResult> {
    try {
      const response = await subscriptionApi.createSubscription(data);

      if (response.success) {
        return {
          success: true,
          subscription: response.data,
        };
      }

      return {
        success: false,
        error: response.message || 'Failed to create subscription',
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create subscription',
      };
    }
  }

  async getAllSubscriptions(): Promise<SubscriptionResult> {
    try {
      const response = await subscriptionApi.getAllSubscriptions();

      if (response.success) {
        return {
          success: true,
          subscriptions: response.data,
        };
      }

      return {
        success: false,
        error: response.message || 'Failed to fetch subscriptions',
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch subscriptions',
      };
    }
  }

  async getSubscriptionById(id: string): Promise<SubscriptionResult> {
    try {
      const response = await subscriptionApi.getSubscriptionById(id);

      if (response.success) {
        return {
          success: true,
          subscription: response.data,
        };
      }

      return {
        success: false,
        error: response.message || 'Failed to fetch subscription',
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch subscription',
      };
    }
  }

  async getUserSubscriptions(userId: string): Promise<SubscriptionResult> {
    try {
      const response = await subscriptionApi.getUserSubscriptions(userId);

      if (response.success) {
        return {
          success: true,
          subscriptions: response.data,
        };
      }

      return {
        success: false,
        error: response.message || 'Failed to fetch user subscriptions',
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch user subscriptions',
      };
    }
  }

  async updateSubscription(
    id: string,
    data: UpdateSubscriptionRequest
  ): Promise<SubscriptionResult> {
    try {
      const response = await subscriptionApi.updateSubscription(id, data);

      if (response.success) {
        return {
          success: true,
          subscription: response.data,
        };
      }

      return {
        success: false,
        error: response.message || 'Failed to update subscription',
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to update subscription',
      };
    }
  }

  async cancelSubscription(id: string): Promise<SubscriptionResult> {
    try {
      const response = await subscriptionApi.cancelSubscription(id);

      if (response.success) {
        return {
          success: true,
          subscription: response.data,
        };
      }

      return {
        success: false,
        error: response.message || 'Failed to cancel subscription',
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to cancel subscription',
      };
    }
  }

  async deleteSubscription(id: string): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await subscriptionApi.deleteSubscription(id);

      if (response.success) {
        return { success: true };
      }

      return {
        success: false,
        error: response.message || 'Failed to delete subscription',
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to delete subscription',
      };
    }
  }

  async getUpcomingRenewals(days?: number): Promise<UpcomingRenewalsResult> {
    try {
      const response = await subscriptionApi.getUpcomingRenewals(days);

      if (response.success) {
        return {
          success: true,
          renewals: response.data,
        };
      }

      return {
        success: false,
        error: response.message || 'Failed to fetch upcoming renewals',
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch upcoming renewals',
      };
    }
  }

  // Calculate monthly/weekly/daily cost
  calculateNormalizedCost(price: number, frequency: string): { monthly: number; yearly: number } {
    const prices: Record<string, { monthly: number; yearly: number }> = {
      daily: { monthly: price * 30, yearly: price * 365 },
      weekly: { monthly: price * 4.33, yearly: price * 52 },
      monthly: { monthly: price, yearly: price * 12 },
      yearly: { monthly: price / 12, yearly: price },
    };

    return prices[frequency] || { monthly: price, yearly: price * 12 };
  }

  // Group subscriptions by status
  groupByStatus(subscriptions: Subscription[]): Record<SubscriptionStatus, Subscription[]> {
    return subscriptions.reduce((acc, sub) => {
      if (!acc[sub.status]) {
        acc[sub.status] = [];
      }
      acc[sub.status].push(sub);
      return acc;
    }, {} as Record<SubscriptionStatus, Subscription[]>);
  }

  // Group subscriptions by category
  groupByCategory(subscriptions: Subscription[]): Record<string, Subscription[]> {
    return subscriptions.reduce((acc, sub) => {
      if (!acc[sub.category]) {
        acc[sub.category] = [];
      }
      acc[sub.category].push(sub);
      return acc;
    }, {} as Record<string, Subscription[]>);
  }

  // Calculate total monthly spending
  calculateMonthlyTotal(subscriptions: Subscription[]): number {
    return subscriptions.reduce((total, sub) => {
      if (sub.status !== 'active') return total;
      const { monthly } = this.calculateNormalizedCost(sub.price, sub.frequency);
      return total + monthly;
    }, 0);
  }

  // Calculate total yearly spending
  calculateYearlyTotal(subscriptions: Subscription[]): number {
    return subscriptions.reduce((total, sub) => {
      if (sub.status !== 'active') return total;
      const { yearly } = this.calculateNormalizedCost(sub.price, sub.frequency);
      return total + yearly;
    }, 0);
  }
}

export const subscriptionService = new SubscriptionService();
