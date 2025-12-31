import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Clock, 
  User, 
  Building2,
  CheckCircle,
  AlertTriangle,
  XCircle
} from 'lucide-react';
import { AuditLog } from '../types';

interface RecentActivityProps {
  auditLogs: AuditLog[];
}

function RecentActivity({ auditLogs }: RecentActivityProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Success':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'Warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      case 'Failed':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Success':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Warning':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Recent System Activity</h3>
        <Badge variant="outline" className="text-sm">
          Last 24 hours
        </Badge>
      </div>

      <div className="space-y-4 max-h-96 overflow-y-auto">
        {auditLogs.slice(0, 10).map((log) => (
          <div key={log.id} className="flex items-start gap-4 p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
            <div className="flex-shrink-0 mt-1">
              {getStatusIcon(log.status)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-sm">{log.action}</span>
                <Badge className={getStatusColor(log.status)} variant="outline">
                  {log.status}
                </Badge>
              </div>
              
              <p className="text-sm text-muted-foreground mb-2">
                {log.details}
              </p>
              
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  {log.user}
                </div>
                <div className="flex items-center gap-1">
                  <Building2 className="h-3 w-3" />
                  {log.hospital}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatTimestamp(log.timestamp)}
                </div>
              </div>
            </div>
          </div>
        ))}

        {auditLogs.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No recent activity</p>
          </div>
        )}
      </div>
    </Card>
  );
}

export default RecentActivity;