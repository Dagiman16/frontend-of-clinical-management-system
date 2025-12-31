import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Clock, 
  Shield, 
  Mail, 
  Smartphone, 
  CreditCard, 
  Database, 
  Globe, 
  Bell,
  Lock,
  Server,
  Settings
} from 'lucide-react';

interface SystemSettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface SystemSettings {
  // General Settings
  systemName: string;
  systemDescription: string;
  timezone: string;
  dateFormat: string;
  timeFormat: string;
  language: string;
  currency: string;
  
  // Working Hours
  workingHours: {
    enabled: boolean;
    startTime: string;
    endTime: string;
    workingDays: string[];
  };
  
  // Security Settings
  security: {
    sessionTimeout: number;
    passwordMinLength: number;
    passwordRequireSpecialChars: boolean;
    passwordRequireNumbers: boolean;
    passwordRequireUppercase: boolean;
    maxLoginAttempts: number;
    lockoutDuration: number;
    twoFactorAuth: boolean;
  };
  
  // Email Configuration
  email: {
    enabled: boolean;
    smtpHost: string;
    smtpPort: number;
    smtpUsername: string;
    smtpPassword: string;
    fromEmail: string;
    fromName: string;
    encryption: 'none' | 'tls' | 'ssl';
  };
  
  // SMS Configuration
  sms: {
    enabled: boolean;
    provider: string;
    apiKey: string;
    apiSecret: string;
    fromNumber: string;
  };
  
  // Payment Gateway
  payment: {
    enabled: boolean;
    provider: string;
    publicKey: string;
    secretKey: string;
    webhookUrl: string;
    currency: string;
  };
  
  // Database Settings
  database: {
    autoBackup: boolean;
    backupFrequency: string;
    backupRetention: number;
    maintenanceWindow: string;
  };
  
  // Notifications
  notifications: {
    emailNotifications: boolean;
    smsNotifications: boolean;
    pushNotifications: boolean;
    appointmentReminders: boolean;
    billingAlerts: boolean;
    systemAlerts: boolean;
  };
}

const DEFAULT_SETTINGS: SystemSettings = {
  systemName: 'Woldia University Clinical Management System',
  systemDescription: 'Comprehensive healthcare management platform',
  timezone: 'Africa/Addis_Ababa',
  dateFormat: 'DD/MM/YYYY',
  timeFormat: '24h',
  language: 'en',
  currency: 'ETB',
  
  workingHours: {
    enabled: true,
    startTime: '08:00',
    endTime: '18:00',
    workingDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
  },
  
  security: {
    sessionTimeout: 30,
    passwordMinLength: 8,
    passwordRequireSpecialChars: true,
    passwordRequireNumbers: true,
    passwordRequireUppercase: true,
    maxLoginAttempts: 5,
    lockoutDuration: 15,
    twoFactorAuth: false
  },
  
  email: {
    enabled: true,
    smtpHost: 'smtp.gmail.com',
    smtpPort: 587,
    smtpUsername: '',
    smtpPassword: '',
    fromEmail: 'noreply@woldiacms.edu.et',
    fromName: 'WU-CMS System',
    encryption: 'tls'
  },
  
  sms: {
    enabled: false,
    provider: 'twilio',
    apiKey: '',
    apiSecret: '',
    fromNumber: ''
  },
  
  payment: {
    enabled: true,
    provider: 'stripe',
    publicKey: '',
    secretKey: '',
    webhookUrl: '',
    currency: 'ETB'
  },
  
  database: {
    autoBackup: true,
    backupFrequency: 'daily',
    backupRetention: 30,
    maintenanceWindow: '02:00'
  },
  
  notifications: {
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    appointmentReminders: true,
    billingAlerts: true,
    systemAlerts: true
  }
};

