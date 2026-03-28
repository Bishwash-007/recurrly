import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { storage } from '../lib/storage';
import { User } from '../types';
import { authService } from '../services';

interface AuthState {
	// State
	user: User | null;
	isAuthenticated: boolean;
	isLoading: boolean;
	error: string | null;

	// Actions
	signUp: (name: string, email: string, password: string) => Promise<void>;
	signIn: (email: string, password: string) => Promise<void>;
	signOut: () => Promise<void>;
	updateUser: (data: { name?: string; email?: string }) => Promise<void>;
	clearError: () => void;
	hydrateUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
	persist(
		(set, get) => ({
			// Initial state
			user: null,
			isAuthenticated: false,
			isLoading: false,
			error: null,

			// Sign up
			signUp: async (name: string, email: string, password: string) => {
				set({ isLoading: true, error: null });
				try {
					const result = await authService.signUp({ name, email, password });
					if (result.success && result.user) {
						set({
							user: result.user,
							isAuthenticated: true,
							isLoading: false,
						});
					} else {
						set({
							error: result.error || 'Sign up failed',
							isLoading: false,
						});
					}
				} catch (error) {
					set({
						error: error instanceof Error ? error.message : 'Sign up failed',
						isLoading: false,
					});
				}
			},

			// Sign in
			signIn: async (email: string, password: string) => {
				set({ isLoading: true, error: null });
				try {
					const result = await authService.signIn({ email, password });
					if (result.success && result.user) {
						set({
							user: result.user,
							isAuthenticated: true,
							isLoading: false,
						});
					} else {
						set({
							error: result.error || 'Sign in failed',
							isLoading: false,
						});
					}
				} catch (error) {
					set({
						error: error instanceof Error ? error.message : 'Sign in failed',
						isLoading: false,
					});
				}
			},

			// Sign out
			signOut: async () => {
				set({ isLoading: true });
				try {
					await authService.signOut();
					set({
						user: null,
						isAuthenticated: false,
						isLoading: false,
						error: null,
					});
				} catch (error) {
					set({
						user: null,
						isAuthenticated: false,
						isLoading: false,
						error: null,
					});
				}
			},

			// Update user
			updateUser: async (data: { name?: string; email?: string }) => {
				const { user } = get();
				if (!user) {
					set({ error: 'No user logged in' });
					return;
				}

				set({ isLoading: true, error: null });
				try {
					const result = await authService.updateUser(user._id, data);
					if (result.success && result.user) {
						set({
							user: result.user,
							isLoading: false,
						});
					} else {
						set({
							error: result.error || 'Update failed',
							isLoading: false,
						});
					}
				} catch (error) {
					set({
						error: error instanceof Error ? error.message : 'Update failed',
						isLoading: false,
					});
				}
			},

			// Clear error
			clearError: () => set({ error: null }),

			// Hydrate user from token on app start
			hydrateUser: async () => {
				const isAuth = await authService.isAuthenticated();
				if (isAuth) {
					// Optionally fetch user details here if needed
					set({ isAuthenticated: true });
				}
			},
		}),
		{
			name: 'auth-storage',
			storage: createJSONStorage(() => storage),
			partialize: (state) => ({
				user: state.user,
				isAuthenticated: state.isAuthenticated,
			}),
		},
	),
);
