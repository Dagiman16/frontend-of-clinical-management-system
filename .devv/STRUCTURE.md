# This file is only for editing file nodes, do not break the structure
## Project Description
WU-CMS (Woldia University Clinical Management System) - A comprehensive healthcare management dashboard for hospitals and medical facilities. Provides real-time monitoring and management of doctors, nurses, patients, rooms, and operational concerns with a beautiful, responsive interface.

## Key Features
- **Dashboard Overview** - Real-time statistics and quick insights
- **Doctors Management** - Complete CRUD operations with search and filters
- **Nurse Management** - Shift tracking and staff monitoring
- **Patient Management** - Admission tracking, status monitoring
- **Room Management** - Availability tracking, equipment monitoring
- **Concerns System** - Issue reporting and resolution tracking
- **Dark/Light Theme** - User preference with smooth transitions
- **Customizable Branding** - Logo text customization
- **Fully Responsive** - Mobile-first design with hamburger menu
- **Professional UI** - WU-CMS official logo integration

## Data Storage
Local Storage: Theme preferences and logo text via Zustand persist
Mock Data: Currently using sample data for all entities

## Devv SDK Integration
None: Pure frontend application with local state management

## Special Requirements
- Mobile-responsive with collapsible sidebar
- WU-CMS official logo image displayed
- No prototype badge
- Professional medical color scheme (cyan/blue theme)
- Accessible on all device sizes

/src
├── assets/          # Static resources directory
│
├── components/      # Components directory
│   ├── ui/         # Pre-installed shadcn/ui components
│
├── hooks/          # Custom Hooks directory
│   ├── use-mobile.ts # Mobile detection Hook
│   └── use-toast.ts  # Toast notification system Hook
│
├── lib/            # Utility library directory
│   └── utils.ts    # Utility functions, including cn function for merging Tailwind classes
│
├── pages/          # Page components directory (React Router structure)
│   ├── HomePage.tsx # Main dashboard with navigation, stats, and tables
│   ├── DoctorsPage.tsx # Doctors management with search, filters, table
│   └── NotFoundPage.tsx # 404 error page
│
├── store/          # State management directory (Zustand)
│   └── settings-store.ts # Theme and logo customization state
│
├── features/       # Feature modules directory (if any)
│   └── [feature-name]/
│       ├── components/
│       ├── hooks/
│       └── types.ts
│
├── App.tsx         # Root component with React Router configuration
│                   # Add new route configurations in this file
│                   # Includes catch-all route (*) for 404 handling
│
├── main.tsx        # Entry file, renders root component and mounts to DOM
│
├── index.css       # WU-CMS design system with professional medical theme
│                   # Includes custom animations, scrollbar styles, glass effects
│                   # Light mode: Soft blue-gray background
│                   # Dark mode: Deep navy with cyan accents
│
└── tailwind.config.js  # Tailwind CSS v3 configuration file