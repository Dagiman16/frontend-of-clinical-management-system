# WU-CMS Frontend - Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
The application will run on: http://localhost:5173

### 3. Login and Explore
Use any of these demo accounts:

**Super Admin**:
- Email: `admin@wu-cms.com`
- Password: `password`

**Hospital Admin**:
- Email: `hospital.admin@wu-cms.com`
- Password: `password`

**Doctor**:
- Email: `doctor@wu-cms.com`
- Password: `password`

## ✨ What You'll See

- **Complete Healthcare Management Interface**
- **Role-Based Dashboards** (Super Admin, Hospital Admin, Doctor, etc.)
- **Mock Data Integration** (No backend required!)
- **Responsive Design** (Works on all devices)
- **Dark/Light Mode Support**
- **Modern UI Components**

## 🎯 Key Features

- Hospital Management
- User & Role Management
- Patient & Appointment Tracking
- System Monitoring & Analytics
- Security & Audit Logs
- Profile Management

## 🔧 Build for Production

```bash
npm run build
npm run preview
```

## 🐛 Troubleshooting

### Issue: Redirected back to login after successful login

This was a common issue that has been fixed. If you still experience it:

1. **Clear browser storage**:
   ```javascript
   // Open browser console (F12) and run:
   localStorage.clear();
   sessionStorage.clear();
   ```

2. **Check browser console** for any errors during login

3. **Try a different browser** or incognito mode

4. **Verify credentials** - make sure you're using exactly:
   - `admin@wu-cms.com` / `password`

### Issue: App not loading

1. **Check if the dev server is running**:
   ```bash
   npm run dev
   ```

2. **Check the correct port** - usually http://localhost:5173 or 5174

3. **Clear node_modules and reinstall**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   npm run dev
   ```

### Issue: Login form not working

1. **Check network tab** in browser dev tools for API calls
2. **Verify mock API** is responding (check console logs)
3. **Try different credentials** from the list above

## 🧪 Test Authentication

Open `test-auth-flow.html` in your browser to run basic authentication tests.

## 📝 Notes

- This is a **frontend-only** version with mock data
- No backend server or database required
- All features are fully functional with simulated data
- Perfect for demonstrations and UI/UX testing
- Authentication state persists in localStorage

---

**Ready to explore healthcare management made simple!** 🏥