# SmartBank Pro - API Reference

## Base URL
```
http://localhost:8000/api
```

## Authentication
All endpoints (except `/register` and `/login`) require JWT token in Authorization header:
```
Authorization: Bearer <access_token>
```

## Endpoints

### Authentication

#### Register
```
POST /register
Content-Type: application/json

{
  "first_name": "John",
  "last_name": "Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "phone": "1234567890",
  "password": "password123",
  "confirm_password": "password123"
}

Response: 201 Created
{
  "user": {
    "id": 1,
    "email": "john@example.com",
    ...
  },
  "tokens": {
    "access": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc..."
  }
}
```

#### Login
```
POST /login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "user": { ... },
  "tokens": { ... }
}
```

#### Logout
```
POST /logout
Authorization: Bearer <token>

Response: 200 OK
{
  "detail": "Logged out successfully"
}
```

### Profile

#### Get Profile
```
GET /profile
Authorization: Bearer <token>

Response: 200 OK
{
  "id": 1,
  "first_name": "John",
  "last_name": "Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "phone": "1234567890",
  "profile_picture": null,
  "email_verified": false
}
```

#### Update Profile
```
PUT /profile/update
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "first_name": "John",
  "last_name": "Doe",
  "phone": "9876543210",
  "profile_picture": <file>
}

Response: 200 OK
{ updated profile data }
```

### Banking

#### Get Account
```
GET /account
Authorization: Bearer <token>

Response: 200 OK
{
  "id": 1,
  "account_number": "SBP1234567890",
  "balance": "5000.00",
  "status": "active",
  "created_at": "2024-01-15T10:30:00Z"
}
```

#### Get Balance
```
GET /balance
Authorization: Bearer <token>

Response: 200 OK
{
  "balance": "5000.00"
}
```

#### Deposit
```
POST /deposit
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": "1000.00",
  "description": "Salary deposit"
}

Response: 200 OK
{
  "balance": "6000.00"
}
```

#### Withdraw
```
POST /withdraw
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": "500.00",
  "description": "Cash withdrawal"
}

Response: 200 OK
{
  "balance": "5500.00"
}

Error: 400 Bad Request
{
  "detail": "Insufficient funds"
}
```

#### Transfer
```
POST /transfer
Authorization: Bearer <token>
Content-Type: application/json

{
  "receiver_account": "SBP9876543210",
  "amount": "250.00",
  "description": "Payment to vendor"
}

Response: 200 OK
{
  "balance": "5250.00"
}
```

### Transactions

#### Get Transactions
```
GET /transactions
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "id": 1,
    "sender_account": "SBP1234567890",
    "receiver_account": "SBP9876543210",
    "amount": "250.00",
    "transaction_type": "transfer",
    "description": "Payment to vendor",
    "reference_number": "abc-123-def",
    "date": "2024-01-20T14:30:00Z"
  },
  ...
]
```

### Loans

#### Apply for Loan
```
POST /loan/apply
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": "10000.00",
  "duration": 12
}

Response: 201 Created
{
  "id": 1,
  "amount": "10000.00",
  "duration": 12,
  "status": "pending",
  "created_at": "2024-01-20T15:00:00Z"
}
```

#### Get Loan Status
```
GET /loan/status
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "id": 1,
    "amount": "10000.00",
    "duration": 12,
    "status": "pending",
    "created_at": "2024-01-20T15:00:00Z"
  },
  ...
]
```

### Admin

#### Get All Users
```
GET /admin/users
Authorization: Bearer <admin_token>

Response: 200 OK
[ { user objects } ]
```

#### Get All Accounts
```
GET /admin/accounts
Authorization: Bearer <admin_token>

Response: 200 OK
[ { account objects } ]
```

#### Get All Transactions
```
GET /admin/transactions
Authorization: Bearer <admin_token>

Response: 200 OK
[ { transaction objects } ]
```

## Error Responses

### 400 Bad Request
```json
{
  "detail": "Invalid input data"
}
```

### 401 Unauthorized
```json
{
  "detail": "Invalid credentials"
}
```

### 403 Forbidden
```json
{
  "detail": "Access denied"
}
```

### 404 Not Found
```json
{
  "detail": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "detail": "Internal server error"
}
```

## Status Codes
- 200: OK
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error
