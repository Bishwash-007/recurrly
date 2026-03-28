import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { storage } from '../lib/storage';
import {
	Subscription,
	CreateSubscriptionRequest,
	UpdateSubscriptionRequest,
	UpcomingRenewal,
	SubscriptionCategory,
} from '../types';
import { subscriptionService } from '../services';

interface SubscriptionState {
	// State
	subscriptions: Subscription[];
	upcomingRenewals: UpcomingRenewal[];
	selectedSubscription: Subscription | null;
	isLoading: boolean;
	error: string | null;

	// Stats
	monthlyTotal: number;
	yearlyTotal: number;

	// Actions
	fetchSubscriptions: () => Promise<void>;
	fetchUserSubscriptions: (userId: string) => Promise<void>;
	fetchSubscriptionById: (id: string) => Promise<void>;
	createSubscription: (data: CreateSubscriptionRequest) => Promise<boolean>;
	updateSubscription: (
		id: string,
		data: UpdateSubscriptionRequest,
	) => Promise<boolean>;
	cancelSubscription: (id: string) => Promise<boolean>;
	deleteSubscription: (id: string) => Promise<boolean>;
	fetchUpcomingRenewals: (days?: number) => Promise<void>;
	setSelectedSubscription: (subscription: Subscription | null) => void;
	clearError: () => void;
	refreshStats: () => void;

	// Selectors
	getActiveSubscriptions: () => Subscription[];
	getCancelledSubscriptions: () => Subscription[];
	getExpiredSubscriptions: () => Subscription[];
	getSubscriptionsByCategory: (
		category: SubscriptionCategory,
	) => Subscription[];
}

