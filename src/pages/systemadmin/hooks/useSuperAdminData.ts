import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/useAuthStore';
import {
  Hospital,
  SystemRole,
  SystemUser,
  SystemMetrics,
  AuditLog,
  DatabaseBackup,
  SecurityAlert,
  SystemConfiguration
} from '../types';

export function useSuperAdminData() {
  const { token } = useAuthStore();
  
  // State for real data from database
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [systemRoles, setSystemRoles] = useState<SystemRole[]>([]);
  const [systemUsers, setSystemUsers] = useState<SystemUser[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [securityAlerts, setSecurityAlerts] = useState<SecurityAlert[]>([]);
  const [systemMetrics, setSystemMetrics] = useState<SystemMetrics>({
    totalHospitals: 0,
    activeHospitals: 0,
    totalUsers: 0,
    activeUsers: 0,
    systemUptime: '0 days',
    databaseHealth: 'Unknown',
    serverStatus: 'Unknown',
    securityAlerts: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all data on component mount
  useEffect(() => {
    if (token) {
      fetchAllData();
    }
  }, [token]);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch data in parallel
      const [
        hospitalsResponse,
        usersResponse,
        rolesResponse,
        auditResponse,
        systemOverviewResponse,
        securityResponse
      ] = await Promise.all([
        api.hospitals.getAll({}, token),
        api.users.getAll({}, token),
        api.roles.getAll(token),
        api.audit.getLogs({ limit: 10 }, token),
        api.system.getOverview(token),
        api.security.getDashboard(token)
      ]);

      // Transform and set hospitals data
      if (hospitalsResponse.success) {
        const hospitalsData = hospitalsResponse.data.hospitals || hospitalsResponse.data || [];
        const transformedHospitals: Hospital[] = hospitalsData.map((hospital: any) => ({
          id: hospital._id,
          name: hospital.name,
          location: `${hospital.address?.city || 'Unknown'}, ${hospital.address?.country || 'Ethiopia'}`,
          status: hospital.status === 'active' ? 'Active' : 
                  hospital.status === 'inactive' ? 'Inactive' : 'Maintenance',
          adminName: hospital.adminName || 'Not Assigned',
          adminEmail: hospital.adminEmail || 'Not Assigned',
          totalUsers: hospital.totalUsers || 0,
          registeredDate: new Date(hospital.createdAt).toISOString().split('T')[0],
          lastActivity: hospital.updatedAt || hospital.createdAt
        }));
        setHospitals(transformedHospitals);
      }

      // Transform and set users data
      if (usersResponse.success) {
        const transformedUsers: SystemUser[] = usersResponse.data.users?.map((user: any) => ({
          id: user._id,
          name: `${user.firstName} ${user.lastName}`,
          email: user.email,
          role: user.role === 'super_admin' ? 'Super Admin' :
                user.role === 'hospital_admin' ? 'Hospital Admin' :
                user.role === 'doctor' ? 'Doctor' :
                user.role === 'nurse' ? 'Nurse' :
                user.role === 'receptionist' ? 'Receptionist' :
                user.role,
          hospital: user.hospital?.name || 'System Wide',
          status: user.isActive ? 'Active' : 'Inactive',
          lastLogin: user.lastLogin || null,
          createdDate: new Date(user.createdAt).toISOString().split('T')[0]
        })) || [];
        setSystemUsers(transformedUsers);
      }

      // Transform and set roles data
      if (rolesResponse.success) {
        const transformedRoles: SystemRole[] = rolesResponse.data.map((role: any) => ({
          id: role._id,
          name: role.name,
          description: role.description,
          permissions: role.permissions || [],
          userCount: role.userCount || 0,
          isSystemRole: role.isSystemRole || false
        }));
        setSystemRoles(transformedRoles);
      }

      // Transform and set audit logs
      if (auditResponse.success) {
        const transformedAuditLogs: AuditLog[] = auditResponse.data.logs?.map((log: any) => ({
          id: log._id,
          timestamp: log.timestamp,
          user: log.userId?.firstName && log.userId?.lastName 
            ? `${log.userId.firstName} ${log.userId.lastName}` 
            : log.userId?.email || 'System',
          action: log.action.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
          resource: log.resource,
          hospital: log.userId?.hospital?.name || 'System Wide',
          status: log.status === 'SUCCESS' ? 'Success' : 
                  log.status === 'FAILED' ? 'Failed' : 'Pending',
          details: typeof log.details === 'object' 
            ? JSON.stringify(log.details) 
            : log.details || 'No details available'
        })) || [];
        setAuditLogs(transformedAuditLogs);
      }

      // Set system metrics from overview
      if (systemOverviewResponse.success) {
        const overview = systemOverviewResponse.data;
        const newMetrics: SystemMetrics = {
          totalHospitals: overview.hospitals?.total || 0,
          activeHospitals: overview.hospitals?.total || 0, // Assume all are active for now
          totalUsers: overview.users?.total || 0,
          activeUsers: overview.users?.active24h || 0,
          systemUptime: formatUptime(overview.system?.uptime || 0),
          databaseHealth: 'Healthy', // Can be enhanced with actual health check
          serverStatus: 'Online',
          securityAlerts: overview.security?.failedLogins24h || 0
        };
        setSystemMetrics(newMetrics);
      }

      // Set security alerts
      if (securityResponse.success) {
        const security = securityResponse.data;
        const alerts: SecurityAlert[] = [];
        
        // Add failed login alerts
        if (security.failedLogins?.last24h > 5) {
          alerts.push({
            id: 'failed-logins',
            type: 'Login Attempt',
            severity: security.failedLogins.last24h > 20 ? 'High' : 'Medium',
            message: `${security.failedLogins.last24h} failed login attempts in the last 24 hours`,
            timestamp: new Date().toISOString(),
            resolved: false
          });
        }

        // Add locked accounts alert
        if (security.lockedAccounts > 0) {
          alerts.push({
            id: 'locked-accounts',
            type: 'Account Security',
            severity: 'High',
            message: `${security.lockedAccounts} user accounts are currently locked`,
            timestamp: new Date().toISOString(),
            resolved: false
          });
        }

        setSecurityAlerts(alerts);
      }

    } catch (error: any) {
      console.error('Error fetching dashboard data:', error);
      setError(error.message || 'Failed to load dashboard data');
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  // Helper function to format uptime
  const formatUptime = (seconds: number): string => {
    const days = Math.floor(seconds / (24 * 60 * 60));
    const hours = Math.floor((seconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((seconds % (60 * 60)) / 60);
    
    if (days > 0) {
      return `${days} days, ${hours} hours`;
    } else if (hours > 0) {
      return `${hours} hours, ${minutes} minutes`;
    } else {
      return `${minutes} minutes`;
    }
  };

  // Handlers that interact with the database
  const handleCreateHospital = async (hospitalData: Omit<Hospital, 'id'>) => {
    try {
      const response = await api.hospitals.create({
        name: hospitalData.name,
        type: 'hospital', // Default type
        status: 'active',
        address: {
          street: '',
          city: hospitalData.location.split(',')[0] || '',
          state: '',
          country: hospitalData.location.split(',')[1]?.trim() || 'Ethiopia',
          zipCode: ''
        },
        adminName: hospitalData.adminName,
        adminEmail: hospitalData.adminEmail,
        phone: '',
        website: '',
        description: '',
        capacity: {
          beds: 0,
          icu: 0,
          emergency: 0
        },
        departments: [],
        services: []
      }, token);

      if (response.success) {
        toast.success('Hospital created successfully');
        // Refresh data to get updated counts
        await fetchAllData();
      } else {
        throw new Error(response.message || 'Failed to create hospital');
      }
    } catch (error: any) {
      console.error('Error creating hospital:', error);
      toast.error(error.message || 'Failed to create hospital');
    }
  };

  const handleUpdateHospital = async (id: string, updates: Partial<Hospital>) => {
    try {
      const response = await api.hospitals.update(id, {
        name: updates.name,
        status: updates.status?.toLowerCase(),
        adminName: updates.adminName,
        adminEmail: updates.adminEmail
      }, token);

      if (response.success) {
        toast.success('Hospital updated successfully');
        // Refresh data
        await fetchAllData();
      } else {
        throw new Error(response.message || 'Failed to update hospital');
      }
    } catch (error: any) {
      console.error('Error updating hospital:', error);
      toast.error(error.message || 'Failed to update hospital');
    }
  };

  const handleCreateRole = async (roleData: Omit<SystemRole, 'id' | 'userCount'>) => {
    try {
      const response = await api.roles.create({
        name: roleData.name,
        description: roleData.description,
        permissions: roleData.permissions,
        isSystemRole: roleData.isSystemRole
      }, token);

      if (response.success) {
        toast.success('Role created successfully');
        await fetchAllData();
      } else {
        throw new Error(response.message || 'Failed to create role');
      }
    } catch (error: any) {
      console.error('Error creating role:', error);
      toast.error(error.message || 'Failed to create role');
    }
  };

  const handleCreateUser = async (userData: Omit<SystemUser, 'id' | 'createdDate'>) => {
    try {
      const response = await api.users.create({
        firstName: userData.name.split(' ')[0],
        lastName: userData.name.split(' ').slice(1).join(' '),
        email: userData.email,
        role: userData.role.toLowerCase().replace(' ', '_'),
        password: 'TempPassword123!', // Temporary password
        isActive: userData.status === 'Active'
      }, token);

      if (response.success) {
        toast.success('User created successfully');
        await fetchAllData();
      } else {
        throw new Error(response.message || 'Failed to create user');
      }
    } catch (error: any) {
      console.error('Error creating user:', error);
      toast.error(error.message || 'Failed to create user');
    }
  };

  const handleDatabaseBackup = async () => {
    try {
      const response = await api.backup.create({
        type: 'mongodb',
        includeUploads: false
      }, token);

      if (response.success) {
        toast.success('Database backup initiated successfully');
        // Refresh audit logs to show the backup action
        await fetchAllData();
      } else {
        throw new Error(response.message || 'Failed to initiate backup');
      }
    } catch (error: any) {
      console.error('Error creating backup:', error);
      toast.error(error.message || 'Failed to initiate database backup');
    }
  };

  const handleResolveAlert = (alertId: string) => {
    setSecurityAlerts(alerts => 
      alerts.map(alert => 
        alert.id === alertId ? { ...alert, resolved: true } : alert
      )
    );
    toast.success('Security alert resolved');
  };

  // Refresh data function
  const refreshData = () => {
    fetchAllData();
  };

  return {
    hospitals,
    systemRoles,
    systemUsers,
    auditLogs,
    securityAlerts,
    systemMetrics,
    loading,
    error,
    handlers: {
      handleCreateHospital,
      handleUpdateHospital,
      handleCreateRole,
      handleCreateUser,
      handleDatabaseBackup,
      handleResolveAlert,
      refreshData
    }
  };
}