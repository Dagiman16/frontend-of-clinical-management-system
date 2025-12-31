import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Bell, Shield, AlertTriangle, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useAuthStore } from '@/store/useAuthStore';
import { useNavigate } from 'react-router-dom';

// Components
import SystemMetricsGrid from './components/SystemMetricsGrid';
import SuperAdminActions from './components/SuperAdminActions';
import HospitalsList from './components/HospitalsList';
import RecentActivity from './components/RecentActivity';

// Dialogs
import { CreateHospitalDialog, type HospitalFormData } from './dialogs/CreateHospitalDialog';
import { AddUserDialog, type UserFormData } from './dialogs/AddUserDialog';
import { ManageRolesDialog } from './dialogs/ManageRolesDialog';
import { SystemSettingsDialog } from './dialogs/SystemSettingsDialog';
import { PatientManagementDialog } from './dialogs/PatientManagementDialog';
import { AppointmentManagementDialog } from './dialogs/AppointmentManagementDialog';

// Data and Types
import { useSuperAdminData } from './hooks/useSuperAdminData';
import { Hospital } from './types';

// Styles
import './styles/SuperAdminDashboard.css';

function SuperAdminDashboard() {
  const { user, logout, token, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  // Dialog states
  const [showCreateHospital, setShowCreateHospital] = useState(false);
  const [showAddUser, setShowAddUser] = useState(false);
  const [showManageRoles, setShowManageRoles] = useState(false);
  const [showSystemSettings, setShowSystemSettings] = useState(false);
  const [showPatientManagement, setShowPatientManagement] = useState(false);
  const [showAppointmentManagement, setShowAppointmentManagement] = useState(false);

  // Data from database
  const {
    hospitals,
    auditLogs,
    systemMetrics,
    loading,
    error,
    handlers
  } = useSuperAdminData();

  // Authentication and authorization checks
  useEffect(() => {
    // Check if user is authenticated
    if (!isAuthenticated || !token) {
      setAuthError('Authentication required. Please login to access the Super Admin Dashboard.');
      return;
    }

    // Check if token is valid (not the frontend-only token)
    if (token === 'frontend-only-token') {
      setAuthError('JWT authentication required. Please login with valid credentials.');
      return;
    }

    // Check if user has Super Admin role
    if (!user || (user.role !== 'Super Admin' && user.role !== 'super_admin')) {
      setAuthError('Super Admin access required. Your current role does not have permission to access this dashboard.');
      return;
    }

    // Clear any previous auth errors
    setAuthError(null);
  }, [user, token, isAuthenticated]);

  // Handle logout
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // If there's an authentication error, show access denied
  if (authError) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-950 p-4">
        <div className="max-w-md w-full">
          <Alert variant="default" className="mb-6">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription className="ml-2">
              {authError}
            </AlertDescription>
          </Alert>
          
          <div className="text-center space-y-4">
            <div className="w-20 h-20 mx-auto bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
              <Shield className="w-10 h-10 text-gray-600 dark:text-gray-400" />
            </div>
            
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Access Denied
            </h1>
            
            <p className="text-gray-600 dark:text-gray-400">
              You need Super Admin privileges and valid JWT authentication to access this dashboard.
            </p>
            
            <div className="space-y-2">
              <Button 
                onClick={() => navigate('/login')} 
                className="w-full"
              >
                Login with Super Admin Account
              </Button>
              
              <Button 
                variant="outline" 
                onClick={() => window.history.back()}
                className="w-full"
              >
                Go Back
              </Button>
            </div>
            
            <div className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
              <p className="font-medium mb-1">System Admin Credentials:</p>
              <p>Email: dagimsewnet16@gmail.com</p>
              <p>Password: 16Dagi@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show loading state while fetching data
  if (loading) {
    return (
      <div className="super-admin-dashboard min-h-screen bg-gray-50 dark:bg-gray-950">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading dashboard data...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error state if data loading failed
  if (error) {
    return (
      <div className="super-admin-dashboard min-h-screen bg-gray-50 dark:bg-gray-950">
        <div className="flex items-center justify-center min-h-screen p-4">
          <div className="max-w-md w-full text-center space-y-4">
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription className="ml-2">
                {error}
              </AlertDescription>
            </Alert>
            <Button onClick={handlers.refreshData} className="w-full">
              Retry Loading Data
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const handleCreateHospital = (hospitalData: HospitalFormData) => {
    handlers.handleCreateHospital({
      name: hospitalData.name,
      location: `${hospitalData.city}, ${hospitalData.country}`,
      status: 'Active',
      adminName: hospitalData.adminName,
      adminEmail: hospitalData.adminEmail,
      totalUsers: 0,
      registeredDate: new Date().toISOString().split('T')[0],
      lastActivity: new Date().toISOString()
    });
  };

  const handleAddUser = (userData: UserFormData) => {
    handlers.handleCreateUser({
      name: `${userData.firstName} ${userData.lastName}`,
      email: userData.email,
      role: userData.role,
      hospital: userData.hospital || 'System Wide',
      status: 'Active',
      lastLogin: null
    });
  };

  const handleViewHospital = (hospital: Hospital) => {
    // TODO: Implement hospital details view
    console.log('View hospital:', hospital);
  };

  const handleEditHospital = (hospital: Hospital) => {
    // TODO: Implement hospital edit
    console.log('Edit hospital:', hospital);
  };

  const filteredHospitals = hospitals.filter(hospital =>
    hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    hospital.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    hospital.adminName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="super-admin-dashboard min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Dashboard
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search hospitals, users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            
            {/* Notifications */}
            <Button variant="outline" size="icon" className="relative">
              <Bell className="h-4 w-4" />
              {systemMetrics.securityAlerts > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs px-1">
                  {systemMetrics.securityAlerts}
                </Badge>
              )}
            </Button>
            
            {/* User Profile */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-green-100 border-2 border-green-200 flex items-center justify-center text-green-700">
                <User className="h-4 w-4" />
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">{user?.firstName} {user?.lastName}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 space-y-8">
        {/* System Metrics */}
        <SystemMetricsGrid metrics={systemMetrics} />

        {/* Quick Actions */}
        <SuperAdminActions
          onCreateHospital={() => setShowCreateHospital(true)}
          onManageRoles={() => setShowManageRoles(true)}
          onSystemSettings={() => setShowSystemSettings(true)}
          onDatabaseBackup={handlers.handleDatabaseBackup}
          onViewAuditLogs={() => console.log('View Audit Logs clicked')}
          onSecurityCenter={() => console.log('Security Center clicked')}
          onUserManagement={() => setShowAddUser(true)}
          onSystemMonitoring={() => console.log('System Monitoring clicked')}
          onPatientManagement={() => setShowPatientManagement(true)}
          onAppointmentManagement={() => setShowAppointmentManagement(true)}
          securityAlertsCount={systemMetrics.securityAlerts}
        />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Hospitals List */}
          <div className="lg:col-span-2">
            <HospitalsList
              hospitals={filteredHospitals}
              onViewHospital={handleViewHospital}
              onEditHospital={handleEditHospital}
            />
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-1">
            <RecentActivity auditLogs={auditLogs} />
          </div>
        </div>
      </div>

      {/* Dialogs */}
      <CreateHospitalDialog
        open={showCreateHospital}
        onOpenChange={setShowCreateHospital}
        onSubmit={handleCreateHospital}
      />
      
      <AddUserDialog
        open={showAddUser}
        onOpenChange={setShowAddUser}
        onSubmit={handleAddUser}
      />
      
      <ManageRolesDialog
        open={showManageRoles}
        onOpenChange={setShowManageRoles}
      />
      
      <SystemSettingsDialog
        open={showSystemSettings}
        onOpenChange={setShowSystemSettings}
      />
      
      <PatientManagementDialog
        open={showPatientManagement}
        onOpenChange={setShowPatientManagement}
      />
      
      <AppointmentManagementDialog
        open={showAppointmentManagement}
        onOpenChange={setShowAppointmentManagement}
      />
    </div>
  );
}

export default SuperAdminDashboard;