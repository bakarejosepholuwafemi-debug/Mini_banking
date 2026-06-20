# SmartBank Pro - Project Structure

## Directory Layout

```
smartbank-pro/
├── backend/
│   ├── smartbank_pro/
│   │   ├── __init__.py
│   │   ├── asgi.py
│   │   ├── wsgi.py
│   │   ├── settings.py          # Django settings
│   │   └── urls.py              # URL routing
│   ├── api/
│   │   ├── migrations/
│   │   │   └── __init__.py
│   │   ├── __init__.py
│   │   ├── admin.py             # Admin interface
│   │   ├── apps.py              # App configuration
│   │   ├── models.py            # Database models
│   │   ├── serializers.py       # DRF serializers
│   │   ├── views.py             # API views
│   │   ├── urls.py              # API routes
│   │   ├── permissions.py       # Custom permissions
│   │   └── tests.py             # Unit tests
│   ├── manage.py
│   ├── requirements.txt         # Python dependencies
│   └── Dockerfile
│
├── frontend/
│   ├── public/
│   │   └── index.html           # Main HTML
│   ├── src/
│   │   ├── api/
│   │   │   └── axiosConfig.js   # Axios instance & API calls
│   │   ├── context/
│   │   │   └── AuthContext.js   # Authentication context
│   │   ├── components/
│   │   │   └── common/
│   │   │       ├── Navbar.js    # Navigation bar
│   │   │       └── Sidebar.js   # Sidebar navigation
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Register.js
│   │   │   ├── Login.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Profile.js
│   │   │   ├── Deposit.js
│   │   │   ├── Withdraw.js
│   │   │   ├── Transfer.js
│   │   │   ├── Transactions.js
│   │   │   ├── LoanApplication.js
│   │   │   ├── Notifications.js
│   │   │   ├── AdminDashboard.js
│   │   │   ├── UserManagement.js
│   │   │   └── Reports.js
│   │   ├── App.js               # Main app component
│   │   ├── App.css              # Global styles
│   │   └── index.js             # React entry point
│   ├── package.json             # Node dependencies
│   ├── Dockerfile
│   └── .env                     # Environment variables
│
├── docker-compose.yml           # Docker orchestration
├── .gitignore
├── README.md                    # Project overview
├── INSTALLATION_GUIDE.md        # Setup instructions
├── API_REFERENCE.md             # API documentation
└── PROJECT_STRUCTURE.md         # This file
```

## Key Components

### Backend (Django REST Framework)

**Models**
- `User`: Custom user model with email authentication
- `Account`: Bank account with balance tracking
- `Transaction`: Record of deposits, withdrawals, transfers
- `Loan`: Loan applications and tracking
- `Notification`: User notifications for transactions

**Views**
- Authentication: register, login, logout, profile management
- Banking: account info, balance, deposits, withdrawals, transfers
- Transactions: transaction history
- Loans: loan application, status tracking
- Admin: user, account, transaction management

**Serializers**
- Convert models to JSON
- Input validation
- Nested data handling

### Frontend (React)

**Context**
- `AuthContext`: Manages user authentication state
- Token management
- Protected routes

**Pages**
- Authentication: Home, Register, Login
- Banking: Dashboard, Deposit, Withdraw, Transfer, Transactions
- Services: LoanApplication, Notifications
- Admin: AdminDashboard, UserManagement, Reports

**Components**
- `Navbar`: Header with user info and logout
- `Sidebar`: Navigation menu
- Shared UI components with Bootstrap 5

**API Integration**
- `axiosConfig.js`: HTTP client with JWT interceptors
- Organized API endpoints by module

## Database Schema

### Users Table
```sql
id | first_name | last_name | username | email | phone | password | profile_picture | is_active | email_verified | created_at
```

### Accounts Table
```sql
id | user_id | account_number | balance | status | created_at
```

### Transactions Table
```sql
id | sender_account | receiver_account | amount | transaction_type | description | reference_number | date
```

### Loans Table
```sql
id | user_id | amount | duration | status | created_at
```

### Notifications Table
```sql
id | user_id | title | message | status | created_at
```

## Environment Variables

### Backend (.env)
```
POSTGRES_DB=smartbank
POSTGRES_USER=smartbank
POSTGRES_PASSWORD=smartbankpass
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
DJANGO_SECRET_KEY=your-secret-key
DEBUG=1
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:8000/api
```

## Dependencies

### Backend
- Django 4.2+
- Django REST Framework
- psycopg2 (PostgreSQL adapter)
- djangorestframework-simplejwt
- django-cors-headers
- Pillow (image handling)

### Frontend
- React 19
- React Router 6
- Axios
- Bootstrap 5
- Recharts (data visualization)

## Security Features

1. **Authentication**: JWT tokens with refresh mechanism
2. **Password Security**: Django password hashing
3. **CSRF Protection**: Django middleware
4. **SQL Injection Prevention**: ORM usage
5. **Rate Limiting**: REST Framework throttling
6. **CORS**: Configured origin validation
7. **Input Validation**: Serializer validation
8. **Authorization**: Permission classes for endpoints

## Deployment

### Docker
- Multi-container setup: PostgreSQL, Django, React
- Automatic volume management
- Environment variable configuration

### Production Checklist
- [ ] Update SECRET_KEY
- [ ] Set DEBUG=False
- [ ] Configure ALLOWED_HOSTS
- [ ] Set strong database password
- [ ] Configure proper CORS origins
- [ ] Enable HTTPS
- [ ] Set up static file serving
- [ ] Configure email backend
- [ ] Set up logging
- [ ] Enable monitoring

## Future Enhancements

- [ ] Two-factor authentication
- [ ] Mobile app (React Native)
- [ ] Advanced analytics
- [ ] Transaction scheduling
- [ ] Budget management
- [ ] Investment features
- [ ] API rate limiting per user tier
- [ ] Audit logging
- [ ] Data encryption at rest
- [ ] Real-time notifications (WebSocket)
