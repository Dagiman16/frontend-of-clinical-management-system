import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Building2, 
  Users, 
  Activity, 
  Shield, 
  Server, 
  Database,
  AlertTriangle,
  Clock
} from 'lucide-react';
import { SystemMetrics } from '../types';

interface SystemMetricsGridProps {
  metrics: SystemMetrics;
}

function SystemMetricsGrid({ metrics }: SystemMetricsGridProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Online':
      case 'Healthy':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Warning':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Critical':
      case 'Offline':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Total Hospitals */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Total Hospitals</p>
            <p className="text-3xl font-bold">{metrics.totalHospitals}</p>
            <p className="text-sm text-green-600">
              {metrics.activeHospitals} active
            </p>
          </div>
          <div className="p-3 bg-blue-100 rounded-full dark:bg-blue-900">
            <Building2 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
        </div>
      </Card>

      {/* Total Users */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Total Users</p>
            <p className="text-3xl font-bold">{metrics.totalUsers}</p>
            <p className="text-sm text-green-600">
              {metrics.activeUsers} active
            </p>
          </div>
          <div className="p-3 bg-green-100 rounded-full dark:bg-green-900">
            <Users className="h-6 w-6 text-green-600 dark:text-green-400" />
          </div>
        </div>
      </Card>

      {/* System Status */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">System Status</p>
            <div className="flex items-center gap-2 mt-2">
              <Badge className={getStatusColor(metrics.serverStatus)}>
                {metrics.serverStatus}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Uptime: {metrics.systemUptime}
            </p>
          </div>
          <div className="p-3 bg-purple-100 rounded-full dark:bg-purple-900">
            <Server className="h-6 w-6 text-purple-600 dark:text-purple-400" />
          </div>
        </div>
      </Card>

      {/* Security Alerts */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Security Alerts</p>
            <p className="text-3xl font-bold">{metrics.securityAlerts}</p>
            <div className="flex items-center gap-2 mt-1">
              <Badge className={getStatusColor(metrics.databaseHealth)}>
                DB: {metrics.databaseHealth}
              </Badge>
            </div>
          </div>
          <div className="p-3 bg-orange-100 rounded-full dark:bg-orange-900">
            <Shield className="h-6 w-6 text-orange-600 dark:text-orange-400" />
          </div>
        </div>
      </Card>
    </div>
  );
}

export default SystemMetricsGrid;