import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Settings, Clock, Shield, Mail, Smartphone, CreditCard } from 'lucide-react';
import { SystemSettingsDialog } from '../dialogs/SystemSettingsDialog';

function SystemConfigurationPage() {
  const [showSystemSettings, setShowSystemSettings] = useState(false);

  const configurations = [
    { 
      name: 'Working Hours', 
      value: '08:00 - 18:00', 
      status: 'Active',
      icon: <Clock className="h-5 w-5" />,
      description: 'Global system working hours'
    },
    { 
      name: 'Session Timeout', 
      value: '30 minutes', 
      status: 'Active',
      icon: <Shield className="h-5 w-5" />,
      description: 'User session timeout duration'
    },
    { 
      name: 'Email Service', 
      value: 'SMTP Configured', 
      status: 'Active',
      icon: <Mail className="h-5 w-5" />,
      description: 'Email notification service'
    },
    { 
      name: 'SMS Gateway', 
      value: 'Not Configured', 
      status: 'Inactive',
      icon: <Smartphone className="h-5 w-5" />,
      description: 'SMS notification service'
    },
    { 
      name: 'Payment Gateway', 
      value: 'Stripe Integration', 
      status: 'Active',
      icon: <CreditCard className="h-5 w-5" />,
      description: 'Payment processing service'
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">System Configuration</h1>
          <p className="text-muted-foreground">
            Manage global system settings and integrations
          </p>
        </div>
        <Button 
          className="flex items-center gap-2"
          onClick={() => setShowSystemSettings(true)}
        >
          <Settings className="h-4 w-4" />
          Global Settings
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-lg dark:bg-blue-900">
              <Settings className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold">Active Configs</h3>
              <p className="text-2xl font-bold">4</p>
              <p className="text-sm text-muted-foreground">Out of 5 total</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-lg dark:bg-green-900">
              <Mail className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h3 className="font-semibold">Integrations</h3>
              <p className="text-2xl font-bold">3</p>
              <p className="text-sm text-muted-foreground">Services connected</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-100 rounded-lg dark:bg-orange-900">
              <Shield className="h-6 w-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h3 className="font-semibold">Security Rules</h3>
              <p className="text-2xl font-bold">8</p>
              <p className="text-sm text-muted-foreground">Active policies</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">System Configurations</h3>
        <div className="space-y-4">
          {configurations.map((config, index) => (
            <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-gray-100 rounded-lg dark:bg-gray-800">
                  {config.icon}
                </div>
                <div>
                  <h4 className="font-medium">{config.name}</h4>
                  <p className="text-sm text-muted-foreground">{config.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="font-medium">{config.value}</p>
                  <Badge 
                    className={config.status === 'Active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                    }
                  >
                    {config.status}
                  </Badge>
                </div>
                <Button size="sm" variant="outline" onClick={() => setShowSystemSettings(true)}>
                  Configure
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Configuration Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium">✅ Global System Rules</h4>
            <p className="text-sm text-muted-foreground">
              Set system-wide working hours, data access rules, and operational limits
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">✅ Integration Management</h4>
            <p className="text-sm text-muted-foreground">
              Configure email service, SMS gateway, and payment processing integrations
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">✅ Security Policies</h4>
            <p className="text-sm text-muted-foreground">
              Manage authentication methods, session timeouts, and password policies
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">✅ System Maintenance</h4>
            <p className="text-sm text-muted-foreground">
              Schedule maintenance windows and system update configurations
            </p>
          </div>
        </div>
      </Card>

      {/* Dialog */}
      <SystemSettingsDialog
        open={showSystemSettings}
        onOpenChange={setShowSystemSettings}
      />
    </div>
  );
}

export default SystemConfigurationPage;