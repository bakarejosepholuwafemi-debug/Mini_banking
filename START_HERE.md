# 🎯 START HERE - SmartBank Pro Setup Guide

## ✅ What's Fixed

Your SmartBank Pro application is now fully configured and ready to run! Here's what was fixed:

✅ Backend `.env` file created with SQLite support (no database installation needed)
✅ Frontend `.env` file created with API URL configured
✅ Frontend `package.json` updated with `npm run dev` script
✅ Backend database configuration updated to support SQLite by default
✅ All required files and dependencies are in place

## 🚀 Quick Start (Choose One Option)

### ⚡ FASTEST WAY (Recommended for First Time)

This requires NO database installation - uses SQLite!

**Terminal 1 - Backend:**
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
✅ Backend running on `http://localhost:8000`

**Terminal 2 - Frontend (NEW terminal, do NOT close Terminal 1):**
```bash
cd frontend
npm install
npm run dev
```
✅ Frontend opens automatically at `http://localhost:3000`

**That's it!** Open your browser and you should see the SmartBank Pro login page. 🎉

---

## 📋 Step-by-Step Setup

### Prerequisites
1. **Python 3.8+** - [Download](https://www.python.org/downloads/)
2. **Node.js 14+** - [Download](https://nodejs.org/)

### Verify Installation
```bash
python --version
node --version
npm --version
```

### Step 1: Backend Setup (Terminal 1)

```bash
# 1. Navigate to backend
cd backend

# 2. Create Python virtual environment
python -m venv venv

# 3. Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
# source venv/bin/activate

# 4. Install Python packages
pip install -r requirements.txt

# 5. Create database and tables
python manage.py migrate

# 6. Start backend server
python manage.py runserver
```

**Expected Output:**
```
Starting development server at http://127.0.0.1:8000/
Quit the server with CONTROL-C.
```

✅ Backend is ready! Leave this terminal running.

### Step 2: Frontend Setup (Terminal 2 - NEW)

```bash
# 1. Open NEW terminal (don't close Terminal 1)
# 2. Navigate to frontend
cd frontend

# 3. Install Node packages (first time only)
npm install

# 4. Start frontend with dev mode
npm run dev
```

**Expected Output:**
```
> smartbank-pro-frontend@1.0.0 dev
> react-scripts start

Compiled successfully!

You can now view smartbank-pro-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

### Step 3: Access the Application

**Frontend:** Open your browser and go to `http://localhost:3000`

You should see:
- Navigation bar at the top
- Login page with registration link
- "Welcome to SmartBank Pro" message

## 🧪 Test Everything Works

### 1. Test Frontend
✅ Browser shows login page at `http://localhost:3000`

### 2. Test Registration
- Click "Register" link
- Fill in:
  - First Name: John
  - Last Name: Doe
  - Email: john@example.com
  - Username: johndoe
  - Password: Test@1234
- Click Register
- You should see "Registration successful" message

### 3. Test Login
- Use the email and password you just registered
- Click Login
- You should see Dashboard with "Welcome" message

### 4. Test Banking Features
- Click "Deposit" → Enter amount → Deposit
- Click "Transactions" → See your transaction
- Click "Withdraw" → Enter amount → Withdraw

### 5. Test Admin Panel (Optional)
- Create a user account
- Backend: `python manage.py createsuperuser`
- Go to `http://localhost:8000/admin`
- Login with superuser credentials
- You can see all users and transactions

## 📁 Project Structure

```
smartbank-pro/
│
├── backend/
│   ├── .env                          # ✅ Environment variables (auto-created)
│   ├── db.sqlite3                    # ✅ Database (auto-created)
│   ├── manage.py                     # Django management script
│   ├── requirements.txt              # Python dependencies
│   ├── smartbank_pro/                # Django configuration
│   │   ├── settings.py               # Django settings
│   │   ├── urls.py                   # Main URL router
│   │   ├── wsgi.py                   # Production WSGI
│   │   └── asgi.py                   # Async support
│   └── api/                          # Main application
│       ├── models.py                 # Database models
│       ├── serializers.py            # Data serializers
│       ├── views.py                  # API endpoints
│       ├── urls.py                   # API routes
│       ├── permissions.py            # Access control
│       └── migrations/               # Database migrations
│
├── frontend/
│   ├── .env                          # ✅ Environment variables (auto-created)
│   ├── package.json                  # npm dependencies
│   ├── public/
│   │   └── index.html                # Main HTML entry
│   └── src/
│       ├── index.js                  # React entry point
│       ├── App.js                    # Main React component
│       ├── App.css                   # Global styles
│       ├── pages/                    # Page components (14 pages)
│       ├── components/               # Reusable components
│       ├── context/                  # Auth context
│       └── api/                      # API client
│
└── Documentation files (.md)
```

## 🔗 API Endpoints (Backend Only - For Reference)

All endpoints are at `http://localhost:8000/api/`

**Authentication:**
- `POST /register` - Register new user
- `POST /login` - Login user
- `POST /logout` - Logout user

**Banking:**
- `GET /account` - Get account details
- `GET /balance` - Get account balance
- `POST /deposit` - Make deposit
- `POST /withdraw` - Make withdrawal
- `POST /transfer` - Transfer money
- `GET /transactions` - Get transaction history

**Full API reference:** See [API_REFERENCE.md](API_REFERENCE.md)

## 🐛 Troubleshooting

### Issue: "pip install failed"
**Solution:** Upgrade pip
```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### Issue: "npm install failed"
**Solution:** Clear npm cache
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

### Issue: "Port 8000 already in use"
**Solution:** Use different port
```bash
python manage.py runserver 8001
```

### Issue: "Port 3000 already in use"
**Solution:** Use different port
```bash
PORT=3001 npm run dev
```

### Issue: "Module not found error"
**Solution:** Ensure virtual environment is activated
```bash
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate
```

### Issue: "Database locked" error
**Solution:** Delete SQLite database and recreate
```bash
cd backend
rm db.sqlite3
python manage.py migrate
```

### Issue: Frontend can't connect to backend
**Solution:** Check `.env` file in frontend folder
```
REACT_APP_API_URL=http://localhost:8000/api
```
Make sure backend is running on `http://localhost:8000`

## 📝 Environment Files

### backend/.env
```
USE_SQLITE=1                          # Use SQLite (no setup needed)
DJANGO_SECRET_KEY=django-insecure-... # Change in production
DEBUG=1                               # Development mode
ALLOWED_HOSTS=localhost,127.0.0.1,*   # Allowed hosts
```

### frontend/.env
```
REACT_APP_API_URL=http://localhost:8000/api
```

## ✅ Verification Checklist

- [ ] Python 3.8+ installed
- [ ] Node.js 14+ installed
- [ ] Backend virtual environment created and activated
- [ ] Backend `python manage.py migrate` ran successfully
- [ ] Backend `python manage.py runserver` running on http://localhost:8000
- [ ] Frontend `npm install` completed
- [ ] Frontend `npm run dev` running on http://localhost:3000
- [ ] Browser shows login page at http://localhost:3000
- [ ] Can register new account
- [ ] Can login successfully
- [ ] Can see Dashboard after login
- [ ] Can make deposits/withdrawals

## 🎉 Success!

Once all checks are complete, you have a **fully working SmartBank Pro** application! 

### What's Next?
- Explore all features (Dashboard, Transfer, Loans, etc.)
- Read [API_REFERENCE.md](API_REFERENCE.md) to understand endpoints
- Check [README.md](README.md) for full project overview
- Customize colors, text, or add new features as needed

## 📚 Documentation

- **[README.md](README.md)** - Project overview
- **[API_REFERENCE.md](API_REFERENCE.md)** - All API endpoints
- **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - Code organization
- **[INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md)** - Detailed setup
- **[QUICK_SETUP.md](QUICK_SETUP.md)** - Alternative setup methods

## 💬 Common Questions

**Q: Do I need to install PostgreSQL?**
A: No! SQLite is enabled by default. PostgreSQL is optional for production.

**Q: Can I use Python 3.9 instead of 3.8?**
A: Yes! Any version 3.8+ works.

**Q: How do I stop the servers?**
A: Press `CTRL+C` in each terminal.

**Q: Can I use a different port?**
A: Yes! Use `python manage.py runserver 9000` or `PORT=3001 npm run dev`

**Q: How do I deploy to production?**
A: See [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md#production-deployment)

---

**Ready to get started?** Follow the "Quick Start" section above! 🚀

Need help? Check the Troubleshooting section or read the full documentation files.
