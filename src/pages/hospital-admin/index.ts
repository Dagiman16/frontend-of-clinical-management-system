// Main Dashboard Component
export { default as HospitalAdminDashboard } from './HospitalAdminDashboard';

// Components
export { default as StatsGrid } from './components/StatsGrid';
export { default as QuickActions } from './components/QuickActions';
export { default as DepartmentsList } from './components/DepartmentsList';
export { default as StaffList } from './components/StaffList';
export { default as PendingRegistrations } from './components/PendingRegistrations';

// Dialogs
export { default as AddDepartmentDialog } from './dialogs/AddDepartmentDialog';
export { default as AddStaffDialog } from './dialogs/AddStaffDialog';
export { default as RegistrationDialog } from './dialogs/RegistrationDialog';
export { default as ReportsDialog } from './dialogs/ReportsDialog';

// Hooks
export { useDashboardData } from './hooks/useDashboardData';

// Types
export * from './types';