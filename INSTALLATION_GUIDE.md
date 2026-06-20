# INSTALLATION & DEPLOYMENT GUIDE

## Local Development Setup

### Backend Setup
```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment (Windows)
venv\Scripts\activate

# Activate virtual environment (Mac/Linux)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file with database configuration
echo POSTGRES_DB=smartbank >> .env
echo POSTGRES_USER=smartbank >> .env
echo POSTGRES_PASSWORD=smartbankpass >> .env
echo POSTGRES_HOST=localhost >> .env
echo POSTGRES_PORT=5432 >> .env
echo DJANGO_SECRET_KEY=supersecretkey >> .env
echo DEBUG=1 >> .env

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Start development server
python manage.py runserver
```

### Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Create .env file (optional)
echo REACT_APP_API_URL=http://localhost:8000/api > .env

# Start development server
npm start
```

## Docker Deployment

### Build and Run
```bash
docker-compose up --build
```

### Access Services
- Backend: http://localhost:8000
- Frontend: http://localhost:3000
- Admin Panel: http://localhost:8000/admin

## Production Deployment

### Environment Variables
Update `docker-compose.yml` with production values:
```yaml
DJANGO_SECRET_KEY: <generate-strong-key>
DEBUG: 0
POSTGRES_PASSWORD: <strong-password>
```

### Frontend Build
```bash
cd frontend
npm run build
```

### Backend Deployment
1. Use gunicorn for production server
2. Configure Nginx as reverse proxy
3. Enable HTTPS/SSL
4. Set up proper database backups

### Security Considerations
- Change all default credentials
- Enable HTTPS
- Configure CORS properly
- Use environment variables for sensitive data
- Enable rate limiting
- Set up firewall rules

## Database Migrations

```bash
# Create new migration
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Check migration status
python manage.py showmigrations
```

## Testing

```bash
# Run all tests
python manage.py test

# Run specific app tests
python manage.py test api

# Run with coverage
pip install coverage
coverage run --source='.' manage.py test
coverage report
```

## Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running
- Check POSTGRES_HOST and POSTGRES_PORT
- Verify database credentials

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :8000
kill -9 <PID>
```

### Frontend Can't Connect to Backend
- Check REACT_APP_API_URL
- Ensure CORS is enabled
- Verify backend is running

## Useful Commands

```bash
# Create Django app
python manage.py startapp <app_name>

# Create superuser
python manage.py createsuperuser

# Collect static files
python manage.py collectstatic

# Clear cache
python manage.py clear_cache

# Shell access
python manage.py shell

# Database shell
python manage.py dbshell
```

## API Documentation

All endpoints require JWT authentication (except login/register).

### Authentication
- POST /api/register - Create account
- POST /api/login - Get JWT tokens
- POST /api/logout - Logout

### Account
- GET /api/account - Get account details
- GET /api/balance - Get current balance

### Transactions
- POST /api/deposit - Deposit funds
- POST /api/withdraw - Withdraw funds
- POST /api/transfer - Transfer to another account
- GET /api/transactions - Get transaction history

### Loans
- POST /api/loan/apply - Apply for loan
- GET /api/loan/status - Get loan status

### Admin
- GET /api/admin/users - List all users
- GET /api/admin/accounts - List all accounts
- GET /api/admin/transactions - List all transactions

## Support & Maintenance

For issues or questions:
1. Check the error logs
2. Review the API documentation
3. Test with Postman or similar tools
4. Check database integrity
