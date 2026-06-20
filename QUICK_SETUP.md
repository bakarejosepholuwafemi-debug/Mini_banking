# 🚀 QUICK SETUP - Run SmartBank Pro Locally

## ✅ Prerequisites
- Python 3.8+ installed
- Node.js 14+ and npm installed
- Git (optional)

## 🎯 Option 1: Fastest Way (Using SQLite - No Database Required)

### Step 1: Backend Setup
```bash
# Navigate to backend directory
cd backend

# Create and activate virtual environment
# On Windows:
python -m venv venv
venv\Scripts\activate

# On macOS/Linux:
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations (creates SQLite database automatically)
python manage.py migrate

# Create superuser (optional, for admin panel)
# python manage.py createsuperuser

# Start backend server
python manage.py runserver
```

Backend will run on: **http://localhost:8000**
API will be at: **http://localhost:8000/api**
Admin will be at: **http://localhost:8000/admin**

### Step 2: Frontend Setup (In a NEW terminal)
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies (first time only)
npm install

# Start frontend with dev mode
npm run dev
```

Frontend will open at: **http://localhost:3000**

## 🎯 Option 2: Using PostgreSQL (Production-like)

### Step 1: Set Up PostgreSQL
- Install PostgreSQL
- Create database and user:
```sql
CREATE DATABASE smartbank;
CREATE USER smartbank WITH PASSWORD 'smartbankpass';
ALTER ROLE smartbank SET client_encoding TO 'utf8';
ALTER ROLE smartbank SET default_transaction_isolation TO 'read committed';
ALTER ROLE smartbank SET default_transaction_deferrable TO on;
ALTER ROLE smartbank SET default_transaction_read_committed TO on;
GRANT ALL PRIVILEGES ON DATABASE smartbank TO smartbank;
```

### Step 2: Update Backend .env
Edit `backend/.env`:
```
USE_SQLITE=0
POSTGRES_DB=smartbank
POSTGRES_USER=smartbank
POSTGRES_PASSWORD=smartbankpass
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
DJANGO_SECRET_KEY=django-insecure-your-secret-key-change-in-production
DEBUG=1
ALLOWED_HOSTS=localhost,127.0.0.1,*
```

### Step 3: Backend Setup
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # On Windows
# source venv/bin/activate  # On macOS/Linux

pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Step 4: Frontend Setup (NEW terminal)
```bash
cd frontend
npm install
npm run dev
```

## 📝 Environment Files

### Backend (.env)
```
USE_SQLITE=1                    # Set to 1 for SQLite, 0 for PostgreSQL
POSTGRES_DB=smartbank
POSTGRES_USER=smartbank
POSTGRES_PASSWORD=smartbankpass
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
DJANGO_SECRET_KEY=your-secret-key-here
DEBUG=1                         # Set to 0 in production
ALLOWED_HOSTS=localhost,127.0.0.1,*
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:8000/api
```

## 🧪 Test Everything Works

### Test Backend API
```bash
# Open your browser or use curl:
curl http://localhost:8000/api/register -X POST -H "Content-Type: application/json" -d '{"email":"test@test.com","username":"testuser","password":"Test@1234","first_name":"Test","last_name":"User"}'
```

### Test Frontend
1. Open browser: **http://localhost:3000**
2. Should see login page
3. Register new account
4. Login and explore features

## 🐛 Troubleshooting

### Python Virtual Environment Issues
```bash
# On Windows, if venv activation fails:
python -m venv venv
venv\Scripts\activate.bat

# On macOS/Linux:
python3 -m venv venv
source venv/bin/activate
```

### Port Already in Use
```bash
# Backend on different port:
python manage.py runserver 8001

# Frontend on different port:
PORT=3001 npm run dev
```

### Dependencies Not Installing
```bash
# Clear cache and reinstall
pip install --upgrade pip
pip install --force-reinstall -r requirements.txt

# For frontend:
npm cache clean --force
rm -rf node_modules
npm install
```

### Database Issues
```bash
# Reset SQLite database (delete and recreate):
rm db.sqlite3
python manage.py migrate
```

## 📊 Project Structure
```
smartbank-pro/
├── backend/
│   ├── .env                 # Backend configuration (auto-created)
│   ├── manage.py            # Django management
│   ├── requirements.txt      # Python dependencies
│   ├── smartbank_pro/        # Django project config
│   └── api/                  # Main application
│
├── frontend/
│   ├── .env                 # Frontend configuration (auto-created)
│   ├── package.json         # npm dependencies
│   ├── public/
│   │   └── index.html       # Main HTML file
│   └── src/                 # React source code
│       ├── index.js         # React entry point
│       ├── App.js           # Main component
│       ├── pages/           # Page components
│       ├── components/      # Reusable components
│       ├── context/         # Auth context
│       └── api/             # API client
```

## ⚡ Commands Quick Reference

### Backend Commands
```bash
# Activate virtual environment
venv\Scripts\activate

# Run migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Run development server
python manage.py runserver

# Open Django admin
# Navigate to http://localhost:8000/admin

# Run tests
python manage.py test
```

### Frontend Commands
```bash
# Install dependencies
npm install

# Start dev server (npm run dev or npm start)
npm run dev

# Build for production
npm build

# Run tests
npm test
```

## 🔐 Default Login Credentials (After Registration)
- Email: Use any valid email you registered with
- Password: Use the password you set during registration

## 📖 More Information
- Backend API docs: [API_REFERENCE.md](../API_REFERENCE.md)
- Full setup guide: [INSTALLATION_GUIDE.md](../INSTALLATION_GUIDE.md)
- Project overview: [README.md](../README.md)

## ✅ Checklist
- [ ] Python 3.8+ installed
- [ ] Node.js 14+ installed
- [ ] Backend virtual environment created
- [ ] Backend dependencies installed
- [ ] Backend migrations ran
- [ ] Backend running on http://localhost:8000
- [ ] Frontend dependencies installed
- [ ] Frontend running on http://localhost:3000
- [ ] Can access http://localhost:3000 in browser
- [ ] Can register new account
- [ ] Can login successfully

**Congratulations!** 🎉 Your SmartBank Pro is running locally!
