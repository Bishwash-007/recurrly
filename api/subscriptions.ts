import api from './client';
import {
  ApiResponse,
  Subscription,
  CreateSubscriptionRequest,
  UpdateSubscriptionRequest,
  UpcomingRenewal,
} from '../types';

export const subscriptionApi = {
  createSubscription: async (data: CreateSubscriptionRequest): Promise<ApiResponse<Subscription>> => {
    const response = await api.post<ApiResponse<Subscription>>('/subscriptions', data);
    return response.data;
  },

  getAllSubscriptions: async (): Promise<ApiResponse<Subscription[]>> => {
    const response = await api.get<ApiResponse<Subscription[]>>('/subscriptions');
    return response.data;
  },

  getSubscriptionById: async (id: string): Promise<ApiResponse<Subscription>> => {
    const response = await api.get<ApiResponse<Subscription>>(`/subscriptions/${id}`);
    return response.data;
  },

  updateSubscription: async (id: string, data: UpdateSubscriptionRequest): Promise<ApiResponse<Subscription>> => {
    const response = await api.put<ApiResponse<Subscription>>(`/subscriptions/${id}`, data);
    return response.data;
  },

  cancelSubscription: async (id: string): Promise<ApiResponse<Subscription>> => {
    const response = await api.put<ApiResponse<Subscription>>(`/subscriptions/${id}/cancel`);
    return response.data;
  },

  deleteSubscription: async (id: string): Promise<ApiResponse<null>> => {
    const response = await api.delete<ApiResponse<null>>(`/subscriptions/${id}`);
    return response.data;
  },

  getUserSubscriptions: async (userId: string): Promise<ApiResponse<Subscription[]>> => {
    const response = await api.get<ApiResponse<Subscription[]>>(`/subscriptions/user/${userId}`);
    return response.data;
  },

  getUpcomingRenewals: async (days?: number): Promise<ApiResponse<UpcomingRenewal[]>> => {
    const params = days ? { days } : {};
    const response = await api.get<ApiResponse<UpcomingRenewal[]>>('/subscriptions/upcoming-renewals', {
      params,
    });
    return response.data;
  },
};
