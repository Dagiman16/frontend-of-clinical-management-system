import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Building2, 
  UserPlus, 
  Settings, 
  Database,
  Shield,
  FileText,
  Users,
  Cog,
  Calendar,
  Heart,
  Stethoscope,
  Activity,
  BarChart3,
  Zap,
  HardDrive,
  AlertTriangle
} from 'lucide-react';

interface SuperAdminActionsProps {
  onCreateHospital: () => void;
  onManageRoles: () => void;
  onSystemSettings: () => void;
  onDatabaseBackup: () => void;
  onViewAuditLogs: () => void;
  onSecurityCenter: () => void;
  onUserManagement: () => void;
  onSystemMonitoring: () => void;
  onPatientManagement?: () => void;
  onAppointmentManagement?: () => void;
  securityAlertsCount: number;
}

function SuperAdminActions({
  onCreateHospital,
  onManageRoles,
  onSystemSettings,
  onDatabaseBackup,
  onViewAuditLogs,
  onSecurityCenter,
  onUserManagement,
  onSystemMonitoring,
  onPatientManagement,
  onAppointmentManagement,
  securityAlertsCount
}: SuperAdminActionsProps) {
  return (
    <div className="mb-8 space-y-8">
      {/* System Administration - Primary Actions */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              System Administration
            </h2>
            <p className="text-sm text-muted-foreground">
              Core system management and configuration
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group border-blue-200 hover:border-blue-300" onClick={onCreateHospital}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Building2 className="h-8 w-8 text-blue-600 group-hover:text-blue-700 transition-colors" />
                <Badge variant="secondary" className="bg-blue-100 text-blue-700">Primary</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-lg mb-2">Hospital Management</CardTitle>
              <CardDescription>
                Create and manage hospital facilities
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group border-green-200 hover:border-green-300" onClick={onUserManagement}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Users className="h-8 w-8 text-green-600 group-hover:text-green-700 transition-colors" />
                <Badge variant="secondary" className="bg-green-100 text-green-700">Core</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-lg mb-2">User Management</CardTitle>
              <CardDescription>
                Create users and assign roles
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group border-purple-200 hover:border-purple-300" onClick={onManageRoles}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Shield className="h-8 w-8 text-purple-600 group-hover:text-purple-700 transition-colors" />
                <Badge variant="secondary" className="bg-purple-100 text-purple-700">Security</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-lg mb-2">Role Management</CardTitle>
              <CardDescription>
                Configure roles and permissions
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group border-orange-200 hover:border-orange-300" onClick={onSystemSettings}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Settings className="h-8 w-8 text-orange-600 group-hover:text-orange-700 transition-colors" />
                <Badge variant="secondary" className="bg-orange-100 text-orange-700">Config</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-lg mb-2">System Settings</CardTitle>
              <CardDescription>
                Global system configuration
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* System Tools - Secondary Actions */}
      <div>
        <div className="flex items-center mb-4">
          <Cog className="h-5 w-5 text-gray-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            System Tools & Monitoring
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="hover:shadow-md transition-all duration-200 cursor-pointer group" onClick={onSecurityCenter}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <AlertTriangle className="h-6 w-6 text-orange-600 group-hover:text-orange-700 transition-colors" />
                {securityAlertsCount > 0 && (
                  <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-800">
                    {securityAlertsCount}
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-base mb-1">Security Center</CardTitle>
              <CardDescription className="text-xs">
                Monitor security events
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all duration-200 cursor-pointer group" onClick={onDatabaseBackup}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <Database className="h-6 w-6 text-indigo-600 group-hover:text-indigo-700 transition-colors" />
                <Badge variant="outline" className="text-xs">Backup</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-base mb-1">Database Backup</CardTitle>
              <CardDescription className="text-xs">
                System data backup
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all duration-200 cursor-pointer group" onClick={onViewAuditLogs}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <FileText className="h-6 w-6 text-gray-600 group-hover:text-gray-700 transition-colors" />
                <Badge variant="outline" className="text-xs">Logs</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-base mb-1">Audit Logs</CardTitle>
              <CardDescription className="text-xs">
                System activity logs
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all duration-200 cursor-pointer group" onClick={onSystemMonitoring}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <Activity className="h-6 w-6 text-emerald-600 group-hover:text-emerald-700 transition-colors" />
                <Badge variant="outline" className="text-xs">Monitor</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-base mb-1">System Monitor</CardTitle>
              <CardDescription className="text-xs">
                Performance tracking
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Clinical Management System */}
      <div>
        <div className="flex items-center mb-4">
          <Stethoscope className="h-5 w-5 text-teal-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Clinical Management System
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {onPatientManagement && (
            <Card className="hover:shadow-md transition-all duration-200 cursor-pointer group border-teal-200 hover:border-teal-300" onClick={onPatientManagement}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Heart className="h-6 w-6 text-teal-600 group-hover:text-teal-700 transition-colors" />
                  <Badge variant="outline" className="text-xs bg-teal-50 text-teal-700">Clinical</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-base mb-1">Patient Records</CardTitle>
                <CardDescription className="text-xs">
                  Manage patient information
                </CardDescription>
              </CardContent>
            </Card>
          )}

          {onAppointmentManagement && (
            <Card className="hover:shadow-md transition-all duration-200 cursor-pointer group border-sky-200 hover:border-sky-300" onClick={onAppointmentManagement}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Calendar className="h-6 w-6 text-sky-600 group-hover:text-sky-700 transition-colors" />
                  <Badge variant="outline" className="text-xs bg-sky-50 text-sky-700">Schedule</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-base mb-1">Appointments</CardTitle>
                <CardDescription className="text-xs">
                  Schedule management
                </CardDescription>
              </CardContent>
            </Card>
          )}

          <Card className="hover:shadow-md transition-all duration-200 cursor-pointer group border-violet-200 hover:border-violet-300" onClick={() => console.log('Medical Records clicked')}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <Stethoscope className="h-6 w-6 text-violet-600 group-hover:text-violet-700 transition-colors" />
                <Badge variant="outline" className="text-xs bg-violet-50 text-violet-700">Records</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-base mb-1">Medical Records</CardTitle>
              <CardDescription className="text-xs">
                Patient medical history
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all duration-200 cursor-pointer group border-amber-200 hover:border-amber-300" onClick={() => console.log('Health Analytics clicked')}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <BarChart3 className="h-6 w-6 text-amber-600 group-hover:text-amber-700 transition-colors" />
                <Badge variant="outline" className="text-xs bg-amber-50 text-amber-700">Analytics</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-base mb-1">Health Analytics</CardTitle>
              <CardDescription className="text-xs">
                Clinical insights
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Additional System Tools */}
      <div>
        <div className="flex items-center mb-4">
          <Zap className="h-5 w-5 text-yellow-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Advanced Tools
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button 
            variant="outline" 
            className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-gray-50 dark:hover:bg-gray-800 text-left"
            onClick={onDatabaseBackup}
          >
            <div className="flex items-center space-x-2">
              <HardDrive className="h-4 w-4 text-blue-600" />
              <span className="font-medium">Backup & Recovery</span>
            </div>
            <span className="text-xs text-muted-foreground">
              Create system backups and restore data
            </span>
          </Button>

          <Button 
            variant="outline" 
            className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-gray-50 dark:hover:bg-gray-800 text-left"
            onClick={() => console.log('Integration Settings clicked')}
          >
            <div className="flex items-center space-x-2">
              <Zap className="h-4 w-4 text-purple-600" />
              <span className="font-medium">Integration Settings</span>
            </div>
            <span className="text-xs text-muted-foreground">
              Configure external integrations
            </span>
          </Button>

          <Button 
            variant="outline" 
            className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-gray-50 dark:hover:bg-gray-800 text-left"
            onClick={() => console.log('Platform Analytics clicked')}
          >
            <div className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4 text-green-600" />
              <span className="font-medium">Platform Analytics</span>
            </div>
            <span className="text-xs text-muted-foreground">
              View comprehensive system analytics
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default SuperAdminActions;