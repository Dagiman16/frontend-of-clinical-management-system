import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  AlertTriangle,
  Pill,
  Bell,
  Activity,
  Bed,
  TrendingUp,
  Clock,
  Heart,
  Thermometer,
  RefreshCw
} from 'lucide-react';
import PatientsList from './PatientsList';
import WardOccupancy from './WardOccupancy';
import AlertsNotifications from './AlertsNotifications';
import QuickActions from './QuickActions';
import { useNurseData } from '../hooks/useNurseData';

const NurseOverview: React.FC = () => {
  const { dashboardData, isLoading, refreshData } = useNurseData();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading nurse dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-blue-500 hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Patients</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.totalPatients}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <TrendingUp className="w-3 h-3 inline mr-1" />
                  +{dashboardData.todayAdmissions} admitted today
                </p>
              </div>
              <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500 hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Critical Patients</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.criticalPatients}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <AlertTriangle className="w-3 h-3 inline mr-1" />
                  Require immediate attention
                </p>
              </div>
              <div className="p-3 bg-red-100 dark:bg-red-900 rounded-lg">
                <Heart className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500 hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Medications Due</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.medicationsDue}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <Clock className="w-3 h-3 inline mr-1" />
                  Next due in 15 min
                </p>
              </div>
              <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-lg">
                <Pill className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Alerts</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.activeAlerts}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <Bell className="w-3 h-3 inline mr-1" />
                  2 high priority
                </p>
              </div>
              <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
                <Bell className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Critical Patients */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                Critical Patients
              </CardTitle>
              <CardDescription>
                Patients requiring immediate attention
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={refreshData}>
              <RefreshCw className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="pt-4">
            <PatientsList 
              patients={dashboardData.patients.filter(p => p.condition === 'Critical').slice(0, 3)} 
              showCondition={true}
            />
            {dashboardData.patients.filter(p => p.condition === 'Critical').length > 3 && (
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View All Critical ({dashboardData.patients.filter(p => p.condition === 'Critical').length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Ward Occupancy */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Bed className="w-5 h-5 text-green-500" />
                Ward Occupancy
              </CardTitle>
              <CardDescription>
                Real-time bed availability
              </CardDescription>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              {dashboardData.wards.reduce((acc, ward) => acc + ward.availableBeds, 0)} beds available
            </Badge>
          </CardHeader>
          <CardContent className="pt-4">
            <WardOccupancy wards={dashboardData.wards.slice(0, 4)} />
            {dashboardData.wards.length > 4 && (
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View All Wards ({dashboardData.wards.length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Active Alerts */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Bell className="w-5 h-5 text-purple-500" />
                Active Alerts
              </CardTitle>
              <CardDescription>
                Urgent notifications requiring action
              </CardDescription>
            </div>
            <div className="flex gap-1">
              <Badge variant="destructive" className="text-xs">
                {dashboardData.alerts.filter(a => a.priority === 'High' && !a.acknowledged).length} High
              </Badge>
              <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-800">
                {dashboardData.alerts.filter(a => a.priority === 'Medium' && !a.acknowledged).length} Medium
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <AlertsNotifications alerts={dashboardData.alerts.filter(a => !a.acknowledged).slice(0, 4)} />
            {dashboardData.alerts.filter(a => !a.acknowledged).length > 4 && (
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View All Alerts ({dashboardData.alerts.filter(a => !a.acknowledged).length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Activity className="w-5 h-5 text-blue-500" />
              Quick Actions
            </CardTitle>
            <CardDescription>
              Common nursing tasks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <QuickActions />
          </CardContent>
        </Card>
      </div>

      {/* Today's Activity Summary */}
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Activity className="w-5 h-5 text-blue-500" />
            Today's Activity Summary
          </CardTitle>
          <CardDescription>
            Your nursing activity overview for today
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {dashboardData.todayAdmissions}
              </div>
              <div className="text-sm text-muted-foreground">Patients Admitted</div>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-950 rounded-lg">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {dashboardData.todayDischarges}
              </div>
              <div className="text-sm text-muted-foreground">Patients Discharged</div>
            </div>
            <div className="text-center p-4 bg-orange-50 dark:bg-orange-950 rounded-lg">
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                {dashboardData.patients.reduce((acc, p) => acc + p.medications.filter(m => m.status === 'Given').length, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Medications Given</div>
            </div>
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {dashboardData.patients.length}
              </div>
              <div className="text-sm text-muted-foreground">Vitals Recorded</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NurseOverview;