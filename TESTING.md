# SmartBank Pro - Testing Guide

## Unit Tests

### Run All Tests
```bash
cd backend
python manage.py test
```

### Run Specific App Tests
```bash
python manage.py test api
```

### Run With Coverage
```bash
pip install coverage
coverage run --source='.' manage.py test
coverage report
coverage html
```

## Test Cases

### Authentication Tests
```python
# Register
POST /api/register
Verify: User created, account created, tokens returned

# Login
POST /api/login
Verify: Correct tokens returned, user data returned

# Logout
POST /api/logout
Verify: Session terminated

# Profile
GET /api/profile
Verify: Current user data returned
```

### Banking Tests
```python
# Deposit
POST /api/deposit
Verify: Balance increased, transaction created

# Withdraw
POST /api/withdraw
Verify: Balance decreased, insufficient funds error handled

# Transfer
POST /api/transfer
Verify: Both accounts updated, transaction created
```

### Admin Tests
```python
# Admin endpoints
GET /api/admin/users
GET /api/admin/accounts
GET /api/admin/transactions
Verify: Only staff users can access
```

## Frontend Testing

### Component Tests
```bash
cd frontend
npm test
```

### E2E Testing with Cypress
```bash
npm install cypress --save-dev
npx cypress open
```

## Manual Testing with Postman

### Import Collection
1. Open Postman
2. Create new collection
3. Add requests for each endpoint
4. Use environment variables for auth tokens

### Test Sequence
1. Register new user
2. Login and save tokens
3. Get profile
4. Deposit funds
5. Withdraw funds
6. Transfer to another account
7. View transactions
8. Apply for loan
9. Admin: View users

## Performance Testing

### Load Testing with Apache JMeter
```bash
# Create test plan for concurrent users
jmeter -n -t testplan.jmx -l results.jtl
```

### API Response Time Monitoring
```bash
# Monitor API response times
python manage.py shell

from django.test.utils import setup_test_environment
from django.test import Client
import time

client = Client()
start = time.time()
response = client.get('/api/balance')
elapsed = time.time() - start
print(f'Response time: {elapsed}s')
```

## Debugging

### Enable Debug Toolbar
```python
# Add to settings.py
if DEBUG:
    INSTALLED_APPS += ['debug_toolbar']
    MIDDLEWARE += ['debug_toolbar.middleware.DebugToolbarMiddleware']
    INTERNAL_IPS = ['127.0.0.1']
```

### Django Shell
```bash
python manage.py shell

from api.models import User, Account
users = User.objects.all()
account = Account.objects.get(user=users.first())
print(account.balance)
```

### View Logs
```bash
# Check PostgreSQL logs
docker logs <postgres-container-id>

# Check Django logs
docker logs <django-container-id>
```

## API Testing Examples

### Using cURL
```bash
# Register
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "username": "john",
    "email": "john@example.com",
    "phone": "123456",
    "password": "testpass123",
    "confirm_password": "testpass123"
  }'

# Login
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "testpass123"
  }'

# Get Profile (with token)
curl -X GET http://localhost:8000/api/profile \
  -H "Authorization: Bearer <access-token>"
```

### Using Python Requests
```python
import requests

BASE_URL = 'http://localhost:8000/api'

# Register
response = requests.post(f'{BASE_URL}/register', json={
    'first_name': 'John',
    'last_name': 'Doe',
    'username': 'john',
    'email': 'john@example.com',
    'phone': '123456',
    'password': 'testpass123',
    'confirm_password': 'testpass123'
})
print(response.json())

# Login
login_response = requests.post(f'{BASE_URL}/login', json={
    'email': 'john@example.com',
    'password': 'testpass123'
})
token = login_response.json()['tokens']['access']

# Use token
headers = {'Authorization': f'Bearer {token}'}
profile = requests.get(f'{BASE_URL}/profile', headers=headers)
print(profile.json())
```

## Continuous Integration

### GitHub Actions Workflow
```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_DB: smartbank
          POSTGRES_USER: smartbank
          POSTGRES_PASSWORD: pass
    
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-python@v2
        with:
          python-version: 3.12
      
      - name: Install dependencies
        run: |
          pip install -r backend/requirements.txt
      
      - name: Run tests
        run: |
          cd backend
          python manage.py test
```

## Test Checklist

- [ ] User registration creates account
- [ ] Login returns valid tokens
- [ ] JWT token validation works
- [ ] Deposit increases balance
- [ ] Withdraw decreases balance
- [ ] Insufficient funds error works
- [ ] Transfer updates both accounts
- [ ] Admin endpoints check permissions
- [ ] Rate limiting works
- [ ] CORS works
- [ ] File uploads work
- [ ] Transactions are recorded
- [ ] Loans can be applied for
- [ ] Notifications are created
