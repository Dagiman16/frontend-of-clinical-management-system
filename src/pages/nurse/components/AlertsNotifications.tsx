import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  AlertTriangle,
  Bell,
  Clock,
  MapPin,
  User,
  CheckCircle,
  X,
  Heart,
  Pill,
  Stethoscope,
  Phone
} from 'lucide-react';
import { Alert } from '../types';

interface AlertsNotificationsProps {
  alerts: Alert[];
}

const AlertsNotifications: React.FC<AlertsNotificationsProps> = ({ alerts }) => {
  const [acknowledgedAlerts, setAcknowledgedAlerts] = useState<Set<string>>(new Set());

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300 border-red-200';
      case 'Medium': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300 border-orange-200';
      case 'Low': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300 border-gray-200';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Critical Vitals': return <Heart className="w-4 h-4" />;
      case 'Medication Due': return <Pill className="w-4 h-4" />;
      case 'Doctor Request': return <Stethoscope className="w-4 h-4" />;
      case 'Emergency': return <AlertTriangle className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Critical Vitals': return 'text-red-500';
      case 'Medication Due': return 'text-orange-500';
      case 'Doctor Request': return 'text-blue-500';
      case 'Emergency': return 'text-red-600';
      default: return 'text-gray-500';
    }
  };

  const handleAcknowledge = (alertId: string) => {
    setAcknowledgedAlerts(prev => new Set([...prev, alertId]));
    console.log(`Acknowledged alert ${alertId}`);
  };

  const handleDismiss = (alertId: string) => {
    setAcknowledgedAlerts(prev => new Set([...prev, alertId]));
    console.log(`Dismissed alert ${alertId}`);
  };

  const handleRespond = (alert: Alert) => {
    console.log(`Responding to alert for ${alert.patientName}`);
    // This would navigate to the patient or open appropriate action dialog
  };

  const activeAlerts = alerts.filter(alert => !acknowledgedAlerts.has(alert.id));

  if (activeAlerts.length === 0) {
    return (
      <div className="text-center py-8">
        <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
        <p className="text-muted-foreground">No active alerts</p>
        <p className="text-sm text-muted-foreground">All notifications have been addressed</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {activeAlerts.map((alert) => (
        <Card 
          key={alert.id} 
          className={`transition-all hover:shadow-md ${
            alert.priority === 'High' ? 'border-red-200 bg-red-50/50 dark:bg-red-950/20' :
            alert.priority === 'Medium' ? 'border-orange-200 bg-orange-50/50 dark:bg-orange-950/20' :
            'border-blue-200 bg-blue-50/50 dark:bg-blue-950/20'
          }`}
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3 flex-1">
                <div className={`p-2 rounded-lg ${
                  alert.priority === 'High' ? 'bg-red-100 dark:bg-red-900' :
                  alert.priority === 'Medium' ? 'bg-orange-100 dark:bg-orange-900' :
                  'bg-blue-100 dark:bg-blue-900'
                }`}>
                  <div className={getTypeColor(alert.type)}>
                    {getTypeIcon(alert.type)}
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-foreground">
                      {alert.patientName}
                    </h4>
                    <Badge className={getPriorityColor(alert.priority)}>
                      {alert.priority}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {alert.type}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-foreground mb-2 font-medium">
                    {alert.message}
                  </p>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {alert.roomNumber}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {alert.time}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-1">
                <div className="flex gap-1">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="h-8 px-2"
                    onClick={() => handleRespond(alert)}
                    title="Respond to Alert"
                  >
                    <User className="w-4 h-4" />
                  </Button>
                  
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="h-8 px-2"
                    onClick={() => handleAcknowledge(alert.id)}
                    title="Acknowledge Alert"
                  >
                    <CheckCircle className="w-4 h-4" />
                  </Button>
                  
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="h-8 px-2 text-muted-foreground hover:text-foreground"
                    onClick={() => handleDismiss(alert.id)}
                    title="Dismiss Alert"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                
                {alert.priority === 'High' && (
                  <Button 
                    size="sm" 
                    className="h-8 bg-red-600 hover:bg-red-700"
                    onClick={() => handleRespond(alert)}
                  >
                    Urgent
                  </Button>
                )}
                
                {alert.type === 'Doctor Request' && (
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="h-8 bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100"
                    onClick={() => handleRespond(alert)}
                  >
                    <Phone className="w-3 h-3 mr-1" />
                    Call
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
      
      {/* Summary */}
      {activeAlerts.length > 0 && (
        <Card className="bg-muted/50">
          <CardContent className="p-3">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-blue-500" />
                <span className="font-medium">Alert Summary</span>
              </div>
              <div className="flex gap-4">
                <span className="text-red-600">
                  {activeAlerts.filter(a => a.priority === 'High').length} High
                </span>
                <span className="text-orange-600">
                  {activeAlerts.filter(a => a.priority === 'Medium').length} Medium
                </span>
                <span className="text-blue-600">
                  {activeAlerts.filter(a => a.priority === 'Low').length} Low
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AlertsNotifications;