# Hospital Admin Dashboard

This folder contains the Hospital/Clinic Admin Dashboard implementation, organized into a clean, maintainable structure.

## 📁 Folder Structure

```
hospital-admin/
├── components/           # Reusable UI components
│   ├── StatsGrid.tsx            # Dashboard statistics cards
│   ├── QuickActions.tsx         # Quick action buttons
│   ├── DepartmentsList.tsx      # Department management view
│   ├── StaffList.tsx            # Staff directory component
│   └── PendingRegistrations.tsx # Registration approval queue
├── dialogs/             # Modal dialogs
│   ├── AddDepartmentDialog.tsx  # Add new department form
│   ├── AddStaffDialog.tsx       # Add new staff form
│   ├── RegistrationDialog.tsx   # Review registrations
│   └── ReportsDialog.tsx        # Hospital reports & analytics
├── hooks/               # Custom React hooks
│   └── useDashboardData.ts      # Data management hook
├── styles/              # CSS stylesheets
│   └── HospitalAdminDashboard.css # Main dashboard styles
├── types/               # TypeScript type definitions
│   └── index.ts                 # All interface definitions
├── HospitalAdminDashboard.tsx   # Main dashboard component
├── index.ts             # Barrel exports
└── README.md            # This documentation
```

## 🎯 Role-Based Access

**Hospital/Clinic Administrator** responsibilities:
- ✅ Manage departments (add, view, monitor)
- ✅ Add doctors, nurses, and staff
- ✅ View reports & statistics
- ✅ Approve staff registrations
- ❌ No system-level configuration access

## 🧩 Component Architecture

### Main Dashboard (`HospitalAdminDashboard.tsx`)
- Orchestrates all child components
- Manages dialog states
- Handles search and filtering

### Components (`/components`)
- **StatsGrid**: Real-time hospital statistics
- **QuickActions**: Fast access to common tasks
- **DepartmentsList**: Department overview with filtering
- **StaffList**: Recent staff additions
- **PendingRegistrations**: Staff approval queue

### Dialogs (`/dialogs`)
- **AddDepartmentDialog**: Create new departments
- **AddStaffDialog**: Add new staff members
- **RegistrationDialog**: Review and approve registrations
- **ReportsDialog**: Hospital analytics and reports

### Data Management (`/hooks`)
- **useDashboardData**: Centralized state management
  - Mock data for demonstration
  - CRUD operations for departments/staff
  - Statistics calculations
  - Event handlers

### Types (`/types`)
- **Department**: Department data structure
- **StaffMember**: Staff information
- **PendingRegistration**: Registration requests
- **DashboardStats**: Calculated statistics
- **NewDepartment/NewStaff**: Form data types

## 🎨 Styling

### CSS Organization (`/styles`)
- **Responsive design**: Mobile-first approach
- **CSS Custom Properties**: Theme-aware colors
- **Component-specific styles**: Organized by feature
- **Dark/Light theme support**: Automatic theme switching

### Key Style Features
- Hospital-appropriate color scheme (blue, green, orange, purple)
- Status indicators for departments and staff
- Role-based badge colors
- Interactive hover states
- Loading and empty states

## 🔧 Usage

### Import the main component:
```typescript
import { HospitalAdminDashboard } from '@/pages/hospital-admin';
```

### Import specific components:
```typescript
import { 
  StatsGrid, 
  QuickActions, 
  DepartmentsList 
} from '@/pages/hospital-admin';
```

### Use the data hook:
```typescript
import { useDashboardData } from '@/pages/hospital-admin';

function MyComponent() {
  const { departments, stats, handlers } = useDashboardData();
  // ... component logic
}
```

## 🚀 Features

### Dashboard Overview
- Real-time statistics (staff count, patients, occupancy)
- Quick action buttons for common tasks
- Search functionality across departments and staff
- Notification badges for pending approvals

### Department Management
- View all departments with status indicators
- Filter by department status (Active, Maintenance, Closed)
- Monitor occupancy rates and capacity
- Add new departments with validation

### Staff Management
- View recent staff additions
- Role-based organization (Doctor, Nurse, Staff)
- Status tracking (Active, On Leave, Inactive)
- Add new staff with department assignment

### Registration Approvals
- Review pending staff registrations
- Detailed applicant information
- Approve or reject with feedback
- Queue management with priority indicators

### Reports & Analytics
- Department performance metrics
- Staff analytics and growth trends
- Patient flow statistics
- Export capabilities for reporting

## 🔄 Data Flow

1. **useDashboardData** hook manages all state
2. **Main Dashboard** receives data and handlers
3. **Components** receive props and trigger events
4. **Dialogs** handle form submissions
5. **Handlers** update state and show notifications

## 📱 Responsive Design

- **Mobile**: Single column layout, collapsible sections
- **Tablet**: Two-column grid, optimized spacing
- **Desktop**: Full multi-column layout with side panels

## 🎯 Future Enhancements

- [ ] Real API integration
- [ ] Advanced filtering and sorting
- [ ] Data export functionality
- [ ] Real-time notifications
- [ ] Advanced analytics charts
- [ ] Staff scheduling integration
- [ ] Department resource management