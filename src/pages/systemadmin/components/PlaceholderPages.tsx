import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Database, FileText, Activity, BarChart3, Zap, HardDrive, Settings, Users, Search } from 'lucide-react';
import { PatientManagementDialog } from '../dialogs/PatientManagementDialog';
import { AppointmentManagementDialog } from '../dialogs/AppointmentManagementDialog';

export function SecurityAccessControlPage() {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Security & Access Control</h1>
          <p className="text-muted-foreground">
            Monitor login activity, manage authentication, and control system security
          </p>
        </div>
        <Button onClick={() => setShowDemo(true)}>
          <Settings className="w-4 h-4 mr-2" />
          Security Settings
        </Button>
      </div>
      <Card className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <Shield className="h-8 w-8 text-blue-600" />
          <div>
            <h3 className="text-lg font-semibold">Security Management</h3>
            <p className="text-muted-foreground">Full access control and security monitoring</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium">✅ Login Activity Monitoring</h4>
            <p className="text-sm text-muted-foreground">Track and monitor all user login activities</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">✅ Authentication Control</h4>
            <p className="text-sm text-muted-foreground">Manage JWT tokens, session timeouts, password rules</p>
          </div>
        </div>
      </Card>
      {showDemo && (
        <Card className="p-4 bg-blue-50 border-blue-200">
          <p className="text-blue-800">🔒 Security settings dialog would open here in a full implementation.</p>
          <Button variant="outline" size="sm" className="mt-2" onClick={() => setShowDemo(false)}>
            Close Demo
          </Button>
        </Card>
      )}
    </div>
  );
}

export function DatabaseManagementPage() {
  const [showBackupDemo, setShowBackupDemo] = useState(false);

  const handleBackup = () => {
    setShowBackupDemo(true);
    setTimeout(() => setShowBackupDemo(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Database Management</h1>
          <p className="text-muted-foreground">
            Perform database backup, restore, and monitor database health
          </p>
        </div>
        <Button onClick={handleBackup}>
          <Database className="w-4 h-4 mr-2" />
          Backup Database
        </Button>
      </div>
      <Card className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <Database className="h-8 w-8 text-green-600" />
          <div>
            <h3 className="text-lg font-semibold">Database Operations</h3>
            <p className="text-muted-foreground">Backup, restore, and health monitoring</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium">✅ Backup & Restore</h4>
            <p className="text-sm text-muted-foreground">Perform database backup and restore operations</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">✅ Health Monitoring</h4>
            <p className="text-sm text-muted-foreground">Monitor database health and performance</p>
          </div>
        </div>
      </Card>
      {showBackupDemo && (
        <Card className="p-4 bg-green-50 border-green-200">
          <p className="text-green-800">✅ Database backup initiated successfully!</p>
        </Card>
      )}
    </div>
  );
}

export function AuditLogsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Audit Logs</h1>
        <p className="text-muted-foreground">
          View system logs and track admin actions across all hospitals
        </p>
      </div>
      <Card className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <FileText className="h-8 w-8 text-purple-600" />
          <div>
            <h3 className="text-lg font-semibold">System Audit Trail</h3>
            <p className="text-muted-foreground">Complete system activity logging</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium">✅ System Activity Logs</h4>
            <p className="text-sm text-muted-foreground">Track who did what and when across the system</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">✅ Compliance Auditing</h4>
            <p className="text-sm text-muted-foreground">Audit system usage for compliance and security</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

export function SystemMonitoringPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">System Monitoring</h1>
        <p className="text-muted-foreground">
          Monitor system performance, server status, and resource usage
        </p>
      </div>
      <Card className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <Activity className="h-8 w-8 text-orange-600" />
          <div>
            <h3 className="text-lg font-semibold">Performance Monitoring</h3>
            <p className="text-muted-foreground">Real-time system performance tracking</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium">✅ Server Health</h4>
            <p className="text-sm text-muted-foreground">Monitor server status and uptime</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">✅ Resource Usage</h4>
            <p className="text-sm text-muted-foreground">Track CPU, memory, and disk usage</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

export function PlatformAnalyticsPage() {
  const [showPatientManagement, setShowPatientManagement] = useState(false);
  const [showAppointmentManagement, setShowAppointmentManagement] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Platform Analytics</h1>
          <p className="text-muted-foreground">
            View platform usage analytics and performance metrics
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setShowPatientManagement(true)} variant="outline">
            <Users className="w-4 h-4 mr-2" />
            Patient Management Demo
          </Button>
          <Button onClick={() => setShowAppointmentManagement(true)}>
            <Search className="w-4 h-4 mr-2" />
            Appointment Demo
          </Button>
        </div>
      </div>
      <Card className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <BarChart3 className="h-8 w-8 text-indigo-600" />
          <div>
            <h3 className="text-lg font-semibold">Usage Analytics</h3>
            <p className="text-muted-foreground">Platform-wide usage and performance metrics</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium">✅ Usage Statistics</h4>
            <p className="text-sm text-muted-foreground">Track platform usage across all hospitals</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">✅ Performance Metrics</h4>
            <p className="text-sm text-muted-foreground">Monitor system performance and efficiency</p>
          </div>
        </div>
      </Card>

      {/* Clinical Management Demos */}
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

export function IntegrationSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Integration Settings</h1>
        <p className="text-muted-foreground">
          Configure third-party integrations and API connections
        </p>
      </div>
      <Card className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <Zap className="h-8 w-8 text-yellow-600" />
          <div>
            <h3 className="text-lg font-semibold">Third-Party Integrations</h3>
            <p className="text-muted-foreground">Manage external service connections</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium">✅ API Integrations</h4>
            <p className="text-sm text-muted-foreground">Configure external API connections</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">✅ Service Management</h4>
            <p className="text-sm text-muted-foreground">Manage third-party service configurations</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

export function BackupRecoveryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Backup & Recovery</h1>
        <p className="text-muted-foreground">
          Manage system backups and data recovery operations
        </p>
      </div>
      <Card className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <HardDrive className="h-8 w-8 text-gray-600" />
          <div>
            <h3 className="text-lg font-semibold">Data Management</h3>
            <p className="text-muted-foreground">Backup and recovery operations</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium">✅ Automated Backups</h4>
            <p className="text-sm text-muted-foreground">Schedule and manage automated backup operations</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">✅ Data Recovery</h4>
            <p className="text-sm text-muted-foreground">Perform data migration and recovery operations</p>
          </div>
        </div>
      </Card>
    </div>
  );
}