export function SystemSettingsDialog({ open, onOpenChange }: SystemSettingsDialogProps) {
  const [settings, setSettings] = useState<SystemSettings>(DEFAULT_SETTINGS);
  const [activeTab, setActiveTab] = useState('general');

  const updateSettings = (section: keyof SystemSettings, field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const updateRootSetting = (field: keyof SystemSettings, value: any) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    // Here you would save the settings to your backend
    console.log('Saving settings:', settings);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>System Configuration</DialogTitle>
          <DialogDescription>
            Configure global system settings, integrations, and operational parameters.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="integrations">Integrations</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    System Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="systemName">System Name</Label>
                    <Input
                      id="systemName"
                      value={settings.systemName}
                      onChange={(e) => updateRootSetting('systemName', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="systemDescription">Description</Label>
                    <Textarea
                      id="systemDescription"
                      value={settings.systemDescription}
                      onChange={(e) => updateRootSetting('systemDescription', e.target.value)}
                      rows={3}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="language">Language</Label>
                      <Select value={settings.language} onValueChange={(value) => updateRootSetting('language', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="am">Amharic</SelectItem>
                          <SelectItem value="or">Oromo</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="currency">Currency</Label>
                      <Select value={settings.currency} onValueChange={(value) => updateRootSetting('currency', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ETB">Ethiopian Birr (ETB)</SelectItem>
                          <SelectItem value="USD">US Dollar (USD)</SelectItem>
                          <SelectItem value="EUR">Euro (EUR)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Working Hours
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="workingHoursEnabled">Enable Working Hours</Label>
                    <Switch
                      id="workingHoursEnabled"
                      checked={settings.workingHours.enabled}
                      onCheckedChange={(checked) => updateSettings('workingHours', 'enabled', checked)}
                    />
                  </div>
                  {settings.workingHours.enabled && (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="startTime">Start Time</Label>
                          <Input
                            id="startTime"
                            type="time"
                            value={settings.workingHours.startTime}
                            onChange={(e) => updateSettings('workingHours', 'startTime', e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="endTime">End Time</Label>
                          <Input
                            id="endTime"
                            type="time"
                            value={settings.workingHours.endTime}
                            onChange={(e) => updateSettings('workingHours', 'endTime', e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Working Days</Label>
                        <div className="flex flex-wrap gap-2">
                          {['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].map(day => (
                            <Badge
                              key={day}
                              variant={settings.workingHours.workingDays.includes(day) ? 'default' : 'outline'}
                              className="cursor-pointer"
                              onClick={() => {
                                const days = settings.workingHours.workingDays.includes(day)
                                  ? settings.workingHours.workingDays.filter(d => d !== day)
                                  : [...settings.workingHours.workingDays, day];
                                updateSettings('workingHours', 'workingDays', days);
                              }}
                            >
                              {day.charAt(0).toUpperCase() + day.slice(1)}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Security Settings */}
          <TabsContent value="security" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Security Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                    <Input
                      id="sessionTimeout"
                      type="number"
                      value={settings.security.sessionTimeout}
                      onChange={(e) => updateSettings('security', 'sessionTimeout', parseInt(e.target.value))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="passwordMinLength">Minimum Password Length</Label>
                    <Input
                      id="passwordMinLength"
                      type="number"
                      value={settings.security.passwordMinLength}
                      onChange={(e) => updateSettings('security', 'passwordMinLength', parseInt(e.target.value))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxLoginAttempts">Max Login Attempts</Label>
                    <Input
                      id="maxLoginAttempts"
                      type="number"
                      value={settings.security.maxLoginAttempts}
                      onChange={(e) => updateSettings('security', 'maxLoginAttempts', parseInt(e.target.value))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lockoutDuration">Lockout Duration (minutes)</Label>
                    <Input
                      id="lockoutDuration"
                      type="number"
                      value={settings.security.lockoutDuration}
                      onChange={(e) => updateSettings('security', 'lockoutDuration', parseInt(e.target.value))}
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium">Password Requirements</h4>
                  <div className="space-y-2">
                    {[
                      { key: 'passwordRequireSpecialChars', label: 'Require Special Characters' },
                      { key: 'passwordRequireNumbers', label: 'Require Numbers' },
                      { key: 'passwordRequireUppercase', label: 'Require Uppercase Letters' },
                      { key: 'twoFactorAuth', label: 'Enable Two-Factor Authentication' }
                    ].map(({ key, label }) => (
                      <div key={key} className="flex items-center justify-between">
                        <Label htmlFor={key}>{label}</Label>
                        <Switch
                          id={key}
                          checked={settings.security[key as keyof typeof settings.security] as boolean}
                          onCheckedChange={(checked) => updateSettings('security', key, checked)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Integrations */}
          <TabsContent value="integrations" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    Email Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="emailEnabled">Enable Email Service</Label>
                    <Switch
                      id="emailEnabled"
                      checked={settings.email.enabled}
                      onCheckedChange={(checked) => updateSettings('email', 'enabled', checked)}
                    />
                  </div>
                  {settings.email.enabled && (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="smtpHost">SMTP Host</Label>
                          <Input
                            id="smtpHost"
                            value={settings.email.smtpHost}
                            onChange={(e) => updateSettings('email', 'smtpHost', e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="smtpPort">SMTP Port</Label>
                          <Input
                            id="smtpPort"
                            type="number"
                            value={settings.email.smtpPort}
                            onChange={(e) => updateSettings('email', 'smtpPort', parseInt(e.target.value))}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="fromEmail">From Email</Label>
                        <Input
                          id="fromEmail"
                          type="email"
                          value={settings.email.fromEmail}
                          onChange={(e) => updateSettings('email', 'fromEmail', e.target.value)}
                        />
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Payment Gateway
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="paymentEnabled">Enable Payment Processing</Label>
                    <Switch
                      id="paymentEnabled"
                      checked={settings.payment.enabled}
                      onCheckedChange={(checked) => updateSettings('payment', 'enabled', checked)}
                    />
                  </div>
                  {settings.payment.enabled && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="paymentProvider">Payment Provider</Label>
                        <Select 
                          value={settings.payment.provider} 
                          onValueChange={(value) => updateSettings('payment', 'provider', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="stripe">Stripe</SelectItem>
                            <SelectItem value="paypal">PayPal</SelectItem>
                            <SelectItem value="chapa">Chapa (Ethiopia)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="publicKey">Public Key</Label>
                        <Input
                          id="publicKey"
                          value={settings.payment.publicKey}
                          onChange={(e) => updateSettings('payment', 'publicKey', e.target.value)}
                        />
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Notifications */}
          <TabsContent value="notifications" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Notification Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { key: 'emailNotifications', label: 'Email Notifications', description: 'Send notifications via email' },
                    { key: 'smsNotifications', label: 'SMS Notifications', description: 'Send notifications via SMS' },
                    { key: 'pushNotifications', label: 'Push Notifications', description: 'Browser push notifications' },
                    { key: 'appointmentReminders', label: 'Appointment Reminders', description: 'Remind patients of appointments' },
                    { key: 'billingAlerts', label: 'Billing Alerts', description: 'Payment and billing notifications' },
                    { key: 'systemAlerts', label: 'System Alerts', description: 'System maintenance and updates' }
                  ].map(({ key, label, description }) => (
                    <div key={key} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <Label htmlFor={key} className="font-medium">{label}</Label>
                        <p className="text-sm text-muted-foreground">{description}</p>
                      </div>
                      <Switch
                        id={key}
                        checked={settings.notifications[key as keyof typeof settings.notifications]}
                        onCheckedChange={(checked) => updateSettings('notifications', key, checked)}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Settings
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}