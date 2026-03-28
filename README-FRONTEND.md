# Frontend Integration Setup

This folder contains the frontend integration code for the Subscription Tracker API using:
- **axios** - HTTP client
- **zustand** - State management
- **expo-secure-store** - Secure token storage

### 2. Configure API URL
Set your API URL in your `.env` file:

```bash
EXPO_PUBLIC_API_URL=https://your-api-domain.com/api/v1
```

Or update the default in `api/client.ts`:

```typescript
const BASE_URL = 'http://localhost:5500/api/v1';
```

## Usage Examples

### Authentication Store

```tsx
import { useAuthStore } from './store';

function LoginScreen() {
  const { user, isAuthenticated, isLoading, error, signIn, signUp, signOut, clearError } = useAuthStore();

  // Sign in
  await signIn('user@example.com', 'password');

  // Sign up
  await signUp('John Doe', 'user@example.com', 'password');

  // Sign out
  await signOut();
}
```

### Subscription Store

```tsx
import { useSubscriptionStore } from './store';

function SubscriptionsScreen() {
  const {
    subscriptions,
    monthlyTotal,
    yearlyTotal,
    isLoading,
    fetchSubscriptions,
    createSubscription,
    cancelSubscription,
    deleteSubscription,
    getActiveSubscriptions,
    getSubscriptionsByCategory,
  } = useSubscriptionStore();

  // Fetch all subscriptions
  useEffect(() => {
    fetchSubscriptions();
  }, []);

  // Create new subscription
  const handleCreate = async () => {
    const success = await createSubscription({
      name: 'Netflix Premium',
      price: 15.99,
      frequency: 'monthly',
      category: 'entertainment',
      paymentMethod: 'Credit Card',
      startDate: new Date().toISOString().split('T')[0],
    });

    if (success) {
      // Subscription created
    }
  };

  // Get active subscriptions only
  const activeSubs = getActiveSubscriptions();

  // Get subscriptions by category
  const entertainmentSubs = getSubscriptionsByCategory('entertainment');
}
```

### Direct API Usage (if needed)

```tsx
import { authApi, subscriptionApi, apiClient } from './api';
import { authService, subscriptionService } from './services';

// Using API layer directly
const response = await authApi.signIn({ email, password });

// Using Service layer (recommended)
const result = await authService.signIn({ email, password });

// Accessing the axios instance directly
import api from './api/client';
const response = await api.get('/custom-endpoint');
```

## Store Features

### Auth Store (`useAuthStore`)

**State:**
- `user: User | null` - Current user
- `isAuthenticated: boolean` - Auth status
- `isLoading: boolean` - Loading state
- `error: string | null` - Error message

**Actions:**
- `signUp(name, email, password)` - Register new user
- `signIn(email, password)` - Login user
- `signOut()` - Logout user
- `updateUser({ name?, email? })` - Update user details
- `clearError()` - Clear error state
- `hydrateUser()` - Check auth status on app start

**Persistence:**
User data and auth state are persisted in AsyncStorage.

### Subscription Store (`useSubscriptionStore`)

**State:**
- `subscriptions: Subscription[]` - All subscriptions
- `upcomingRenewals: UpcomingRenewal[]` - Upcoming renewals
- `selectedSubscription: Subscription | null` - Currently selected
- `monthlyTotal: number` - Total monthly cost
- `yearlyTotal: number` - Total yearly cost
- `isLoading: boolean` - Loading state
- `error: string | null` - Error message

**Actions:**
- `fetchSubscriptions()` - Fetch all subscriptions
- `fetchUserSubscriptions(userId)` - Fetch user's subscriptions
- `fetchSubscriptionById(id)` - Fetch single subscription
- `createSubscription(data)` - Create new subscription
- `updateSubscription(id, data)` - Update subscription
- `cancelSubscription(id)` - Cancel subscription
- `deleteSubscription(id)` - Delete subscription
- `fetchUpcomingRenewals(days?)` - Get upcoming renewals
- `setSelectedSubscription(sub)` - Set selected subscription
- `clearError()` - Clear error state
- `refreshStats()` - Recalculate spending totals

**Selectors:**
- `getActiveSubscriptions()` - Get active only
- `getCancelledSubscriptions()` - Get cancelled only
- `getExpiredSubscriptions()` - Get expired only
- `getSubscriptionsByCategory(category)` - Filter by category

**Persistence:**
Subscriptions and upcoming renewals are persisted in AsyncStorage.

## API Token Handling

The API client automatically:
1. Retrieves the JWT token from secure storage on each request
2. Adds the `Authorization: Bearer <token>` header
3. Handles 401 errors by clearing the token
4. Provides helper methods for token management

## Type Exports

All types are exported from `types/index.ts`:

```typescript
import {
  User,
  UserCredentials,
  SignUpRequest,
  AuthResponse,
  Subscription,
  CreateSubscriptionRequest,
  UpdateSubscriptionRequest,
  SubscriptionFrequency,
  SubscriptionStatus,
  SubscriptionCategory,
  UpcomingRenewal,
  ApiResponse,
} from './types';
```

## Architecture

```
┌─────────────────────────────────────────────┐
│                 Components                   │
│             (React/Expo UI)                 │
└─────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────┐
│              Zustand Stores                  │
│    (authStore.ts, subscriptionStore.ts)    │
│         - State management                   │
│         - Business logic                   │
│         - Async actions                    │
└─────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────┐
│              Service Layer                   │
│  (authService.ts, subscriptionService.ts)     │
│         - Business logic                     │
│         - Error handling                   │
│         - Data transformation              │
└─────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────┐
│                API Layer                     │
│      (client.ts, auth.ts, subscriptions.ts)   │
│         - HTTP requests                      │
│         - Token management                 │
│         - Response/Request interceptors    │
└─────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────┐
│            Expo Secure Storage               │
│         (Secure JWT token storage)          │
└─────────────────────────────────────────────┘
```
