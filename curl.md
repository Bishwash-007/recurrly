# Subscription Tracker API - cURL Documentation

Base URL: `http://localhost:3000/api/v1`

---

## Auth Endpoints

### Sign Up
```bash
curl -X POST http://localhost:3000/api/v1/auth/sign-up \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Sign In
```bash
curl -X POST http://localhost:3000/api/v1/auth/sign-in \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Sign Out
```bash
curl -X POST http://localhost:3000/api/v1/auth/sign-out \
  -H "Authorization: Bearer <token>"
```

---

## User Endpoints

### Get All Users
```bash
curl -X GET http://localhost:3000/api/v1/users
```

### Get User by ID
```bash
curl -X GET http://localhost:3000/api/v1/users/<user_id> \
  -H "Authorization: Bearer <token>"
```

### Create User (placeholder)
```bash
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Update User (placeholder)
```bash
curl -X PUT http://localhost:3000/api/v1/users/<user_id> \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "name": "John Updated"
  }'
```

### Delete User (placeholder)
```bash
curl -X DELETE http://localhost:3000/api/v1/users/<user_id> \
  -H "Authorization: Bearer <token>"
```

---

## Subscription Endpoints

### Get All Subscriptions
```bash
curl -X GET http://localhost:3000/api/v1/subscriptions \
  -H "Authorization: Bearer <token>"
```

### Get Subscription by ID
```bash
curl -X GET http://localhost:3000/api/v1/subscriptions/<subscription_id> \
  -H "Authorization: Bearer <token>"
```

### Create Subscription
```bash
curl -X POST http://localhost:3000/api/v1/subscriptions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "name": "Netflix",
    "price": 15.99,
    "currency": "USD",
    "frequency": "monthly",
    "category": "entertainment",
    "paymentMethod": "Credit Card",
    "status": "active",
    "startDate": "2024-01-01",
    "renewalDate": "2024-02-01"
  }'
```

### Update Subscription (placeholder)
```bash
curl -X PUT http://localhost:3000/api/v1/subscriptions/<subscription_id> \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "price": 19.99
  }'
```

### Delete Subscription (placeholder)
```bash
curl -X DELETE http://localhost:3000/api/v1/subscriptions/<subscription_id> \
  -H "Authorization: Bearer <token>"
```

### Get User Subscriptions
```bash
curl -X GET http://localhost:3000/api/v1/subscriptions/user/<user_id> \
  -H "Authorization: Bearer <token>"
```

### Cancel Subscription (placeholder)
```bash
curl -X PUT http://localhost:3000/api/v1/subscriptions/<subscription_id>/cancel \
  -H "Authorization: Bearer <token>"
```

### Get Upcoming Renewals (placeholder)
```bash
curl -X GET http://localhost:3000/api/v1/subscriptions/upcoming-renewals \
  -H "Authorization: Bearer <token>"
```

---

## Workflow Endpoints

### Trigger Subscription Reminder
```bash
curl -X POST http://localhost:3000/api/v1/workflows/subscription/reminder \
  -H "Content-Type: application/json" \
  -d '{
    "subscriptionId": "<subscription_id>"
  }'
```

---

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Auth Success Response
```json
{
  "success": true,
  "message": "User logged in successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "statusCode": 404
}
```

---

## Data Models

### User
| Field | Type | Required |
|-------|------|----------|
| name | string | Yes |
| email | string | Yes |
| password | string | Yes |

### Subscription
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| name | string | Yes | min 2, max 100 chars |
| price | number | Yes | Must be > 0 |
| currency | string | No | USD, EUR, GBP (default: USD) |
| frequency | string | No | daily, weekly, monthly, yearly |
| category | string | Yes | sports, news, entertainment, lifestyle, technology, finance, politics, other |
| paymentMethod | string | Yes | |
| status | string | No | active, cancelled, expired (default: active) |
| startDate | Date | Yes | Must be in the past |
| renewalDate | Date | No | Must be after startDate |
| user | ObjectId | Yes | Reference to User |