export const useSubscriptionStore = create<SubscriptionState>()(
	persist(
		(set, get) => ({
			// Initial state
			subscriptions: [],
			upcomingRenewals: [],
			selectedSubscription: null,
			isLoading: false,
			error: null,
			monthlyTotal: 0,
			yearlyTotal: 0,

			// Fetch all subscriptions
			fetchSubscriptions: async () => {
				set({ isLoading: true, error: null });
				try {
					const result = await subscriptionService.getAllSubscriptions();
					if (result.success && result.subscriptions) {
						set({
							subscriptions: result.subscriptions,
							isLoading: false,
						});
						get().refreshStats();
					} else {
						set({
							error: result.error || 'Failed to fetch subscriptions',
							isLoading: false,
						});
					}
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Failed to fetch subscriptions',
						isLoading: false,
					});
				}
			},

			// Fetch user subscriptions
			fetchUserSubscriptions: async (userId: string) => {
				set({ isLoading: true, error: null });
				try {
					const result = await subscriptionService.getUserSubscriptions(userId);
					if (result.success && result.subscriptions) {
						set({
							subscriptions: result.subscriptions,
							isLoading: false,
						});
						get().refreshStats();
					} else {
						set({
							error: result.error || 'Failed to fetch user subscriptions',
							isLoading: false,
						});
					}
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Failed to fetch user subscriptions',
						isLoading: false,
					});
				}
			},

			// Fetch single subscription
			fetchSubscriptionById: async (id: string) => {
				set({ isLoading: true, error: null });
				try {
					const result = await subscriptionService.getSubscriptionById(id);
					if (result.success && result.subscription) {
						set({
							selectedSubscription: result.subscription,
							isLoading: false,
						});
					} else {
						set({
							error: result.error || 'Failed to fetch subscription',
							isLoading: false,
						});
					}
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Failed to fetch subscription',
						isLoading: false,
					});
				}
			},

			// Create subscription
			createSubscription: async (data: CreateSubscriptionRequest) => {
				set({ isLoading: true, error: null });
				try {
					const result = await subscriptionService.createSubscription(data);
					if (result.success && result.subscription) {
						const newSubscriptions = [
							result.subscription,
							...get().subscriptions,
						];
						set({
							subscriptions: newSubscriptions,
							isLoading: false,
						});
						get().refreshStats();
						return true;
					} else {
						set({
							error: result.error || 'Failed to create subscription',
							isLoading: false,
						});
						return false;
					}
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Failed to create subscription',
						isLoading: false,
					});
					return false;
				}
			},

			// Update subscription
			updateSubscription: async (
				id: string,
				data: UpdateSubscriptionRequest,
			) => {
				set({ isLoading: true, error: null });
				try {
					const result = await subscriptionService.updateSubscription(id, data);
					if (result.success && result.subscription) {
						const updatedSubscriptions = get().subscriptions.map((sub) =>
							sub._id === id ? result.subscription! : sub,
						);
						set({
							subscriptions: updatedSubscriptions,
							selectedSubscription:
								get().selectedSubscription?._id === id
									? result.subscription
									: get().selectedSubscription,
							isLoading: false,
						});
						get().refreshStats();
						return true;
					} else {
						set({
							error: result.error || 'Failed to update subscription',
							isLoading: false,
						});
						return false;
					}
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Failed to update subscription',
						isLoading: false,
					});
					return false;
				}
			},

			// Cancel subscription
			cancelSubscription: async (id: string) => {
				set({ isLoading: true, error: null });
				try {
					const result = await subscriptionService.cancelSubscription(id);
					if (result.success && result.subscription) {
						const updatedSubscriptions = get().subscriptions.map((sub) =>
							sub._id === id ? result.subscription! : sub,
						);
						set({
							subscriptions: updatedSubscriptions,
							selectedSubscription:
								get().selectedSubscription?._id === id
									? result.subscription
									: get().selectedSubscription,
							isLoading: false,
						});
						get().refreshStats();
						return true;
					} else {
						set({
							error: result.error || 'Failed to cancel subscription',
							isLoading: false,
						});
						return false;
					}
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Failed to cancel subscription',
						isLoading: false,
					});
					return false;
				}
			},

			// Delete subscription
			deleteSubscription: async (id: string) => {
				set({ isLoading: true, error: null });
				try {
					const result = await subscriptionService.deleteSubscription(id);
					if (result.success) {
						const filteredSubscriptions = get().subscriptions.filter(
							(sub) => sub._id !== id,
						);
						set({
							subscriptions: filteredSubscriptions,
							selectedSubscription:
								get().selectedSubscription?._id === id
									? null
									: get().selectedSubscription,
							isLoading: false,
						});
						get().refreshStats();
						return true;
					} else {
						set({
							error: result.error || 'Failed to delete subscription',
							isLoading: false,
						});
						return false;
					}
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Failed to delete subscription',
						isLoading: false,
					});
					return false;
				}
			},

			// Fetch upcoming renewals
			fetchUpcomingRenewals: async (days?: number) => {
				set({ isLoading: true, error: null });
				try {
					const result = await subscriptionService.getUpcomingRenewals(days);
					if (result.success && result.renewals) {
						set({
							upcomingRenewals: result.renewals,
							isLoading: false,
						});
					} else {
						set({
							error: result.error || 'Failed to fetch upcoming renewals',
							isLoading: false,
						});
					}
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Failed to fetch upcoming renewals',
						isLoading: false,
					});
				}
			},

			// Set selected subscription
			setSelectedSubscription: (subscription: Subscription | null) => {
				set({ selectedSubscription: subscription });
			},

			// Clear error
			clearError: () => set({ error: null }),

			// Refresh stats
			refreshStats: () => {
				const { subscriptions } = get();
				set({
					monthlyTotal:
						subscriptionService.calculateMonthlyTotal(subscriptions),
					yearlyTotal: subscriptionService.calculateYearlyTotal(subscriptions),
				});
			},

			// Selectors
			getActiveSubscriptions: () => {
				return get().subscriptions.filter((sub) => sub.status === 'active');
			},

			getCancelledSubscriptions: () => {
				return get().subscriptions.filter((sub) => sub.status === 'cancelled');
			},

			getExpiredSubscriptions: () => {
				return get().subscriptions.filter((sub) => sub.status === 'expired');
			},

			getSubscriptionsByCategory: (category: SubscriptionCategory) => {
				return get().subscriptions.filter((sub) => sub.category === category);
			},
		}),
		{
			name: 'subscription-storage',
			storage: createJSONStorage(() => storage),
			partialize: (state) => ({
				subscriptions: state.subscriptions,
				upcomingRenewals: state.upcomingRenewals,
			}),
		},
	),
);
