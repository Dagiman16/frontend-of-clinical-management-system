# WU-CMS Frontend - Woldia University Clinical Management System

A modern, responsive Clinical Management System frontend built with React, TypeScript, and Tailwind CSS. This is a **frontend-only** version that runs with mock data and doesn't require a backend server.

## 🚀 Current Status

✅ **Frontend-Only Mode**: Runs with mock data, no backend required  
✅ **All Features Working**: Complete UI/UX with simulated functionality  
✅ **Ready to Use**: Just install and run!  

## 🏥 System Overview

**WU-CMS Frontend** is a complete clinical management system interface featuring:

- **Super Admin Dashboard**: System-wide control and monitoring
- **Role-Based Access Control**: Different interfaces for different user roles
- **Hospital Management**: Multi-facility support with centralized administration
- **User Management**: Comprehensive user creation and permission system
- **Real-time Monitoring**: System health, audit logs, and security alerts
- **Modern UI/UX**: Responsive design with dark/light mode support
- **Mock Data Integration**: Realistic data simulation for demonstration

## 🔐 Demo Login Credentials

**Super Admin Account**:
- **Email**: `admin@wu-cms.com`
- **Password**: `password`
- **Role**: Super Admin (System Owner)

**Hospital Admin Account**:
- **Email**: `hospital.admin@wu-cms.com`
- **Password**: `password`
- **Role**: Hospital Administrator

**Doctor Account**:
- **Email**: `doctor@wu-cms.com`
- **Password**: `password`
- **Role**: Doctor

## 🛠 Tech Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with shadcn/ui
- **State Management**: Zustand
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Data**: Mock API with realistic simulation

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Frontend will run on: http://localhost:5173

### 3. Access the System
1. Open http://localhost:5173
2. Login with any of the demo credentials above
3. Explore the different dashboards and features

### 4. Build for Production
```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
wu-cms-frontend/
├── src/                       # React Frontend Source
│   ├── pages/                 # Role-based page organization
│   │   ├── systemadmin/       # Super Admin pages & components
│   │   ├── hospital-admin/    # Hospital Admin pages
│   │   ├── doctor/            # Doctor pages
│   │   ├── personnel/         # Personnel pages
│   │   ├── laboratory/        # Laboratory pages
│   │   ├── auth/              # Authentication pages
│   │   └── common/            # Shared pages
│   ├── lib/                   # Mock API and utilities
│   ├── components/            # Reusable UI components
│   ├── store/                 # State management (Zustand)
│   └── App.tsx                # Main application component
├── public/                    # Static assets
├── index.html                 # HTML entry point
├── vite.config.ts            # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
└── README.md                 # This file
```

## 🎯 Key Features

### Super Admin Dashboard
- **System Metrics**: Real-time statistics and monitoring (simulated)
- **Hospital Management**: Create and manage multiple facilities
- **User Management**: Role-based user creation and permissions
- **System Configuration**: Global settings and preferences
- **Security Center**: Monitor security events and access control
- **Database Management**: Backup, maintenance, and monitoring
- **Audit Logs**: Complete activity tracking and compliance

### Hospital Admin Dashboard
- **Department Management**: Add and manage hospital departments
- **Staff Management**: Add doctors, nurses, and administrative staff
- **Registration Approvals**: Review and approve new staff registrations
- **Reports & Analytics**: View comprehensive hospital statistics

### Working Features
All buttons, forms, and interactions are fully functional with mock data:
- ✅ Create Hospital Dialog
- ✅ Add User Dialog  
- ✅ Manage Roles Dialog
- ✅ System Settings Dialog
- ✅ Patient Management Dialog
- ✅ Appointment Management Dialog
- ✅ Profile Management
- ✅ Authentication Flow
- ✅ Role-Based Navigation

### Role-Based Organization
- **Super Admin**: System-wide control and monitoring
- **Hospital Admin**: Single facility management
- **Doctor**: Patient care and medical records
- **Personnel**: Basic access and operations
- **Laboratory**: Lab management and results

## 🔧 Development

### Available Scripts
```bash
npm run dev         # Start development server
npm run build       # Build for production
npm run preview     # Preview production build
npm run lint        # Run ESLint
```

### Mock Data
The application uses a comprehensive mock API that simulates:
- User authentication and management
- Hospital and department data
- Patient and appointment records
- System statistics and health metrics
- Audit logs and security events

### Customization
- **Mock Data**: Edit `src/lib/api.ts` to modify mock data
- **Styling**: Customize `tailwind.config.js` and component styles
- **Features**: Add new pages and components following the existing structure
- **Roles**: Extend role-based access in `src/store/useAuthStore.ts`

## 🎨 UI/UX Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Dark/Light Mode**: Complete theme support with smooth transitions
- **Modern Components**: Built with shadcn/ui component library
- **Smooth Animations**: Framer Motion for enhanced user experience
- **Accessible**: WCAG compliant with proper ARIA labels
- **Fast Loading**: Optimized with Vite for quick development and builds

## 🔍 Demo Features

### Authentication
- Login/logout functionality with mock validation
- Role-based redirects after login
- Session management with localStorage
- Password change simulation

### Dashboard Analytics
- Real-time metrics simulation
- Interactive charts and graphs
- System health monitoring
- User activity tracking

### Management Interfaces
- Hospital creation and management
- User role assignment
- Department organization
- Patient and appointment tracking

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Static Hosting
The built files in `dist/` can be deployed to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any web server

### Environment Variables
Create a `.env` file for customization:
```env
VITE_MODE=frontend-only
VITE_APP_NAME=WU-CMS Frontend
VITE_APP_VERSION=1.0.0
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Follow the existing code structure and patterns
4. Add proper TypeScript types
5. Update documentation
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

**WU-CMS Frontend** - A complete healthcare management interface  
*Ready to use, no backend required!*

