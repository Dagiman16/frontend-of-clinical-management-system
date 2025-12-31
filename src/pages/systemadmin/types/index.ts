// Super Admin Dashboard Types

export interface Hospital {
  id: string;
  name: string;
  location: string;
  status: 'Active' | 'Inactive' | 'Maintenance';
  adminName: string;
  adminEmail: string;
  totalUsers: number;
  registeredDate: string;
  lastActivity: string;
}

export interface SystemRole {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
  isSystemRole: boolean;
}

export interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: string;
  hospital: string;
  status: 'Active' | 'Inactive' | 'Suspended';
  lastLogin: string;
  createdDate: string;
}

export interface SystemMetrics {
  totalHospitals: number;
  activeHospitals: number;
  totalUsers: number;
  activeUsers: number;
  systemUptime: string;
  databaseHealth: 'Healthy' | 'Warning' | 'Critical';
  serverStatus: 'Online' | 'Offline' | 'Maintenance';
  securityAlerts: number;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  resource: string;
  hospital: string;
  status: 'Success' | 'Failed' | 'Warning';
  details: string;
}

export interface DatabaseBackup {
  id: string;
  timestamp: string;
  size: string;
  status: 'Completed' | 'Failed' | 'In Progress';
  type: 'Manual' | 'Scheduled';
}

export interface SecurityAlert {
  id: string;
  type: 'Login Attempt' | 'Data Access' | 'System Change' | 'Security Breach';
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  message: string;
  timestamp: string;
  resolved: boolean;
}

export interface SystemConfiguration {
  workingHours: {
    start: string;
    end: string;
  };
  sessionTimeout: number;
  passwordPolicy: {
    minLength: number;
    requireSpecialChars: boolean;
    requireNumbers: boolean;
    expiryDays: number;
  };
  backupSchedule: string;
  maintenanceWindow: string;
}